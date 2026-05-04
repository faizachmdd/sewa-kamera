import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-orange-50/30 to-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block py-1.5 px-4 rounded-full bg-orange-100 text-orange-700 font-label-sm mb-6 uppercase tracking-[0.2em] shadow-sm shadow-orange-100"
          >
            Professional Gear Rental
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-headline-xl text-on-surface mb-6 leading-[1.1] tracking-tight"
          >
            Wujudkan Visi Kreatif Anda dengan Gear <span className="text-orange-600 relative inline-block">
              Terbaik.
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-orange-200/50 -z-10"
              />
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-body-lg text-slate-500 mb-8 max-w-lg leading-relaxed"
          >
            Sewa kamera cinema, lensa premium, and peralatan produksi kelas atas dengan proses cepat, terpercaya, dan harga transparan.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/login" className="bg-orange-700 text-white px-8 py-4 rounded-2xl font-label-md shadow-xl shadow-orange-200 hover:bg-orange-800 transition-all flex items-center gap-2 group">
                Lihat Katalog Gear
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </motion.div>
            <motion.button 
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', scale: 1.02 }}
              className="border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-label-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-orange-600">play_circle</span>
              Lihat Showreel
            </motion.button>
          </motion.div>
        </motion.div>
        
        <div className="relative">
          {/* Decorative shapes */}
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-orange-100 rounded-3xl -z-10 blur-xl opacity-60"
          ></motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            whileHover={{ rotate: 0, scale: 1.02, transition: { duration: 0.3 } }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(242,101,34,0.15)] border-8 border-white group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/5 to-transparent z-10"></div>
            <img 
              alt="Lensify Logo" 
              className="w-full h-auto object-contain bg-white p-12 group-hover:scale-105 transition-transform duration-700" 
              src="/logo_lensify.jpg"
            />
          </motion.div>
          
          {/* Floating Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl border border-white/50 flex items-center gap-4 z-20"
          >
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-700">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 tracking-tight">1,200+</div>
              <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Kreator Terpercaya</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
