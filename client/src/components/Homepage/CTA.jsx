import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-primary rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl -ml-32 -mb-32"></div>
          <h2 className="font-headline-xl text-white mb-8 relative z-10">Siap untuk Shooting Besok?</h2>
          <p className="text-blue-100 font-body-lg mb-10 max-w-xl mx-auto relative z-10">Dapatkan diskon 15% untuk penyewaan pertama Anda. Amankan gear impianmu sekarang sebelum slot penuh.</p>
          <div className="flex justify-center relative z-10">
            <Link to="/login" className="bg-white text-primary px-10 py-4 rounded-xl font-headline-md shadow-xl hover:bg-slate-50 transition-colors">
              Sewa Sekarang
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
