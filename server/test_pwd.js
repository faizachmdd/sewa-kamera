import bcrypt from 'bcrypt';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: 'postgresql://postgres:password@localhost:5432/sewa_kamera2' });

async function checkPassword() {
  const res = await pool.query('SELECT * FROM users WHERE email = $1', ['admin@lensify.co']);
  if (res.rows.length > 0) {
    const user = res.rows[0];
    console.log('Stored hashed password:', user.password);
    const match = await bcrypt.compare('admin123', user.password);
    console.log('Does admin123 match?', match);
  } else {
    console.log('User not found');
  }
  await pool.end();
}

checkPassword();
