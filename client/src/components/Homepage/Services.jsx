import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      icon: 'schedule',
      title: 'Sewa Harian & Mingguan',
      description: 'Fleksibilitas penuh untuk durasi produksi Anda. Mulai dari satu hari hingga kontrak jangka panjang dengan harga kompetitif.'
    },
    {
      icon: 'photo_camera',
      title: 'Professional Equipment',
      description: 'Akses ke brand ternama seperti Sony, Canon, RED, dan Arri beserta ekosistem lensa cinema terlengkap di kelasnya.'
    },
    {
      icon: 'local_shipping',
      title: 'Antar Jemput Lokasi',
      description: 'Fokus pada kreativitas Anda, biarkan kami yang mengurus logistik. Pengiriman gear tepat waktu ke lokasi syuting Anda.'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <span id="services" className="absolute -top-24"></span>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-orange-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Layanan Unggulan Kami</h2>
          <p className="text-slate-500 leading-relaxed font-medium">Kami menyediakan ekosistem penyewaan yang dirancang untuk mendukung alur kerja profesional Anda dengan standar industri tertinggi.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="p-10 rounded-[2.5rem] border border-slate-50 bg-slate-50/30 hover:bg-white hover:shadow-[0_30px_60px_rgba(242,101,34,0.08)] transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-orange-700 mb-8 group-hover:bg-orange-700 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <span className="material-symbols-outlined text-4xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{service.title}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm font-medium">{service.description}</p>
              <motion.a 
                whileHover={{ x: 5 }}
                className="text-orange-700 font-black text-xs uppercase tracking-widest flex items-center gap-2 group/link" 
                href="#"
              >
                Detail Layanan 
                <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
