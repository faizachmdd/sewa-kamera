import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-6">lensify.co</div>
            <p className="font-manrope text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Penyedia jasa sewa kamera dan peralatan film profesional terdepan di Jakarta, melayani kreator di seluruh Indonesia.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">camera</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">video_library</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Navigasi</h4>
            <ul className="space-y-4 font-manrope text-sm">
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Tentang Kami</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Katalog Gear</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Promo Bulanan</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Karir</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Bantuan</h4>
            <ul className="space-y-4 font-manrope text-sm">
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Pusat Bantuan</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Syarat & Ketentuan</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Kebijakan Privasi</a></li>
              <li><a className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" href="#">Cara Sewa</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Lokasi Kami</h4>
            <p className="font-manrope text-sm text-slate-500 dark:text-slate-400 mb-4">Jl. Kemang Raya No. 45, Jakarta Selatan, 12730</p>
            <div className="w-full h-32 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all">
              <img 
                alt="Office Location Map" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSJLBsrAM03lkMn3LXuWq4CoFjFA1cxyG7J_ROi6xBXDBzoQEMfVeSawqQ7kokIO73a74w8xzQIf8n-OycjNZ9sBr0xEk1nqw7gvu6N-OWNtZ7tMKK0H2x4XuTihUpvX4crCO8M3Gyd8xgUwClv8p3GNjdZS0wnZ0jHK1waNgKX5po95vFuTpKaPzLlRPrMRR0b1jVEZHCHl1vRCwJA9b45cbvAthzBzVMgSl1xL6CoqPs16F5OdHw3egDcA4fvqvR4J7MRzOKdUhN"
              />
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-manrope text-xs md:text-sm text-slate-500 dark:text-slate-400">
            © 2024 lensify.co - Professional Gear Rental. Dibuat untuk Kreator Indonesia.
          </p>
          <div className="flex gap-6">
            <span className="font-bold text-blue-700 dark:text-blue-400 font-manrope text-sm">Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
