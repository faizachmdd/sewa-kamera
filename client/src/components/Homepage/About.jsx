import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-32 bg-[#fffcfb] relative overflow-hidden">
      <span id="about" className="absolute -top-24"></span>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="space-y-6">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="rounded-[2.5rem] overflow-hidden h-56 shadow-2xl border-4 border-white"
              >
                <img 
                  alt="Production Set" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB-7gX-Yz019CFWz5-Q7M2VDQDu-m21ZWPTcX0_72CnOZUR8-5JLFrq_Pa51zo2ID5u_ChMlht2Efzb5ofUrk_SsJE1WQkOw5aJ91XWwGLexQhujzqFD51h8-ImVttq9LpRQ6WN466-X6mT4YvUXeij9HKw5FA3uWyuBPvUYLZTfOMJ4ujilHar8nb2_D9teVOAzTsDEe9vdG0RHX-pV4XCksmMu9AzYkxx480g_-cv2x6HgAYt3PMGLWVFNr2ieZej-9wO_y8SmIF"
                />
              </motion.div>
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="rounded-[2.5rem] overflow-hidden h-72 bg-orange-700 flex items-center justify-center p-8 text-white shadow-2xl shadow-orange-200"
              >
                <div className="text-center">
                  <span className="text-6xl font-black mb-2 block tracking-tighter">10th</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Pengalaman</span>
                </div>
              </motion.div>
            </div>
            <div className="space-y-6 pt-12">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="rounded-[2.5rem] overflow-hidden h-72 shadow-2xl border-4 border-white"
              >
                <img 
                  alt="Camera Lens" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBen4Wqh44UZ81cxAM_S_UTT8yW09oxvTr3fxVBjNNZc8AI7FJqHH3jANyauxMRSSwTXrKixzDm7rr_P46lv-hI6o59n1q4gujwcev5YeAdSWotCtafpdfAtSAGxeXgmqkDXoxu9rCPv1lplwpj-44RvVwnyRh01gKxvIYbcMyN7nZHviYVK4xiromLwxZvdBHXtoCF5U3sVIB86ev3GJtpPPkr5MsrP8axVVvqcBMQEf92E2__L2b4RUYabjS2YtVdfMY24UlAlm9-"
                />
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="rounded-[2.5rem] overflow-hidden h-56 shadow-2xl border-4 border-white"
              >
                <img 
                  alt="Editing Suite" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRlByKEeJxmqiqxdGX1yzr9_nal0EHoOWNBZK9x4hp7xzXQ_UFzBH-2TzxPLWnw3_D4B3OYmrueJLpyklA9PPeqmreiyDAushImb0IDhPxoceeOI85MfZZA6pa6lCRMy79IKfpkwuclHvfRm6cELUbVxUsuEf1ha57ZCj5Y0txzrAKsYPqjtn09L4dVYgc3BUWinN4WGiQt34NlePQuf4tdHHtW_HRqaFskFREycVBSiuNjl_YHUbuurEydg3sIMojpz-e3pPbEAwv"
                />
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-orange-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">About Lensify</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.2] tracking-tight">Partner Terpercaya untuk Setiap <span className="text-orange-600">Frame.</span></h2>
            <p className="text-slate-500 mb-10 leading-relaxed font-medium">
              lensify.co hadir sebagai solusi bagi para kreator di Indonesia yang membutuhkan akses ke peralatan kelas dunia tanpa beban kepemilikan. Kami percaya bahwa kualitas visual yang luar biasa seharusnya dapat diakses oleh semua orang.
            </p>
            <div className="grid grid-cols-1 gap-6 mb-12">
              {[
                'Kurasi gear profesional oleh para ahli',
                'Maintenance rutin untuk performa maksimal',
                'Dukungan teknis 24/7 untuk penyewa'
              ].map((text, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 group-hover:bg-orange-700 group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  </div>
                  <span className="text-slate-700 font-bold text-sm tracking-tight">{text}</span>
                </motion.div>
              ))}
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-700 transition-all shadow-xl shadow-slate-200"
            >
              Pelajari Lebih Lanjut
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
