'use client';

import { useState } from 'react';
import IntroLoader from '../components/Introloader';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ClientMarquee from '../components/ClientMarquee';
import About from '../components/About';
import ServicesWaypoint from '../components/ServicesWaypoint';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import AboutSection from '../components/AboutSection';
import HeroSection from '../components/Cupsection';

export default function Home() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <>
      <IntroLoader onComplete={() => setLoaderComplete(true)} />

      <div
        className="bg-cream-200 text-forest-800 min-h-screen"
        style={{
          backgroundColor: '#F0EBE3',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar />
        <main>
          <Hero introDone={loaderComplete} />
          <ClientMarquee />
          <HeroSection />
          <About />
          <ServicesWaypoint />
          <AboutSection />
          <WhyChooseUs />
          <CTASection />
        </main>
        <Footer />
      </div>

      <FloatingContact />
    </>
  );
}
