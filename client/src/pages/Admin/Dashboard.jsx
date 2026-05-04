import React from 'react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const menuItems = [
    { icon: 'dashboard', label: 'Beranda', active: true },
    { icon: 'camera_roll', label: 'Inventaris' },
    { icon: 'receipt_long', label: 'Pesanan' },
    { icon: 'group', label: 'Pelanggan' },
    { icon: 'analytics', label: 'Laporan' },
    { icon: 'settings', label: 'Pengaturan' },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-[4px_0_24px_rgba(0,82,204,0.04)] flex flex-col h-full overflow-y-auto z-50">
      <div className="p-8">
        <h1 className="text-xl font-extrabold tracking-tighter text-blue-700 dark:text-white font-manrope">Lensify Admin</h1>
        <p className="text-[10px] text-slate-400 font-medium tracking-widest mt-1 uppercase">Technical Excellence</p>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href="#"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out active:scale-95 font-manrope text-sm tracking-tight ${
              item.active
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-bold border-r-4 border-blue-700'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-blue-600'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto p-6 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <img
            alt="Admin Profile"
            className="w-10 h-10 rounded-full object-cover grayscale"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdN6iMvy2Z-FiatYFODD2x5u8-KgTv71JgdUetMTqjHA38YHXd7LLxmlj7ajM4wOYtxjgU4hMHYBh9OauTQCiRvwDlbKpS9qK2U9IUx-S9EY23cIWDt-7zJ8zkzhoZEemFWDxXUTsKl5NEq_HF2a9DQ9a7glhibYCk33dHWSQ_ElFkWTmQHVhKTLi9-wz9_lNYE7Pv8PG-JIx2w1wiRGnRoihvZC_YwRv6gbUOZ56Pwn8Pv5k8IGlUU0OdFazbHmeIoajWMCAP1baW"
          />
          <div>
            <p className="text-xs font-bold text-slate-800">Budi Santoso</p>
            <p className="text-[10px] text-slate-400">Head of Operations</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Topbar = () => {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-8 h-16 shadow-sm dark:shadow-none">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-100 transition-all font-body-md"
            placeholder="Cari pesanan atau gear..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-slate-500">
          <span className="material-symbols-outlined hover:text-blue-700 transition-colors cursor-pointer">notifications</span>
          <span className="material-symbols-outlined hover:text-blue-700 transition-colors cursor-pointer">help_outline</span>
        </div>
        <div className="h-8 w-px bg-slate-100"></div>
        <span className="text-sm font-label-md text-blue-700">Admin Panel</span>
      </div>
    </header>
  );
};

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

const AdminDashboard = () => {
  const recentOrders = [
    { id: 1, name: 'Andi Ardiansyah', city: 'Jakarta Selatan', gear: 'Sony FE 24-70mm GM II', type: 'LENS', duration: '3 Hari', date: '12 - 15 Okt 2024', status: 'SELESAI', statusColor: 'bg-green-100 text-green-700', dotColor: 'bg-green-700', initials: 'AA', initialBg: 'bg-blue-100 text-blue-700' },
    { id: 2, name: 'Rina Safitri', city: 'Tangerang', gear: 'RED Komodo 6K Body', type: 'CAMERA', duration: '5 Hari', date: '14 - 19 Okt 2024', status: 'PROSES', statusColor: 'bg-blue-100 text-blue-700', dotColor: 'bg-blue-700', initials: 'RS', initialBg: 'bg-orange-100 text-orange-700' },
    { id: 3, name: 'Dito Kusuma', city: 'Bekasi', gear: 'DJI RS 3 Pro Combo', type: 'STABILIZER', duration: '1 Hari', date: '14 Okt 2024', status: 'DIKIRIM', statusColor: 'bg-orange-100 text-orange-700', dotColor: 'bg-orange-700', initials: 'DK', initialBg: 'bg-slate-100 text-slate-700' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Topbar />
        <main className="mt-16 p-8 flex-1 space-y-8">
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
            <StatCard icon="payments" label="Total Pendapatan" value="Rp 124,5M" trend="12%" trendColor="text-green-500" />
            <StatCard icon="schedule" label="Pesanan Aktif" value="42 Unit" status="Aktif" />
            <StatCard icon="shutter_speed" label="Gear Keluar" value="18 Items" status="In-Use" />
            <StatCard icon="person_add" label="Pelanggan Baru" value="126" trend="5" trendColor="text-green-500" />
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
                    <li className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm text-slate-400">movie</span>
                        </div>
                        <span className="text-sm font-medium text-slate-700">RED Komodo 6K</span>
                      </div>
                      <span className="text-xs font-bold text-slate-400">5 Unit</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="col-span-12 bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                <h4 className="font-headline-md text-on-background">Pesanan Terbaru</h4>
                <button className="text-blue-700 font-label-md hover:underline flex items-center gap-1">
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
                      <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {recentOrders.map((order) => (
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
                        <td className="px-8 py-4 text-right">
                          <button className="material-symbols-outlined text-slate-400 hover:text-blue-700 transition-colors">more_vert</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
        <footer className="w-full border-t border-slate-100 dark:border-slate-800 py-4 flex flex-col md:flex-row justify-between items-center px-8 mt-auto font-manrope text-xs text-slate-400">
          <p className="font-bold text-slate-800 dark:text-slate-200">© 2024 Lensify.co - Sistem Manajemen Inventaris Kamera Profesional</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a className="text-slate-400 hover:text-blue-500 hover:underline transition-all cursor-pointer" href="#">Pusat Bantuan</a>
            <a className="text-slate-400 hover:text-blue-500 hover:underline transition-all cursor-pointer" href="#">Kebijakan Privasi</a>
            <a className="text-slate-400 hover:text-blue-500 hover:underline transition-all cursor-pointer" href="#">Ketentuan Layanan</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminDashboard;
