import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (authError) throw authError;

      const { user } = data;
      
      // Fetch profile to get role
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) throw profileError;

      // Save user info to localStorage (compatibility with existing code)
      localStorage.setItem('token', data.session.access_token);
      localStorage.setItem('user', JSON.stringify(profile));

      // Redirect based on role
      if (profile.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/customer/catalog');
      }
    } catch (err) {
      setError(err.message || 'Gagal masuk. Periksa kembali email dan password Anda.');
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
      
      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center pt-32 pb-12 px-4 relative">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-orange-900/5 p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-600"></div>
            
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Selamat Datang</h1>
              <p className="text-slate-500 font-medium text-sm">Masuk ke akun Anda untuk mulai menyewa.</p>
            </div>
            
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold flex items-center gap-2 border border-red-100">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6 text-left">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 block ml-1" htmlFor="email">Alamat Email</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-600 transition-colors">mail</span>
                  <input 
                    className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-600 transition-all outline-none text-sm font-bold placeholder:text-slate-300" 
                    id="email" 
                    placeholder="nama@email.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[11px] font-black uppercase tracking-widest text-slate-400" htmlFor="password">Kata Sandi</label>
                  <a className="text-[10px] font-black uppercase text-orange-600 hover:underline transition-all" href="#">Lupa?</a>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-600 transition-colors">lock</span>
                  <input 
                    className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-600 transition-all outline-none text-sm font-bold placeholder:text-slate-300" 
                    id="password" 
                    placeholder="••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              {/* Submit Button */}
              <button 
                disabled={loading}
                className={`w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-700 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-slate-200 flex justify-center items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`} 
                type="submit"
              >
                {loading ? 'Memproses...' : 'Masuk Sekarang'}
              </button>
            </form>
            
            {/* Footer Sign up */}
            <div className="mt-8 text-center">
              <p className="text-slate-500 text-xs font-bold">
                Belum memiliki akun? <Link className="text-orange-600 hover:underline" to="/register">Daftar sekarang</Link>
              </p>
            </div>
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

export default Login;
