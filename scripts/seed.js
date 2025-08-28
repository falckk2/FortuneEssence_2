const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fortune_essence',
};

async function seedDatabase() {
  const connection = await mysql.createConnection(dbConfig);

  try {
    // Seed categories
    await connection.execute(`
      INSERT IGNORE INTO categories (name, slug, description, is_active, sort_order) VALUES
      ('Essential Oils', 'essential-oils', 'Pure and natural essential oils for aromatherapy and wellness', TRUE, 1),
      ('Carrier Oils', 'carrier-oils', 'High-quality carrier oils for diluting essential oils', TRUE, 2),
      ('Diffusers', 'diffusers', 'Premium diffusers for aromatherapy', TRUE, 3),
      ('Gift Sets', 'gift-sets', 'Curated gift sets for special occasions', TRUE, 4)
    `);

    // Seed initial lavender oil product
    await connection.execute(`
      INSERT IGNORE INTO products (
        category_id, name, slug, description, short_description, price, 
        sku, quantity, image_url, is_active, is_featured, sort_order
      ) VALUES (
        1, 
        'Pure Lavender Oil', 
        'pure-lavender-oil',
        'Experience the calming and rejuvenating effects of our premium lavender oil. Sourced from the finest fields, Fortune Essence brings you nature''s best at an affordable price. Perfect for aromatherapy, skincare, and relaxation. Our 100% pure and natural lavender oil is ethically sourced from trusted farms.',
        'Premium lavender oil for aromatherapy and relaxation',
        83.00,
        'LAV-001',
        100,
        '/images/lavender-oil.jpg',
        TRUE,
        TRUE,
        1
      )
    `);

    // Create default admin user (password: admin123)
    const adminPassword = await bcrypt.hash('admin123', 12);
    await connection.execute(`
      INSERT IGNORE INTO admin_users (email, password_hash, first_name, last_name, role) VALUES
      ('admin@fortuneessence.com', ?, 'Admin', 'User', 'admin')
    `, [adminPassword]);

    console.log('Database seeded successfully!');
    console.log('Default admin login: admin@fortuneessence.com / admin123');
    
  } catch (error) {
    console.error('Seeding failed:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

if (require.main === module) {
  seedDatabase().catch(console.error);
}

module.exports = { seedDatabase };
