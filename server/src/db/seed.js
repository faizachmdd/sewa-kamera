import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const seedDatabase = async () => {
  try {
    // Read and execute init.sql
    const sql = fs.readFileSync(path.join(__dirname, 'init.sql'), 'utf8');
    await pool.query(sql);
    console.log('Database schema initialized.');

    // Create dummy users
    const saltRounds = 10;
    const adminPassword = await bcrypt.hash('admin123', saltRounds);
    const userPassword = await bcrypt.hash('user123', saltRounds);

    const usersQuery = `
      INSERT INTO users (username, email, password, role)
      VALUES 
      ('admin', 'admin@lensify.co', $1, 'admin'),
      ('penyewa', 'penyewa@gmail.com', $2, 'customer')
      ON CONFLICT (username) DO NOTHING;
    `;

    await pool.query(usersQuery, [adminPassword, userPassword]);
    console.log('Dummy users created: admin/admin123, penyewa/user123');

    // Create some dummy products
    const productsQuery = `
      INSERT INTO products (name, category, price_per_day, image_url, description, available)
      VALUES 
      ('Sony Alpha 7S III', 'Kamera', 750000, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000', 'Kamera mirrorless full-frame terbaik untuk video low-light dengan resolusi 12.1MP dan kemampuan perekaman 4K 120p.', true),
      ('Canon EOS R5', 'Kamera', 850000, 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=1000', 'Kamera resolusi tinggi 45MP dengan kemampuan video 8K RAW dan stabilisasi gambar dalam bodi yang luar biasa.', true),
      ('Cine Prime Set', 'Lensa', 1200000, 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&q=80&w=1000', 'Satu set lensa cine prime berkualitas tinggi (24mm, 35mm, 50mm, 85mm) dengan aperture T1.5 yang konsisten.', true),
      ('DJI RS 3 Pro', 'Aksesori', 350000, 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1000', 'Gimbal stabilizer canggih dengan muatan hingga 4.5kg, sistem fokus LiDAR, dan transmisi video O3 Pro.', true);
    `;

    await pool.query(productsQuery);
    console.log('Dummy products created with images.');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDatabase();
