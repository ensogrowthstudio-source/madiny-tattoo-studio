
import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import Header from './components/Header';
import Hero from './components/Hero';
import StudioVibe from './components/StudioVibe';
import MeetTheArtist from './components/MeetTheArtist';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Booking from './components/Booking';
import Offer from './components/Offer';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import TestimonialsWidget from './components/TestimonialsWidget';

// New Pages
import ArtistPage from './pages/ArtistPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import StudioPage from './pages/StudioPage';

// Context
import { BookingProvider } from './BookingContext';

const Home: React.FC = () => (
  <>
    <Hero />
    <StudioVibe />
    <MeetTheArtist />
    {/* REFINED PREMIUM USPs SECTION */}
    <div className="py-16 md:py-20 bg-dark-bg relative overflow-hidden flex items-center justify-center border-y border-white/5" data-aos="fade-up">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,234,154,0.03)_0%,rgba(0,0,0,1)_100%)] z-0 pointer-events-none"></div>

      {/* Sleeker Background Ticker */}
      <div className="absolute top-1/2 -translate-y-1/2 w-[200%] md:w-[150%] flex whitespace-nowrap opacity-[0.02] pointer-events-none select-none z-10 overflow-hidden mix-blend-screen scale-110">
        <div className="animate-[marquee_60s_linear_infinite] flex space-x-12 text-[5rem] md:text-[8rem] font-black uppercase tracking-widest text-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)', color: 'transparent' }}>
          <span>TRUST</span><span>SAFETY</span><span>HYGIENE</span><span>TRUST</span><span>SAFETY</span><span>HYGIENE</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="flex sm:grid flex-nowrap sm:grid-cols-3 gap-6 md:gap-12 max-w-6xl mx-auto overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-hide pb-6 sm:pb-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

          {/* USP 1 */}
          <div className="relative group flex flex-col items-start border-l-2 border-white/5 hover:border-neon-yellow pl-5 md:pl-6 py-4 transition-all duration-500 hover:bg-gradient-to-r from-neon-yellow/5 to-transparent shrink-0 snap-center w-[85vw] sm:w-auto">
            <span className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-neon-yellow to-dark-bg/50 tracking-tighter leading-none mb-3">01</span>
            <h3 className="text-base md:text-lg font-black uppercase text-white mb-2 tracking-widest leading-tight">
              ECHIPAMENT <br className="hidden md:block" />
              <span className="text-neon-yellow">100% STERIL</span>
            </h3>
            <p className="text-light-gray/60 font-light text-xs md:text-sm max-w-[250px] tracking-wide leading-relaxed">
              Fără compromisuri. Utilizăm doar ustensile sigilate și cartușe de unică folosință.
            </p>
          </div>

          {/* USP 2 */}
          <div className="relative group flex flex-col items-start border-l-2 border-white/5 hover:border-neon-yellow pl-5 md:pl-6 py-4 transition-all duration-500 hover:bg-gradient-to-r from-neon-yellow/5 to-transparent shrink-0 snap-center w-[85vw] sm:w-auto">
            <span className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-neon-yellow to-dark-bg/50 tracking-tighter leading-none mb-3">02</span>
            <h3 className="text-base md:text-lg font-black uppercase text-white mb-2 tracking-widest leading-tight">
              STANDARDE <br className="hidden md:block" />
              <span className="text-neon-yellow">STRICTE</span>
            </h3>
            <p className="text-light-gray/60 font-light text-xs md:text-sm max-w-[250px] tracking-wide leading-relaxed">
              Mediu clinic ultra-igienic direct în inima unui studio creativ modern.
            </p>
          </div>

          {/* USP 3 */}
          <div className="relative group flex flex-col items-start border-l-2 border-white/5 hover:border-neon-yellow pl-5 md:pl-6 py-4 transition-all duration-500 hover:bg-gradient-to-r from-neon-yellow/5 to-transparent shrink-0 snap-center w-[85vw] sm:w-auto pr-8 sm:pr-0">
            <span className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-neon-yellow to-dark-bg/50 tracking-tighter leading-none mb-3">03</span>
            <h3 className="text-base md:text-lg font-black uppercase text-white mb-2 tracking-widest leading-tight">
              MEDIU <br className="hidden md:block" />
              <span className="text-neon-yellow">AVIZAT</span>
            </h3>
            <p className="text-light-gray/60 font-light text-xs md:text-sm max-w-[250px] tracking-wide leading-relaxed">
              Certificat și aprobat sanitar. Arta de pe piele în deplină siguranță.
            </p>
          </div>

        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
    <TestimonialsWidget />
    <Services />
    <Offer />
    <Portfolio />
  </>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 30,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <BookingProvider>
      <div className="relative min-h-screen flex flex-col justify-between">
        {/* GLOBAL FIXED BACKGROUND FOR PERFORMANCE */}
        <div className="fixed inset-0 z-[-1] bg-dark-bg pointer-events-none">
          <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-bg/50 to-dark-bg"></div>
        </div>

        <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

        <main className="flex-grow w-full overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artist" element={<ArtistPage />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="/servicii" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
        {!isMenuOpen && <MobileStickyBar />}

        {/* Global Booking Modal */}
        <Booking />
      </div>
    </BookingProvider>
  );
};

export default App;
