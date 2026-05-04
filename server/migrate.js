import pg from 'pg';

const pool = new pg.Pool({ connectionString: 'postgresql://postgres:password@localhost:5432/sewa_kamera2' });

async function migrate() {
  try {
    console.log('Migrating database...');
    
    // Add columns to bookings
    await pool.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guarantee_file TEXT;`);
    await pool.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50);`);
    await pool.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_proof TEXT;`);
    await pool.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status VARCHAR(20) DEFAULT 'unpaid';`);
    console.log('Altered bookings table.');

    // Create testimonials table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id SERIAL PRIMARY KEY,
        booking_id INTEGER REFERENCES bookings(id),
        user_id INTEGER REFERENCES users(id),
        product_id INTEGER REFERENCES products(id),
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Created testimonials table.');

    console.log('Migration successful!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await pool.end();
  }
}

migrate();
