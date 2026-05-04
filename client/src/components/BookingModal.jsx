import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

const BookingModal = ({ product, onClose }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guaranteeFile, setGuaranteeFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Calculate total price
  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive
    return diffDays > 0 ? diffDays * product.price_per_day : 0;
  };

  const totalPrice = calculateTotal();
  const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!guaranteeFile) {
      alert('Harap unggah KTP/SIM sebagai jaminan');
      return;
    }
    
    const end = new Date(endDate);
    const start = new Date(startDate);
    if (end < start) {
      alert('Tanggal selesai tidak valid');
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Silakan login terlebih dahulu');

      // 1. Upload guarantee file to Supabase Storage
      const fileExt = guaranteeFile.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('guarantees')
        .upload(fileName, guaranteeFile);

      if (uploadError) throw uploadError;

      // 2. Create booking record in Database
      const { error: dbError } = await supabase
        .from('bookings')
        .insert([{
          user_id: user.id,
          product_id: product.id,
          start_date: startDate,
          end_date: endDate,
          total_price: totalPrice,
          guarantee_file: fileName,
          status: 'pending',
          payment_status: 'unpaid'
        }]);

      if (dbError) throw dbError;

      alert('Berhasil menyewa! Silakan cek menu Sewa Saya untuk melakukan pembayaran.');
      onClose();
      window.location.href = '/customer/rentals';
    } catch (err) {
      console.error(err);
      alert(err.message || 'Terjadi kesalahan saat menyewa');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-extrabold text-slate-800">Sewa Gear</h3>
            <p className="text-sm text-slate-500 mt-1">{product.name}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tanggal Mulai</label>
                <input 
                  type="date" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tanggal Selesai</label>
                <input 
                  type="date" 
                  value={endDate} 
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Upload Jaminan (KTP/SIM)</label>
              <div className="w-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-100 hover:border-slate-300 transition-colors relative overflow-hidden group">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setGuaranteeFile(e.target.files[0])}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  required
                />
                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2 group-hover:text-blue-500 transition-colors">id_card</span>
                <span className="text-sm font-medium text-slate-600">
                  {guaranteeFile ? guaranteeFile.name : 'Klik atau seret file KTP/SIM ke sini'}
                </span>
                <span className="text-xs text-slate-400 mt-1">Maks. 5MB (JPG, PNG)</span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-5 mt-6 border border-blue-100">
              <div className="flex justify-between items-center mb-2 text-sm text-blue-800">
                <span>Harga per hari</span>
                <span className="font-medium">{formatter.format(product.price_per_day)}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-blue-800 mb-4">
                <span>Durasi sewa</span>
                <span className="font-medium">
                  {startDate && endDate ? `${Math.ceil(Math.abs(new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1} hari` : '-'}
                </span>
              </div>
              <div className="w-full h-px bg-blue-200/50 mb-4"></div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-blue-900">Total Pembayaran</span>
                <span className="text-xl font-extrabold text-blue-700">{formatter.format(totalPrice)}</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading || !startDate || !endDate || !guaranteeFile}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_20px_rgba(37,99,235,0.2)] hover:shadow-[0_8px_30px_rgba(37,99,235,0.3)] mt-2"
            >
              {loading ? 'Memproses...' : 'Sewa Sekarang'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
