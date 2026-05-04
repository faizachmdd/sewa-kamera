import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          profiles (
            username,
            email
          ),
          products (
            name
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      const formattedData = data.map(order => ({
        ...order,
        name: order.profiles?.username || 'Unknown',
        email: order.profiles?.email || 'Unknown',
        gear: order.products?.name || 'Unknown'
      }));

      setOrders(formattedData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', id);
      
      if (error) throw error;
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert('Gagal memperbarui status pesanan');
    }
  };


  const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  if (loading) return <div>Memuat data...</div>;

  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-headline-lg text-on-background">Daftar Pesanan</h2>
          <p className="text-slate-500 text-body-md mt-1">Kelola semua transaksi penyewaan dari pelanggan.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pelanggan</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gear</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tanggal Sewa</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Harga</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Aksi Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((order) => {
                const start = new Date(order.start_date);
                const end = new Date(order.end_date);
                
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
                } else if (order.status === 'cancelled') {
                  statusColor = 'bg-red-100 text-red-700';
                  dotColor = 'bg-red-700';
                }

                return (
                  <tr key={order.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-4 text-xs font-bold text-slate-500">#{order.id}</td>
                    <td className="px-8 py-4">
                      <p className="text-sm font-bold text-slate-800">{order.name}</p>
                      <p className="text-[10px] text-slate-400">{order.email}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm font-medium text-slate-700">{order.gear}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm text-slate-700 font-medium">{start.toLocaleDateString('id-ID')} - {end.toLocaleDateString('id-ID')}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm font-bold text-blue-700">{formatter.format(order.total_price)}</p>
                    </td>
                    <td className="px-8 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusColor}`}>
                        <span className={`w-1 h-1 rounded-full ${dotColor}`}></span> {order.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-right">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="text-xs px-2 py-1 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-8 py-8 text-center text-slate-500 font-medium">Belum ada data pesanan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Orders;
