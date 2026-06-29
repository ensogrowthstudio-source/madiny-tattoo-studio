
import React from 'react';
import LogoSvg from './LogoSvg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-bg border-t border-light-gray/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-yellow/20 to-transparent"></div>

      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row md:justify-between gap-12 md:gap-8">

          {/* SECTION 1: BRAND & LOCATION (Order 1 on Mobile) */}
          <div className="flex-1 space-y-10 order-1 md:order-1">
            <div className="text-center md:text-left">
              <LogoSvg className="h-12 w-auto mx-auto md:mx-0 mb-6 opacity-90" />
              <p className="text-light-gray/60 text-lg font-light tracking-wide italic">Artă pe piele. Punct.</p>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-neon-yellow/10 border border-neon-yellow/20 rounded-full mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neon-yellow" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-[10px] font-black uppercase tracking-widest text-neon-yellow">Locație Studio</span>
              </div>
              <p className="text-white text-2xl font-bold leading-tight tracking-tight">
                Șoseaua Pipera 61, <br />
                București 077190
              </p>
            </div>
          </div>

          {/* SECTION 2: MAP DISPLAY (Order 2 on Mobile) */}
          <div className="flex-1 order-2 md:order-3">
            <div className="w-full h-48 md:h-full min-h-[220px] rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative group bg-white/5 box-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2846.4330144336222!2d26.107363099999993!3d44.4857935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b203567ff26e41%3A0x3c22c06af60c1061!2sMadiny%20Tattoo!5e0!3m2!1sro!2sro!4v1769003752146!5m2!1sro!2sro"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter grayscale invert opacity-50 group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 transition-all duration-1000 ease-in-out"
                title="Madiny Tattoo Location"
              ></iframe>
              <div className="absolute inset-0 bg-neon-yellow/5 pointer-events-none group-hover:opacity-0 transition-opacity duration-1000"></div>
              <div className="absolute inset-0 border-[10px] border-dark-bg pointer-events-none opacity-50"></div>
            </div>
          </div>

          {/* SECTION 3: MENU ENTRIES (Order 3 on Mobile, 2x2 Grid) */}
          <div className="flex-1 order-3 md:order-2 flex flex-col md:items-center">
            <div className="w-full md:w-auto">

              {/* MOBILE 2x2 GRID / DESKTOP STACK */}
              <nav className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-3">
                {[
                  { to: '/artist', text: 'Artist' },
                  { to: '/servicii', text: 'Servicii' },
                  { to: '/studio', text: 'Studio' },
                  { to: '/contact', text: 'Contact' },
                ].map((link, idx) => (
                  <a
                    key={idx}
                    href={link.to}
                    className="flex items-center justify-center md:justify-start py-2 text-light-gray hover:text-neon-yellow transition-all duration-300 font-bold uppercase tracking-[0.2em] text-[10px] md:text-sm"
                  >
                    {link.text}
                  </a>
                ))}
              </nav>
            </div>
          </div>

        </div>

        {/* SECTION 4: COPYRIGHT (Order 4 on Mobile) */}
        <div className="mt-20 border-t border-white/5 pt-10 flex flex-col items-center text-center space-y-4">
          <div className="text-light-gray/30 text-[10px] font-black uppercase tracking-[0.5em] mb-2">
            MADE IN BUCHAREST
          </div>
          <p className="text-light-gray/40 text-xs tracking-widest">
            &copy; {new Date().getFullYear()} MADINY TATTOO STUDIO. TOATE DREPTURILE REZERVATE.
          </p>
          <p className="text-[9px] uppercase tracking-[0.2em] font-bold">
            DESIGNED BY <span className="text-neon-yellow/60">ENSO STUDIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
