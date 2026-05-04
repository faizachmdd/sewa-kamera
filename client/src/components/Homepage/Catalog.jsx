import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const Catalog = ({ isPage = false, onRentClick }) => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Semua Gear');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: true });
        
        if (error) throw error;
        setProducts(data || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);


  const categories = ['Semua Gear', 'Kamera', 'Lensa', 'Lighting', 'Aksesoris'];

  const filteredItems = activeCategory === 'Semua Gear' 
    ? products 
    : products.filter(item => item.category === activeCategory);

  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  });

  const handleRent = (item) => {
    if (onRentClick) {
      onRentClick(item);
    } else {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
      } else {
        navigate('/catalog');
      }
    }
  };

  const addToCart = (item) => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const isExist = savedCart.find(cartItem => cartItem.id === item.id);
    
    if (isExist) {
      alert('Gear ini sudah ada di keranjang!');
      return;
    }

    const newCart = [...savedCart, item];
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('storage'));
    alert(`${item.name} berhasil ditambahkan ke keranjang!`);
  };

  const getImageUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000';
    if (url.startsWith('http')) return url;
    // If it's a relative path from Supabase Storage, you might need to construct the URL here
    // For now, we assume it's either a full URL or we'll need to update this later
    return url;
  };


  // 1. RENDER UNTUK LANDING PAGE (BERANDA)
  if (!isPage) {
    return (
      <section className="py-20 bg-white" id="catalog">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">Gear Pilihan Terpopuler</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Lihat 4 perlengkapan yang paling sering disewa oleh para profesional bulan ini.</p>
          </motion.div>

          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-orange-700 text-white shadow-lg shadow-orange-200' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.slice(0, 4).map((item, index) => (
                <motion.div 
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -12, transition: { duration: 0.3 } }}
                  className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:shadow-[0_20px_50px_rgba(242,101,34,0.1)] transition-all duration-300 group"
                >
                  <div className="relative h-64 bg-slate-50 overflow-hidden">
                    <img src={getImageUrl(item.image_url)} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute top-4 right-4 ${item.available ? 'bg-green-500' : 'bg-orange-500'} text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider`}>
                      {item.available ? 'Tersedia' : 'Disewa'}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-[10px] font-black text-orange-700 uppercase mb-2 tracking-widest">{item.category}</div>
                    <h4 className="font-black text-slate-900 group-hover:text-orange-700 transition-colors truncate text-base">{item.name}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    );
  }

  // 2. RENDER UNTUK DASHBOARD CUSTOMER (ISPAGE=TRUE)
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Katalog Kamera & Lensa</h1>
            <p className="text-slate-500 mt-2 text-sm font-medium">Sewa perlengkapan sinematografi terbaik dengan standar laboratorium.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Urutkan:</span>
            <select className="border-none bg-white text-xs font-bold text-slate-700 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500/10 ring-1 ring-slate-100 px-4 py-2.5 outline-none cursor-pointer">
              <option>Paling Populer</option>
              <option>Terbaru</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
            </select>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-orange-900/5 transition-all group relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
              <img 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                src={getImageUrl(item.image_url)}
              />
              <div className="absolute top-4 left-4">
                <span className={`text-[10px] font-extrabold px-3 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-md shadow-sm ${
                  item.available 
                    ? 'bg-green-50/90 text-green-700 border border-green-100' 
                    : 'bg-orange-50/90 text-orange-700 border border-orange-100'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`}></span>
                  {item.available ? 'Tersedia' : 'Disewa'}
                </span>
              </div>
              <button className="absolute top-4 right-4 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-300 hover:text-red-500 transition-all shadow-sm">
                <span className="material-symbols-outlined text-lg">favorite</span>
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-orange-700 transition-colors">{item.name}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{item.category}</p>
              </div>
              <div className="flex gap-2 mb-6">
                <span className="px-2.5 py-1 bg-slate-50 text-[10px] text-slate-500 rounded-lg font-bold uppercase border border-slate-100">4K 60P</span>
                <span className="px-2.5 py-1 bg-slate-50 text-[10px] text-slate-500 rounded-lg font-bold uppercase border border-slate-100">Pro Gear</span>
              </div>
              <div className="flex items-end justify-between pt-4 border-t border-slate-50">
                <div>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-tighter mb-0.5">Mulai dari</p>
                  <p className="text-orange-700 font-black text-xl tracking-tight">
                    {formatter.format(item.price_per_day)}
                    <span className="text-[10px] text-slate-400 font-bold uppercase ml-1">/ hari</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => addToCart(item)}
                    disabled={!item.available}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl hover:bg-orange-50 hover:text-orange-700 transition-all flex items-center justify-center border border-slate-100 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                  </button>
                  <button 
                    onClick={() => handleRent(item)}
                    disabled={!item.available}
                    className="px-6 py-2.5 bg-orange-700 text-white rounded-xl text-xs font-black hover:bg-orange-800 active:scale-95 transition-all shadow-lg shadow-orange-200 disabled:bg-slate-100 disabled:text-slate-300 disabled:shadow-none"
                  >
                    {item.available ? 'Sewa' : 'Habis'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <nav className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:shadow-lg transition-all">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-orange-700 text-white font-black shadow-lg shadow-orange-200">1</button>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-white hover:shadow-lg transition-all font-bold">2</button>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-white hover:shadow-lg transition-all font-bold">3</button>
          <span className="px-2 text-slate-300 font-bold">...</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:shadow-lg transition-all">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Catalog;
