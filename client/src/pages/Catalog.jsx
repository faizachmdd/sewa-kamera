import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Homepage/Navbar';
import Footer from '../components/Homepage/Footer';
import CatalogComponent from '../components/Homepage/Catalog';
import BookingModal from '../components/BookingModal';
import { supabase } from '../lib/supabase';

const CatalogPage = ({ isDashboard }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate();

  const handleOpenBooking = async (product) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/login');
    } else {
      setSelectedProduct(product);
    }
  };


  if (isDashboard) {
    return (
      <div className="w-full">
        <CatalogComponent showViewAll={false} isPage={true} onRentClick={handleOpenBooking} />
        {selectedProduct && (
          <BookingModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        {/* Page Header */}
        <div className="bg-surface-container-low border-b border-slate-100 pt-16 pb-8">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-4">
              <Link to="/" className="hover:text-primary">Beranda</Link>
              <span className="material-symbols-outlined text-xs">chevron_right</span>
              <span className="text-primary font-semibold">Katalog</span>
            </nav>
            <h1 className="font-headline-xl text-on-surface mb-4">Katalog Gear Profesional</h1>
            <p className="text-on-surface-variant max-w-2xl">Jelajahi koleksi kamera cinema, lensa premium, dan perlengkapan produksi terbaik kami untuk kebutuhan visi kreatif Anda.</p>
          </div>
        </div>
        
        {/* Catalog Content */}
        <CatalogComponent showViewAll={false} isPage={true} onRentClick={handleOpenBooking} />
      </main>
      <Footer />

      {selectedProduct && (
        <BookingModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default CatalogPage;
