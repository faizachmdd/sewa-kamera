import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const CustomerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/login');
      }
    };
    
    checkAuth();

    // Update cart count
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(cart.length);
    };

    updateCart();
    window.addEventListener('storage', updateCart);
    return () => window.removeEventListener('storage', updateCart);
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };


  return (
    <div className="min-h-screen bg-background font-body-md text-on-surface selection:bg-orange-100 selection:text-orange-900 antialiased">
      {/* TopAppBar */}
      <header className="bg-white/90 backdrop-blur-md fixed top-0 w-full z-50 border-b border-slate-200/60 shadow-sm shadow-orange-900/5">
        <div className="flex justify-between items-center h-16 px-6 w-full mx-auto">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold tracking-tight text-orange-600">Lensify.co</Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/customer/catalog" className={`text-sm font-semibold transition-all duration-200 ${location.pathname === '/customer/catalog' || location.pathname === '/customer' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-slate-500 hover:text-slate-900'}`}>Catalog</Link>
              <Link to="/customer/rentals" className={`text-sm font-semibold transition-all duration-200 ${location.pathname === '/customer/rentals' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-slate-500 hover:text-slate-900'}`}>My Rentals</Link>
              <Link to="#" className="text-slate-500 hover:text-slate-900 text-sm font-semibold transition-all duration-200">Support</Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group hidden sm:block">
              <input 
                className="w-64 pl-10 pr-4 py-2 bg-slate-50 border-none rounded-full text-sm focus:ring-2 focus:ring-orange-500/20 transition-all outline-none" 
                placeholder="Cari gear kamera..." 
                type="text"
              />
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-sm">search</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Link to="/customer/cart" className="p-2 relative text-slate-600 hover:bg-slate-50 rounded-full transition-all active:scale-95 duration-150">
                <span className="material-symbols-outlined">shopping_cart</span>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-700 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-all">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              
              <div className="group relative ml-2">
                <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-slate-200 cursor-pointer">
                  <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtz5ZvIqy-dxH_gFyVD_FX1MKKgPtF-MhuiYIoYMha9QapFAdXtyWIzLYaJ74CzOAYuMrwyq4N3B7MRAGCoD1MMThLJ3I6uSc4dIv5NWND-hCI4w4sVyo5_HTTmzT_y30dupSRb2TBYep3DglkQmgFVFMmzqfErC6CzxV9o7II1TK8anwyPAf3m5Vqhj6RBvE-Mpf1eSsGlEDTnCf4zhuFRZba1pTirlFh9PCruKelOzu_XrItFGWzlhncoIyV4pSIQiOsgg_bQAMH" />
                </div>
                {/* Dropdown Logout */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200">
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">logout</span> Keluar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex pt-16 min-h-screen w-full mx-auto">
        {/* Sidebar / Filter Section */}
        <aside className="hidden lg:flex flex-col h-[calc(100vh-64px)] w-64 fixed left-auto top-16 border-r border-slate-200 bg-white p-6 overflow-y-auto">
          <div className="mb-8">
            <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Kategori</h3>
            <div className="space-y-1">
              <Link to="/customer/catalog" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${location.pathname === '/customer/catalog' || location.pathname === '/customer' ? 'bg-orange-50 text-orange-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                <span className="material-symbols-outlined text-lg">grid_view</span>
                <span className="text-sm">Semua Gear</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-lg">camera_roll</span>
                <span className="text-sm">Kamera</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-lg">camera</span>
                <span className="text-sm">Lensa</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-lg">highlight</span>
                <span className="text-sm">Lighting</span>
              </button>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Filter Harga</h3>
            <div className="space-y-4">
              <input className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-700" max="5000000" min="100000" step="50000" type="range"/>
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>Rp 100rb</span>
                <span>Rp 5jt+</span>
              </div>
              <div className="space-y-2">
                {['Di bawah Rp 500rb', 'Rp 500rb - Rp 1.5jt', 'Di atas Rp 1.5jt'].map((label, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer group">
                    <input className="rounded border-slate-300 text-orange-700 focus:ring-orange-500 w-4 h-4" type="checkbox"/>
                    <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors font-medium">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto p-4 bg-orange-50/50 rounded-2xl border border-orange-100">
            <p className="text-[11px] font-extrabold text-orange-700 mb-1 uppercase tracking-wider">Butuh Bantuan?</p>
            <p className="text-[10px] text-slate-500 mb-3 leading-relaxed font-medium">Hubungi teknisi kami untuk rekomendasi gear terbaik.</p>
            <button className="w-full py-2 bg-orange-700 text-white text-[10px] font-bold rounded-lg hover:bg-orange-800 transition-all">
              Chat WhatsApp
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-8 lg:p-12">
          <div className="w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Floating Cart Widget (Simplified implementation of HTML requirement) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <Link to="/customer/cart" className="bg-white rounded-2xl shadow-2xl shadow-orange-900/10 border border-slate-100 p-4 w-64 hover:-translate-y-1 transition-all group block">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-slate-900 text-[11px] uppercase tracking-wider">Keranjang Sewa</h4>
            <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">{cartCount} Item</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">Lihat dan proses penyewaan gear yang Anda pilih.</p>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between">
             <span className="text-[10px] font-bold text-orange-700">Lihat Detail</span>
             <span className="material-symbols-outlined text-sm text-orange-700 group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default CustomerLayout;
