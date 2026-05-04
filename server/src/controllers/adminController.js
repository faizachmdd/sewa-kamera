import pool from '../config/db.js';

export const getStats = async (req, res) => {
  try {
    // Basic stats
    const totalRevenueRes = await pool.query("SELECT SUM(total_price) as revenue FROM bookings WHERE status IN ('confirmed', 'completed')");
    const activeBookingsRes = await pool.query("SELECT COUNT(*) as active FROM bookings WHERE status IN ('pending', 'confirmed')");
    const gearOutRes = await pool.query("SELECT COUNT(*) as out FROM bookings WHERE status = 'confirmed'");
    const newUsersRes = await pool.query("SELECT COUNT(*) as users FROM users WHERE role = 'customer'");

    // Recent orders
    const recentOrdersRes = await pool.query(`
      SELECT b.id, u.username as name, p.name as gear, p.category as type, b.start_date, b.end_date, b.status 
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN products p ON b.product_id = p.id
      ORDER BY b.created_at DESC
      LIMIT 5
    `);

    // Basic map for orders
    const recentOrders = recentOrdersRes.rows.map(order => {
      const start = new Date(order.start_date);
      const end = new Date(order.end_date);
      const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      let statusColor = 'bg-slate-100 text-slate-700';
      let dotColor = 'bg-slate-700';
      if (order.status === 'completed') {
        statusColor = 'bg-green-100 text-green-700';
        dotColor = 'bg-green-700';
      } else if (order.status === 'confirmed') {
        statusColor = 'bg-blue-100 text-blue-700';
        dotColor = 'bg-blue-700';
      } else if (order.status === 'pending') {
        statusColor = 'bg-orange-100 text-orange-700';
        dotColor = 'bg-orange-700';
      }

      const initials = order.name.substring(0, 2).toUpperCase();

      return {
        id: order.id,
        name: order.name,
        city: 'Online',
        gear: order.gear,
        type: order.type,
        duration: `${duration} Hari`,
        date: `${start.toLocaleDateString('id-ID')} - ${end.toLocaleDateString('id-ID')}`,
        status: order.status.toUpperCase(),
        statusColor,
        dotColor,
        initials,
        initialBg: 'bg-blue-100 text-blue-700'
      };
    });

    res.json({
      revenue: totalRevenueRes.rows[0].revenue || 0,
      activeBookings: activeBookingsRes.rows[0].active || 0,
      gearOut: gearOutRes.rows[0].out || 0,
      newUsers: newUsersRes.rows[0].users || 0,
      recentOrders
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Kesalahan saat mengambil data statistik' });
  }
};

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT id, username, email, role, created_at FROM users WHERE role = 'customer' ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Kesalahan saat mengambil pengguna' });
  }
};

export const getBookings = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT b.id, u.username as name, u.email, p.name as gear, b.start_date, b.end_date, b.total_price, b.status, b.created_at
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN products p ON b.product_id = p.id
      ORDER BY b.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Kesalahan saat mengambil pesanan' });
  }
};

export const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal memperbarui pesanan' });
  }
};
