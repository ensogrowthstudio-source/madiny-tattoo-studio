
import React, { useEffect } from 'react';

const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-dark-bg min-h-screen pt-24 pb-0">
      {/* 1. HERO / TITLE SECTION */}
      <div className="container mx-auto px-6 mb-16 md:mb-24 text-center relative z-10">
        <h1 className="text-4xl md:text-7xl font-black text-white uppercase mb-6 tracking-tight animate-fade-in">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow to-[#B38728]">Studio</span>
        </h1>
        <p className="text-light-gray text-lg max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Ai o idee nebună sau doar o întrebare? Suntem aici să ascultăm. 
            Ne găsești fizic la studio sau online pentru o discuție rapidă.
        </p>
      </div>

      {/* 2. CONTACT CARDS GRID */}
      <div className="container mx-auto px-6 mb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: WhatsApp (Formerly Card 2) */}
            <div className="bg-white/[0.03] border border-white/5 p-8 rounded-3xl text-center hover:bg-white/[0.05] hover:border-neon-yellow/30 transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-neon-yellow group-hover:scale-110 transition-all shadow-lg">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white group-hover:text-neon-yellow transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide">WhatsApp</h3>
                <p className="text-light-gray mb-6 text-sm leading-relaxed">
                    Pentru întrebări rapide,<br/>
                    programări sau sfaturi.<br/>
                    <span className="text-xs opacity-50">Luni - Sâmbătă: 11:00 - 20:00</span>
                </p>
                <a href="https://wa.me/40700000000" className="inline-block px-6 py-2 rounded-full border border-white/20 text-neon-yellow text-xs font-bold uppercase tracking-widest hover:bg-neon-yellow hover:text-dark-bg transition-colors">
                    Scrie-ne Acum
                </a>
            </div>

            {/* Card 2: Social (Formerly Card 3) */}
            <div className="bg-white/[0.03] border border-white/5 p-8 rounded-3xl text-center hover:bg-white/[0.05] hover:border-neon-yellow/30 transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-neon-yellow group-hover:scale-110 transition-all shadow-lg">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white group-hover:text-neon-yellow transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide">Social</h3>
                <p className="text-light-gray mb-6 text-sm leading-relaxed">
                    Vezi ultimele lucrări,<br/>
                    story-uri și vibe-ul din studio.<br/>
                    <span className="text-xs opacity-50">Follow for inspiration</span>
                </p>
                <div className="flex justify-center gap-3">
                    <a href="https://instagram.com/madinytattoo" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/20 text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-colors">
                        IG
                    </a>
                    <a href="https://tiktok.com/@madinytattoo" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/20 text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-colors">
                        TikTok
                    </a>
                </div>
            </div>

            {/* Card 3: Location (Formerly Card 1) */}
            <div className="bg-white/[0.03] border border-white/5 p-8 rounded-3xl text-center hover:bg-white/[0.05] hover:border-neon-yellow/30 transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-neon-yellow group-hover:scale-110 transition-all shadow-lg">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white group-hover:text-neon-yellow transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide">Studio</h3>
                <p className="text-light-gray mb-6 text-sm leading-relaxed">
                    Șoseaua Pipera 61,<br/>
                    București 077190<br/>
                    <span className="text-xs opacity-50">(Zona de Nord)</span>
                </p>
                <a href="https://maps.google.com/?q=Madiny+Tattoo" target="_blank" rel="noreferrer" className="inline-block px-6 py-2 rounded-full border border-white/20 text-neon-yellow text-xs font-bold uppercase tracking-widest hover:bg-neon-yellow hover:text-dark-bg transition-colors">
                    Deschide Harta
                </a>
            </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
