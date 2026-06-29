
import React from 'react';
import LogoSvg from './LogoSvg';

const StudioVibe: React.FC = () => {
  return (
    <section id="vibe" className="pt-6 pb-16 md:py-32 bg-dark-bg relative overflow-hidden flex flex-col justify-start md:justify-center items-center md:min-h-[60vh]">
       
       {/* VIDEO BACKGROUND */}
       <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <video 
                src="https://www.madinytattoo.ro/intro.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover grayscale opacity-30" /* Reduced opacity */
            />
            {/* Gradient Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-dark-bg/95"></div>
       </div>

       {/* Giant Watermark Logo Overlay */}
       <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
            <LogoSvg className="w-[120%] h-auto md:w-[80%]" />
       </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
            
            <div data-aos="fade-up" className="max-w-3xl mx-auto">
                <span className="block text-xs md:text-sm font-bold tracking-[0.4em] text-neon-yellow mb-6 uppercase">
                    The Atmosphere
                </span>
                <h2 
                    style={{
                        '--neon-color': '#F0D688',
                        /* Reduced text shadow significantly to avoid blurry edges */
                        textShadow: '0 0 10px rgba(240,214,136,0.3)'
                    } as React.CSSProperties} 
                    className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter inline-block relative mb-10 leading-tight"
                >
                  Welcome to <br/> My Studio
                </h2>
                
                <div className="w-24 h-1 bg-neon-yellow mx-auto mb-10 rounded-full shadow-[0_0_10px_rgba(240,214,136,0.3)]" data-aos="zoom-in"></div>
                
                <p data-aos="fade-up" data-aos-delay="100" className="text-lg md:text-xl text-light-gray font-light leading-relaxed max-w-2xl mx-auto backdrop-blur-sm bg-black/20 p-4 rounded-xl border border-white/5">
                    Am creat un spațiu unde te poți simți liber. Fără presiune, fără judecăți. Doar tu, artistul și o idee genială care prinde viață. Un loc unde arta întâlnește confortul și unde fiecare detaliu contează.
                </p>
            </div>

      </div>
    </section>
  );
};

export default StudioVibe;