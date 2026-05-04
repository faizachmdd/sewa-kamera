import React from 'react';

const Settings = () => {
  return (
    <div>
      <h2 className="font-headline-lg text-on-background">Pengaturan Sistem</h2>
      <p className="text-slate-500 text-body-md mt-1 mb-8">Konfigurasi pengaturan aplikasi Lensify.</p>
      
      <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm text-center">
        <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">settings_suggest</span>
        <h3 className="text-xl font-bold text-slate-700">Segera Hadir</h3>
        <p className="text-slate-500 mt-2">Halaman ini akan digunakan untuk mengatur profil toko, metode pembayaran, dan preferensi aplikasi lainnya.</p>
      </div>
    </div>
  );
};

export default Settings;
