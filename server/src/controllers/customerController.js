import pool from '../config/db.js';

export const createBooking = async (req, res) => {
  const { productId, startDate, endDate, totalPrice } = req.body;
  const userId = req.user.id;
  const guaranteeFile = req.file ? `/uploads/guarantees/${req.file.filename}` : null;

  if (!guaranteeFile) {
    return res.status(400).json({ message: 'File jaminan KTP/SIM wajib diunggah' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO bookings (user_id, product_id, start_date, end_date, total_price, guarantee_file, payment_status, status) 
       VALUES ($1, $2, $3, $4, $5, $6, 'unpaid', 'pending') RETURNING *`,
      [userId, productId, startDate, endDate, totalPrice, guaranteeFile]
    );

    res.status(201).json({ message: 'Pesanan berhasil dibuat', booking: result.rows[0] });
  } catch (err) {
    console.error('Error creating booking:', err);
    res.status(500).json({ message: 'Terjadi kesalahan saat membuat pesanan' });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.*, p.name as product_name, p.image_url as product_image, p.category 
       FROM bookings b 
       JOIN products p ON b.product_id = p.id 
       WHERE b.user_id = $1 
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ message: 'Gagal memuat riwayat pesanan' });
  }
};

export const payBooking = async (req, res) => {
  const { id } = req.params;
  const { paymentMethod } = req.body;
  const paymentProof = req.file ? `/uploads/payments/${req.file.filename}` : null;

  if (paymentMethod === 'transfer' && !paymentProof) {
    return res.status(400).json({ message: 'Bukti transfer wajib diunggah' });
  }

  try {
    // Check if booking belongs to user
    const check = await pool.query('SELECT * FROM bookings WHERE id = $1 AND user_id = $2', [id, req.user.id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    const newPaymentStatus = paymentMethod === 'tunai' ? 'pending_cash' : 'pending_verification';

    await pool.query(
      `UPDATE bookings SET payment_method = $1, payment_proof = $2, payment_status = $3, status = 'confirmed' WHERE id = $4`,
      [paymentMethod, paymentProof, newPaymentStatus, id]
    );

    res.json({ message: 'Pembayaran berhasil dikirim' });
  } catch (err) {
    console.error('Error paying booking:', err);
    res.status(500).json({ message: 'Gagal memproses pembayaran' });
  }
};

export const returnBooking = async (req, res) => {
  const { id } = req.params;
  
  try {
    const check = await pool.query('SELECT * FROM bookings WHERE id = $1 AND user_id = $2', [id, req.user.id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }

    // Set status to completed
    await pool.query(
      `UPDATE bookings SET status = 'completed' WHERE id = $1`,
      [id]
    );

    res.json({ message: 'Barang berhasil dikembalikan' });
  } catch (err) {
    console.error('Error returning booking:', err);
    res.status(500).json({ message: 'Gagal memproses pengembalian' });
  }
};

export const createTestimonial = async (req, res) => {
  const { bookingId, productId, rating, comment } = req.body;
  const userId = req.user.id;

  try {
    // Optional: check if already reviewed
    const check = await pool.query('SELECT * FROM testimonials WHERE booking_id = $1', [bookingId]);
    if (check.rows.length > 0) {
      return res.status(400).json({ message: 'Anda sudah memberikan testimoni untuk pesanan ini' });
    }

    await pool.query(
      `INSERT INTO testimonials (booking_id, user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4, $5)`,
      [bookingId, userId, productId, rating, comment]
    );

    res.status(201).json({ message: 'Testimoni berhasil disimpan' });
  } catch (err) {
    console.error('Error creating testimonial:', err);
    res.status(500).json({ message: 'Gagal menyimpan testimoni' });
  }
};
