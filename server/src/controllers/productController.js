import pool from '../config/db.js';

export const getProducts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Kesalahan server saat mengambil produk' });
  }
};

export const createProduct = async (req, res) => {
  const { name, category, price_per_day, image_url, description, available } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO products (name, category, price_per_day, image_url, description, available) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, category, price_per_day, image_url, description, available !== undefined ? available : true]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal menambahkan produk' });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, category, price_per_day, image_url, description, available } = req.body;
  try {
    const result = await pool.query(
      'UPDATE products SET name = $1, category = $2, price_per_day = $3, image_url = $4, description = $5, available = $6 WHERE id = $7 RETURNING *',
      [name, category, price_per_day, image_url, description, available, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal memperbarui produk' });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }
    res.json({ message: 'Produk berhasil dihapus' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal menghapus produk' });
  }
};
