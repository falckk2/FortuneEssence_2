import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { createRateLimiter } from '@/lib/validation';

const rateLimiter = createRateLimiter(60 * 1000, 100); // 100 requests per minute

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    if (!rateLimiter(clientIP)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);
    const offset = Math.max(parseInt(searchParams.get('offset') || '0'), 0);

    let sql = `
      SELECT p.id, p.name, p.slug, p.description, p.short_description, 
             p.price, p.compare_price, p.sku, p.quantity, p.image_url,
             p.is_featured, p.created_at, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = TRUE
    `;
    
    const params: any[] = [];

    if (category) {
      sql += ' AND c.slug = ?';
      params.push(category);
    }

    if (featured === 'true') {
      sql += ' AND p.is_featured = TRUE';
    }

    sql += ' ORDER BY p.sort_order ASC, p.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const products = await query(sql, params);

    return NextResponse.json({
      products,
      pagination: {
        limit,
        offset,
        total: products.length
      }
    });

  } catch (error) {
    console.error('Products fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
