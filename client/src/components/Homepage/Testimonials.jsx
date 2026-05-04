import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Andra Putera',
      role: 'Cinematographer',
      text: '"Pilihan lensanya sangat lengkap dan kondisinya seperti baru. Sangat membantu untuk project wedding cinematic saya bulan lalu."'
    },
    {
      name: 'Siska Amelia',
      role: 'Content Creator',
      text: '"Proses booking yang tidak ribet dan customer servicenya sangat informatif saat saya tanya teknis soal mount lensa."'
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <span id="testimonials" className="absolute -top-24"></span>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-1"
          >
            <h2 className="font-headline-lg text-on-surface mb-6">Apa Kata <span className="text-primary">Kreator</span> Tentang Kami?</h2>
            <p className="text-on-surface-variant mb-8">Ketenangan pikiran adalah prioritas kami. Simak pengalaman para profesional yang telah mempercayakan produksinya kepada kami.</p>
            <div className="flex gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    alt={`User ${i}`} 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover" 
                    src={`https://i.pravatar.cc/150?u=${i + 10}`}
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-bold text-on-surface">4.9/5 Rating</div>
                <div className="text-slate-500">dari 500+ review</div>
              </div>
            </div>
          </motion.div>
          <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
            {testimonials.map((testi, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-surface p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="flex text-orange-400 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="font-body-md italic text-on-surface-variant mb-6">{testi.text}</p>
                <div className="flex items-center gap-3">
                  <div className="font-bold text-on-surface">{testi.name}</div>
                  <div className="text-xs text-slate-400">{testi.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
