
import React from 'react';
import LogoSvg from './LogoSvg';

const Hero: React.FC = () => {
  return (
    <section id="acasă" className="min-h-screen flex flex-col items-center justify-center relative bg-grid-pattern overflow-hidden w-full pt-16">
       {/* Background glow - Reduced opacity from default (0.8 assumed) to opacity-40 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 md:w-[1000px] md:h-[1000px] bg-black/80 rounded-full blur-3xl z-0 pointer-events-none opacity-60"></div>
      
      {/* Container */}
      <div className="container mx-auto px-4 z-10 flex flex-col items-center w-full">
        
        {/* 1. LOGO */}
        <div className="w-full max-w-[300px] md:max-w-[700px] relative mb-6 md:mb-10">
             {/* Reduced ambient glow opacity behind logo */}
             <div className="absolute inset-0 bg-neon-yellow/5 blur-[50px] rounded-full transform scale-75"></div>
            <LogoSvg className="w-full h-auto animate-turn-on relative z-10 drop-shadow-xl" />
        </div>

        {/* 2. STYLIZED VIDEO BOX */}
        <div className="relative group w-full max-w-[90vw] md:max-w-[800px] animate-fade-in perspective-1000 mb-8 md:mb-10" style={{animationDelay: '0.3s'}}>
            {/* Reduced hover glow opacity */}
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-neon-yellow/10 to-transparent blur-xl opacity-0 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative p-1 md:p-1.5 bg-gradient-to-b from-white/5 to-transparent rounded-lg backdrop-blur-sm border border-white/5 shadow-2xl">
                <div className="relative rounded bg-black aspect-video overflow-hidden border border-white/5">
                     {/* Reduced Corner Accents Intensity */}
                     <div className="absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 border-t-[2px] border-l-[2px] border-neon-yellow z-20 opacity-70 shadow-[0_0_5px_var(--neon-color)]"></div>
                     <div className="absolute top-0 right-0 w-8 h-8 md:w-12 md:h-12 border-t-[2px] border-r-[2px] border-neon-yellow z-20 opacity-70 shadow-[0_0_5px_var(--neon-color)]"></div>
                     <div className="absolute bottom-0 left-0 w-8 h-8 md:w-12 md:h-12 border-b-[2px] border-l-[2px] border-neon-yellow z-20 opacity-70 shadow-[0_0_5px_var(--neon-color)]"></div>
                     <div className="absolute bottom-0 right-0 w-8 h-8 md:w-12 md:h-12 border-b-[2px] border-r-[2px] border-neon-yellow z-20 opacity-70 shadow-[0_0_5px_var(--neon-color)]"></div>

                     <video 
                        src="https://i.imgur.com/J75GodS.mp4" 
                        autoPlay 
                        loop 
                        muted 
                        playsInline 
                        className="w-full h-full object-cover opacity-70" /* Slightly reduced opacity for less glare */
                     />
                     <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10 mix-blend-overlay"></div>
                </div>
            </div>
        </div>

        {/* 3. TAGLINE */}
        <div className="opacity-0 mb-12 md:mb-16" style={{animation: 'fade-in 1s ease 0.8s forwards'}}>
            <p className="text-[10px] md:text-base text-light-gray/80 font-light tracking-[0.5em] uppercase text-center text-shadow-none">
              Your Story. Our Ink.
            </p>
        </div>

        {/* 4. PULSATING ARROW */}
        <div className="animate-pulsate">
          <a href="#vibe" aria-label="Explore Studio Atmosphere" className="group">
              <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-12 h-12 text-neon-yellow drop-shadow-[0_0_10px_rgba(240,214,136,0.5)]"
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
              >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;