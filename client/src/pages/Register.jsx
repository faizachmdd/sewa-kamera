import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id === 'full-name' ? 'username' : e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            username: formData.username
          }
        }
      });

      if (authError) throw authError;

      // After successful registration, redirect to login
      alert('Pendaftaran berhasil! Silakan masuk dengan akun Anda.');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Gagal mendaftar. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#fffcfb] font-body-md text-slate-900 antialiased flex flex-col">
      {/* Simple Header */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="p-6 md:px-12 flex justify-between items-center max-w-7xl mx-auto w-full">
          <Link to="/" className="text-2xl font-black tracking-tighter text-orange-600">
            Lensify.co
          </Link>
          <div className="flex gap-4">
            <Link to="/" className="text-sm font-bold text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-lg">home</span> Beranda
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content: Registration Form */}
      <main className="flex-grow pt-32 pb-12 flex items-center justify-center px-4 relative">
        <div className="w-full max-w-md">
          {/* Registration Card */}
          <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-orange-900/5 p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-600"></div>
            
            {/* Form Header */}
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Buat Akun Baru</h1>
              <p className="text-slate-500 font-medium text-sm">Daftar sekarang untuk akses peralatan sinematografi terbaik.</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold flex items-center gap-2 border border-red-100">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block ml-1" htmlFor="full-name">Nama Lengkap</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-600 transition-all outline-none text-sm font-bold placeholder:text-slate-300" 
                  id="full-name" 
                  placeholder="Masukkan nama lengkap" 
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block ml-1" htmlFor="email">Alamat Email</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-600 transition-all outline-none text-sm font-bold placeholder:text-slate-300" 
                  id="email" 
                  placeholder="contoh@email.com" 
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block ml-1" htmlFor="password">Kata Sandi</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-600 transition-all outline-none text-sm font-bold placeholder:text-slate-300" 
                  id="password" 
                  placeholder="Min. 8 karakter" 
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button 
                disabled={loading}
                className={`w-full bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] py-5 rounded-2xl shadow-xl shadow-slate-200 hover:bg-orange-700 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`} 
                type="submit"
              >
                {loading ? 'Memproses...' : 'Daftar Sekarang'}
              </button>
            </form>

            {/* Footer Link */}
            <div className="mt-8 text-center">
              <p className="text-slate-500 text-xs font-bold">
                Sudah memiliki akun? <Link className="text-orange-600 hover:underline" to="/login">Masuk di sini</Link>
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex justify-center items-center gap-8 opacity-50 text-slate-400">
            <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <span className="material-symbols-outlined text-lg">verified_user</span> Terverifikasi
            </span>
            <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <span className="material-symbols-outlined text-lg">lock</span> Aman
            </span>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="p-8 text-center text-[10px] text-slate-400 font-black uppercase tracking-widest">
        © 2024 Lensify.co. Professional Gear Rental.
      </footer>
    </div>
  );
};

export default Register;
