import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.price_per_day), 0);

  const getImageUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url.startsWith('/') ? '' : '/'}${url}`;
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="font-headline-lg text-on-background">Keranjang Sewa</h2>
          <p className="text-slate-500 text-body-md mt-1">Daftar gear yang siap untuk Anda sewa.</p>
        </div>
        {cartItems.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-red-500 text-sm font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
          >
            Kosongkan Keranjang
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Item List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-center group hover:shadow-md transition-all">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={getImageUrl(item.image_url)} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">{item.category}</p>
                  <p className="text-sm font-bold text-orange-700">{formatter.format(item.price_per_day)} <span className="text-[10px] text-slate-400 font-normal">/ Hari</span></p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))
          ) : (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-4xl text-slate-300">shopping_cart_off</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Keranjang Anda Kosong</h3>
              <p className="text-slate-500 text-sm mb-6">Jelajahi katalog kami dan temukan gear terbaik untuk produksi Anda.</p>
              <button 
                onClick={() => navigate('/catalog')}
                className="bg-orange-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-800 transition-all shadow-lg shadow-orange-100"
              >
                Lihat Katalog
              </button>
            </div>
          )}
        </div>

        {/* Summary Card */}
        {cartItems.length > 0 && (
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl sticky top-32">
              <h3 className="font-bold text-lg text-slate-800 mb-6">Ringkasan Sewa</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Total Item</span>
                  <span className="font-bold text-slate-800">{cartItems.length} Gear</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Estimasi Biaya</span>
                  <span className="font-bold text-slate-800">{formatter.format(totalPrice)}</span>
                </div>
                <div className="h-px bg-slate-50"></div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-800">Total Per Hari</span>
                  <span className="font-extrabold text-xl text-orange-700">{formatter.format(totalPrice)}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/catalog')}
                className="w-full bg-orange-700 text-white py-4 rounded-2xl font-bold hover:bg-orange-800 transition-all shadow-lg shadow-orange-200 mb-4"
              >
                Lanjut ke Pembayaran
              </button>
              <p className="text-[10px] text-center text-slate-400 italic">Klik tombol di atas untuk memilih durasi sewa di halaman katalog.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
