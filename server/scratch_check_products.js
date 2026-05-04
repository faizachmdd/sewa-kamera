import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/sewa_kamera2' });

async function checkProducts() {
  try {
    const res = await pool.query('SELECT id, name, image_url FROM products');
    console.log('Products found:', res.rows);
  } catch (err) {
    console.error('Error querying products:', err);
  } finally {
    await pool.end();
  }
}

checkProducts();
