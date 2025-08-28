import { NextRequest, NextResponse } from 'next/server';
import { query, transaction } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';
import { validateData, orderSchema, createRateLimiter } from '@/lib/validation';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const rateLimiter = createRateLimiter(60 * 1000, 10); // 10 orders per minute

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `FE-${timestamp}-${random}`.toUpperCase();
}

export async function POST(request: NextRequest) {
  try {
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    if (!rateLimiter(clientIP)) {
      return NextResponse.json(
        { error: 'Too many order attempts' },
        { status: 429 }
      );
    }

    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = validateData(orderSchema, body);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    const { items, billing_address, shipping_address } = validation.data!;

    // Calculate order totals
    const result = await transaction(async (connection) => {
      let subtotal = 0;
      const orderItems = [];

      // Validate products and calculate totals
      for (const item of items) {
        const [productRows] = await connection.execute(
          'SELECT id, name, price, sku, quantity FROM products WHERE id = ? AND is_active = TRUE',
          [item.product_id]
        );
        
        const product = (productRows as any[])[0];
        if (!product) {
          throw new Error(`Product with ID ${item.product_id} not found`);
        }

        if (product.quantity < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        orderItems.push({
          product_id: product.id,
          product_name: product.name,
          product_sku: product.sku,
          quantity: item.quantity,
          unit_price: product.price,
          total_price: itemTotal,
        });
      }

      const taxAmount = subtotal * 0.08; // 8% tax
      const shippingAmount = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
      const totalAmount = subtotal + taxAmount + shippingAmount;

      // Create Stripe PaymentIntent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100), // Convert to cents
        currency: 'usd',
        metadata: {
          customer_id: user.id.toString(),
          customer_email: user.email,
        },
      });

      // Create order
      const orderNumber = generateOrderNumber();
      const [orderResult] = await connection.execute(`
        INSERT INTO orders (
          customer_id, order_number, stripe_payment_intent_id,
          subtotal, tax_amount, shipping_amount, total_amount,
          billing_first_name, billing_last_name, billing_email, billing_phone,
          billing_address_line1, billing_address_line2, billing_city, 
          billing_state, billing_postal_code, billing_country,
          shipping_first_name, shipping_last_name, shipping_address_line1, 
          shipping_address_line2, shipping_city, shipping_state, 
          shipping_postal_code, shipping_country
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        user.id, orderNumber, paymentIntent.id,
        subtotal, taxAmount, shippingAmount, totalAmount,
        billing_address.first_name, billing_address.last_name, 
        billing_address.email, billing_address.phone,
        billing_address.address_line1, billing_address.address_line2,
        billing_address.city, billing_address.state, 
        billing_address.postal_code, billing_address.country,
        shipping_address?.first_name || billing_address.first_name,
        shipping_address?.last_name || billing_address.last_name,
        shipping_address?.address_line1 || billing_address.address_line1,
        shipping_address?.address_line2 || billing_address.address_line2,
        shipping_address?.city || billing_address.city,
        shipping_address?.state || billing_address.state,
        shipping_address?.postal_code || billing_address.postal_code,
        shipping_address?.country || billing_address.country,
      ]);

      const orderId = (orderResult as any).insertId;

      // Create order items
      for (const item of orderItems) {
        await connection.execute(`
          INSERT INTO order_items (
            order_id, product_id, product_name, product_sku, 
            quantity, unit_price, total_price
          ) VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
          orderId, item.product_id, item.product_name, item.product_sku,
          item.quantity, item.unit_price, item.total_price
        ]);

        // Update product inventory
        await connection.execute(
          'UPDATE products SET quantity = quantity - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      return {
        orderId,
        orderNumber,
        clientSecret: paymentIntent.client_secret,
        totalAmount,
      };
    });

    return NextResponse.json({
      message: 'Order created successfully',
      order: result,
    });

  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const orders = await query(`
      SELECT o.id, o.order_number, o.status, o.payment_status, 
             o.total_amount, o.created_at,
             COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.customer_id = ?
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `, [user.id]);

    return NextResponse.json({ orders });

  } catch (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
