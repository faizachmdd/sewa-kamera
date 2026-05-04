import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ icon, label, value, trend, trendColor, status }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-6 rounded-xl shadow-[0_4px_24px_rgba(0,82,204,0.04)] border border-slate-100 hover:shadow-lg transition-all group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-blue-50 rounded-lg text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-colors">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      {trend && (
        <span className={`${trendColor} flex items-center gap-1 text-xs font-bold`}>
          <span className="material-symbols-outlined text-xs">trending_up</span> {trend}
        </span>
      )}
      {status && <span className="text-slate-400 text-xs font-bold">{status}</span>}
    </div>
    <p className="text-slate-400 text-xs font-label-md uppercase">{label}</p>
    <h3 className="text-2xl font-extrabold text-on-background mt-1 font-manrope">{value}</h3>
  </motion.div>
);

const Overview = () => {
  const [stats, setStats] = useState({
    revenue: 0,
    activeBookings: 0,
    gearOut: 0,
    newUsers: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/admin/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [navigate]);

  if (loading) {
    return <div className="flex justify-center items-center h-full">Memuat data...</div>;
  }

  // Format IDR
  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  });

  return (
    <>
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-headline-lg text-on-background">Ikhtisar Dashboard</h2>
          <p className="text-slate-500 text-body-md mt-1">Selamat datang kembali. Berikut performa operasional hari ini.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-label-md hover:bg-primary-container transition-all shadow-md active:scale-95">
          <span className="material-symbols-outlined text-sm">add</span>
          Pesanan Baru
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon="payments" label="Total Pendapatan" value={formatter.format(stats.revenue)} trend="12%" trendColor="text-green-500" />
        <StatCard icon="schedule" label="Pesanan Aktif" value={`${stats.activeBookings} Unit`} status="Aktif" />
        <StatCard icon="shutter_speed" label="Gear Keluar" value={`${stats.gearOut} Items`} status="In-Use" />
        <StatCard icon="person_add" label="Pelanggan Baru" value={stats.newUsers} trend="5" trendColor="text-green-500" />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Chart Area */}
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)]">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-headline-md text-on-background">Tren Penyewaan Bulanan</h4>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold">Volume Sewa</span>
              <span className="px-3 py-1 bg-slate-50 text-slate-400 rounded-full text-[10px] font-bold">Target</span>
            </div>
          </div>
          <div className="relative h-64 w-full flex items-end justify-between px-4 pb-8">
            <div className="absolute inset-0 flex flex-col justify-between pt-4 pb-8 pointer-events-none">
              {[1, 2, 3, 4].map((i) => <div key={i} className="border-t border-slate-50 w-full h-0"></div>)}
            </div>
            {[
              { m: 'JAN', h: 'h-24', t: 'h-32' },
              { m: 'FEB', h: 'h-20', t: 'h-40' },
              { m: 'MAR', h: 'h-28', t: 'h-48' },
              { m: 'APR', h: 'h-32', t: 'h-56' },
              { m: 'MEI', h: 'h-24', t: 'h-44' },
              { m: 'JUN', h: 'h-40', t: 'h-60' },
            ].map((item, index) => (
              <div key={index} className="relative flex flex-col items-center gap-2 w-10">
                <div className={`w-full bg-blue-100 ${item.h} rounded-t-lg transition-all duration-1000`}></div>
                <div className={`w-full bg-blue-600 ${item.t} rounded-t-lg absolute bottom-0 transition-all duration-1000`}></div>
                <span className="text-[10px] font-bold text-slate-400 mt-2">{item.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Status */}
        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)]">
          <h4 className="font-headline-md text-on-background mb-6">Status Inventaris</h4>
          <div className="space-y-6">
            {[
              { label: 'Tersedia', val: 75, color: 'bg-green-500', bg: 'bg-green-100', text: 'text-green-600', chip: 'bg-green-200' },
              { label: 'Disewa', val: 25, color: 'bg-orange-500', bg: 'bg-orange-100', text: 'text-orange-600', chip: 'bg-orange-200' },
            ].map((status, i) => (
              <div key={i} className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <span className={`text-[11px] font-semibold inline-block py-1 px-2 uppercase rounded-full ${status.text} ${status.chip}`}>{status.label}</span>
                  <span className={`text-xs font-bold inline-block ${status.text}`}>{status.val}%</span>
                </div>
                <div className={`overflow-hidden h-2 mb-4 text-xs flex rounded ${status.bg}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${status.val}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${status.color}`}
                  ></motion.div>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-slate-50">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Grup Populer</h5>
              <ul className="space-y-4">
                <li className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-slate-400">camera</span>
                    </div>
                    <span className="text-sm font-medium text-slate-700">Sony A7 IV</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400">12 Unit</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="col-span-12 bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
            <h4 className="font-headline-md text-on-background">Pesanan Terbaru</h4>
            <button onClick={() => navigate('/admin/orders')} className="text-blue-700 font-label-md hover:underline flex items-center gap-1">
              Lihat Semua <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pelanggan</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gear</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Durasi</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-8 py-4 text-center text-slate-400">Belum ada pesanan terbaru</td>
                  </tr>
                ) : (
                  stats.recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${order.initialBg}`}>{order.initials}</div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">{order.name}</p>
                            <p className="text-xs text-slate-400">{order.city}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <p className="text-sm font-medium text-slate-700">{order.gear}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{order.type}</p>
                      </td>
                      <td className="px-8 py-4">
                        <p className="text-sm text-slate-700 font-medium">{order.duration}</p>
                        <p className="text-[10px] text-slate-400">{order.date}</p>
                      </td>
                      <td className="px-8 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${order.statusColor}`}>
                          <span className={`w-1 h-1 rounded-full ${order.dotColor}`}></span> {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
