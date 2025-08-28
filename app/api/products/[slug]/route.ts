import { NextRequest, NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';
import { createRateLimiter } from '@/lib/validation';

const rateLimiter = createRateLimiter(60 * 1000, 100);

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    if (!rateLimiter(clientIP)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }

    const product = await queryOne(`
      SELECT p.id, p.name, p.slug, p.description, p.short_description, 
             p.price, p.compare_price, p.sku, p.quantity, p.image_url,
             p.gallery_images, p.is_featured, p.created_at, 
             c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ? AND p.is_active = TRUE
    `, [params.slug]);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product });

  } catch (error) {
    console.error('Product fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
