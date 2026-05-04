import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-slate-100 dark:border-slate-800 shadow-[0_4px_20px_rgba(242,101,34,0.05)]">
      <div className="flex justify-between items-center h-16 px-6 md:px-12 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-extrabold tracking-tighter text-orange-600 dark:text-orange-400 font-headline-xl">
          lensify.co
        </Link>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-manrope text-sm tracking-tight">
          <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-orange-600 dark:hover:text-orange-300 transition-all duration-300" href="/#about">Tentang Kami</a>
          <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-orange-600 dark:hover:text-orange-300 transition-all duration-300" href="/#services">Layanan</a>
          <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-orange-600 dark:hover:text-orange-300 transition-all duration-300" href="/#catalog">Katalog</a>
          <a className="text-slate-600 dark:text-slate-400 font-medium hover:text-orange-600 dark:hover:text-orange-300 transition-all duration-300" href="/#testimonials">Testimoni</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md active:scale-95 transition-transform">
            Sewa Sekarang
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
