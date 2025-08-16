import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/ui/Hero';
import Features from '../components/ui/Features';
import MusicSheetShowcase from '../components/music/MusicSheetShowcase';
import Testimonials from '../components/ui/Testimonials';
import FAQ from '../components/ui/FAQ';
import CallToAction from '../components/ui/CallToAction';

const HomePage: React.FC = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <MusicSheetShowcase />
        <Testimonials />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
