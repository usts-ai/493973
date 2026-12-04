import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Collections from '../components/Collections';
import DeliveryDemo from '../components/DeliveryDemo';
import Occasions from '../components/Occasions';
import Atelier from '../components/Atelier';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Collections />
        <DeliveryDemo />
        <Occasions />
        <Atelier />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default HomePage;
