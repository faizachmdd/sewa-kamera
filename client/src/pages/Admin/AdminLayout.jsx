import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: 'dashboard', label: 'Beranda', path: '/admin/dashboard' },
    { icon: 'camera_roll', label: 'Inventaris', path: '/admin/inventory' },
    { icon: 'receipt_long', label: 'Pesanan', path: '/admin/orders' },
    { icon: 'group', label: 'Pelanggan', path: '/admin/customers' },
    { icon: 'analytics', label: 'Laporan', path: '/admin/reports' },
    { icon: 'settings', label: 'Pengaturan', path: '/admin/settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user')) || { username: 'Admin' };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-[4px_0_24px_rgba(0,82,204,0.04)] flex flex-col overflow-y-auto z-50">
      <div className="p-8">
        <h1 className="text-xl font-extrabold tracking-tighter text-orange-700 dark:text-white font-manrope">Lensify Admin</h1>
        <p className="text-[10px] text-slate-400 font-medium tracking-widest mt-1 uppercase">Technical Excellence</p>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out font-manrope text-sm tracking-tight ${
                isActive
                  ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 font-bold border-r-4 border-orange-700'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-orange-600'
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-6 border-t border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
            {user.username.substring(0,2).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">{user.username}</p>
            <p className="text-[10px] text-slate-400">Head of Operations</p>
          </div>
        </div>
        <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors" title="Keluar">
          <span className="material-symbols-outlined">logout</span>
        </button>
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
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-orange-100 transition-all font-body-md"
            placeholder="Cari pesanan atau gear..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-slate-500">
          <span className="material-symbols-outlined hover:text-orange-700 transition-colors cursor-pointer">notifications</span>
          <span className="material-symbols-outlined hover:text-orange-700 transition-colors cursor-pointer">help_outline</span>
        </div>
        <div className="h-8 w-px bg-slate-100"></div>
        <span className="text-sm font-label-md text-orange-700">Admin Panel</span>
      </div>
    </header>
  );
};

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Topbar />
        <main className="mt-16 p-8 flex-1 space-y-8 overflow-y-auto">
          <Outlet />
        </main>
        <footer className="w-full border-t border-slate-100 py-4 flex flex-col md:flex-row justify-between items-center px-8 mt-auto font-manrope text-xs text-slate-400">
          <p className="font-bold text-slate-800">© 2024 Lensify.co - Sistem Manajemen Inventaris Kamera Profesional</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a className="text-slate-400 hover:text-orange-500 hover:underline transition-all cursor-pointer" href="#">Pusat Bantuan</a>
            <a className="text-slate-400 hover:text-orange-500 hover:underline transition-all cursor-pointer" href="#">Kebijakan Privasi</a>
            <a className="text-slate-400 hover:text-orange-500 hover:underline transition-all cursor-pointer" href="#">Ketentuan Layanan</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
