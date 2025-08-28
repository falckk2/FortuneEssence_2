import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature')!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        
        // Update order payment status
        await query(
          'UPDATE orders SET payment_status = ?, status = ? WHERE stripe_payment_intent_id = ?',
          ['paid', 'processing', paymentIntent.id]
        );
        
        console.log(`Payment succeeded for PaymentIntent: ${paymentIntent.id}`);
        break;

      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        
        // Update order payment status and restore inventory
        const [orderRows] = await query(
          'SELECT id FROM orders WHERE stripe_payment_intent_id = ?',
          [failedPayment.id]
        );
        
        if (orderRows.length > 0) {
          const orderId = (orderRows as any)[0].id;
          
          // Restore inventory
          const orderItems = await query(
            'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
            [orderId]
          );
          
          for (const item of orderItems as any[]) {
            await query(
              'UPDATE products SET quantity = quantity + ? WHERE id = ?',
              [item.quantity, item.product_id]
            );
          }
          
          // Update order status
          await query(
            'UPDATE orders SET payment_status = ?, status = ? WHERE id = ?',
            ['failed', 'cancelled', orderId]
          );
        }
        
        console.log(`Payment failed for PaymentIntent: ${failedPayment.id}`);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
