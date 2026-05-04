import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals state
  const [showPayModal, setShowPayModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedRental, setSelectedRental] = useState(null);

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState('tunai');
  const [paymentProof, setPaymentProof] = useState(null);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const fetchRentals = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          products (
            name,
            category
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Flatten data for compatibility with existing render logic
      const formattedData = data.map(rental => ({
        ...rental,
        product_name: rental.products?.name,
        category: rental.products?.category
      }));

      setRentals(formattedData);
    } catch (err) {
      console.error('Error fetching rentals:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  const handlePaySubmit = async (e) => {
    e.preventDefault();
    if (paymentMethod === 'transfer' && !paymentProof) {
      alert('Harap unggah bukti transfer');
      return;
    }

    try {
      let proofUrl = null;
      if (paymentMethod === 'transfer' && paymentProof) {
        const fileExt = paymentProof.name.split('.').pop();
        const fileName = `${selectedRental.id}-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('payments')
          .upload(fileName, paymentProof);
        
        if (uploadError) throw uploadError;
        proofUrl = fileName;
      }

      const { error: updateError } = await supabase
        .from('bookings')
        .update({
          payment_method: paymentMethod,
          payment_proof: proofUrl,
          payment_status: 'pending'
        })
        .eq('id', selectedRental.id);

      if (updateError) throw updateError;
      
      alert('Pembayaran berhasil dikirim!');
      setShowPayModal(false);
      fetchRentals();
    } catch (err) {
      console.error(err);
      alert('Gagal mengirim pembayaran');
    }
  };

  const handleReturn = async (rental) => {
    if (!window.confirm('Apakah Anda yakin ingin mengembalikan gear ini?')) return;

    try {
      const { error: updateError } = await supabase
        .from('bookings')
        .update({ status: 'completed' })
        .eq('id', rental.id);

      if (updateError) throw updateError;
      
      setSelectedRental(rental);
      setShowReviewModal(true);
      fetchRentals();
    } catch (err) {
      console.error(err);
      alert('Gagal memproses pengembalian');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { error: reviewError } = await supabase
        .from('testimonials')
        .insert([{
          booking_id: selectedRental.id,
          user_id: user.id,
          product_id: selectedRental.product_id,
          rating,
          comment
        }]);

      if (reviewError) throw reviewError;
      
      alert('Terima kasih atas ulasan Anda!');
      setShowReviewModal(false);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Gagal mengirim ulasan');
    }
  };


  if (loading) return <div>Memuat data...</div>;

  const today = new Date();
  today.setHours(0,0,0,0);

  return (
    <>
      <div className="mb-8">
        <h2 className="font-headline-lg text-on-background">Sewa Saya</h2>
        <p className="text-slate-500 text-body-md mt-1">Kelola riwayat penyewaan, pembayaran, dan pengembalian Anda.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-[0_4px_24px_rgba(0,82,204,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gear</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tanggal Sewa</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Bayar</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status Sewa</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status Bayar</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {rentals.map((rental) => {
                const start = new Date(rental.start_date);
                const end = new Date(rental.end_date);
                end.setHours(0,0,0,0);
                const canReturn = today >= end || rental.status === 'completed';

                return (
                  <tr key={rental.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-4">
                      <p className="text-sm font-bold text-slate-800">{rental.product_name}</p>
                      <p className="text-[10px] text-slate-400">{rental.category}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm text-slate-700 font-medium">{start.toLocaleDateString('id-ID')} - {end.toLocaleDateString('id-ID')}</p>
                    </td>
                    <td className="px-8 py-4">
                      <p className="text-sm font-bold text-orange-700">{formatter.format(rental.total_price)}</p>
                    </td>
                    <td className="px-8 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        rental.status === 'completed' ? 'bg-green-100 text-green-700' :
                        rental.status === 'confirmed' ? 'bg-orange-100 text-orange-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {rental.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        rental.payment_status === 'unpaid' ? 'bg-red-100 text-red-700' :
                        rental.payment_status.startsWith('pending') ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {rental.payment_status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-right flex justify-end gap-2">
                      {rental.payment_status === 'unpaid' && (
                        <button 
                          onClick={() => { setSelectedRental(rental); setShowPayModal(true); }}
                          className="bg-orange-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-orange-700"
                        >
                          Bayar
                        </button>
                      )}
                      {rental.status === 'confirmed' && canReturn && (
                        <button 
                          onClick={() => handleReturn(rental)}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-700"
                        >
                          Kembalikan
                        </button>
                      )}
                      {rental.status === 'completed' && (
                        <button 
                          onClick={() => { setSelectedRental(rental); setShowReviewModal(true); }}
                          className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-200"
                        >
                          Nilai
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {rentals.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-8 py-8 text-center text-slate-500 font-medium">Belum ada riwayat sewa.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Pembayaran</h3>
              <button onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-slate-700"><span className="material-symbols-outlined">close</span></button>
            </div>
            <form onSubmit={handlePaySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Metode Pembayaran</label>
                <select 
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2"
                >
                  <option value="tunai">Tunai (Bayar di Toko)</option>
                  <option value="transfer">Transfer Bank</option>
                </select>
              </div>
              
              {paymentMethod === 'transfer' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Bukti Transfer (BCA: 1234567890)</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => setPaymentProof(e.target.files[0])}
                    className="w-full border border-slate-200 rounded-lg px-4 py-2 text-sm"
                    required
                  />
                </div>
              )}
              
              <div className="pt-4">
                <button type="submit" className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-700">Kirim Pembayaran</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Berikan Testimoni</h3>
              <button onClick={() => setShowReviewModal(false)} className="text-slate-400 hover:text-slate-700"><span className="material-symbols-outlined">close</span></button>
            </div>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Rating (1-5)</label>
                <input 
                  type="number" min="1" max="5" 
                  value={rating} onChange={(e) => setRating(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Ulasan</label>
                <textarea 
                  value={comment} onChange={(e) => setComment(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2" rows="3"
                  placeholder="Bagaimana pengalaman Anda menyewa gear ini?"
                  required
                ></textarea>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-800 transition-all shadow-lg shadow-orange-200">Kirim Testimoni</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default MyRentals;
