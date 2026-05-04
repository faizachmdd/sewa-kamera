import React from 'react';
import Navbar from '../components/Homepage/Navbar';
import Hero from '../components/Homepage/Hero';
import About from '../components/Homepage/About';
import Services from '../components/Homepage/Services';
import Catalog from '../components/Homepage/Catalog';
import Testimonials from '../components/Homepage/Testimonials';
import CTA from '../components/Homepage/CTA';
import Footer from '../components/Homepage/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-background font-body-md text-on-surface">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Catalog />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
