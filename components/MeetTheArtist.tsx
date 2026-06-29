
import React, { useState } from 'react';

const MeetTheArtist: React.FC = () => {
    const [activeArtist, setActiveArtist] = useState<'madalina' | 'alexandra'>('madalina');

    const artistData = {
        madalina: {
            name: "Mădălina",
            title: "Buna! Sunt Mădălina. Your ink master.",
            image: "https://i.imgur.com/vW47DHk.jpeg",
            description1: "Bine ai venit în spațiul meu creativ – un loc cozy, prietenos si mai ales safe.",
            description2: "Am înlocuit zgomotul de fond al unui salon clasic cu un vibe creativ și cald, cozy ca o cafea între prieteni. Promisiunea mea e simplă: îți ofer tot timpul necesar pentru ca rezultatul final să fie exact așa cum l-ai visat. Fără grabă, cu multă răbdare, aici pentru voi, oferind rezultate care te fac să spui 'Wow'.",
            cta: "Vezi ce magie fac",
            link: "https://www.instagram.com/madinytattoo/"
        },
        alexandra: {
            name: "Alexandra",
            title: "Salut. Sunt Alexandra. Your creative soul.",
            image: "https://i.imgur.com/FiQAfU2.jpeg",
            description1: "Pasiunea mea este să transform ideile în artă purtabilă. Cred în tatuaje care spun o poveste și care rezistă testului timpului.",
            description2: "Stilul meu este despre finețe și expresivitate. Te aștept să creăm împreună ceva unic, într-o atmosferă relaxată unde tu ești pe primul loc. Fiecare linie contează, iar zâmbetul tău de la final este cea mai mare satisfacție a mea.",
            cta: "Vezi portofoliul meu",
            link: "https://www.instagram.com/bam.tattoo7/"
        }
    };

    const currentArtist = artistData[activeArtist];
    const isExternal = currentArtist.link.startsWith('http');

    return (
        <section id="artist" className="py-12 md:py-20 bg-dark-bg relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute -right-40 top-0 w-96 h-96 bg-neon-yellow/5 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

            <div className="container mx-auto px-6 z-10 relative">

                {/* PREMIUM TOGGLE WIDGET */}
                <div className="flex justify-center items-center mb-16 md:mb-20" data-aos="fade-down">
                    <div className="relative group cursor-pointer select-none">
                        {/* Container: Glassmorphism base */}
                        <div className="relative flex items-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-2 shadow-2xl w-[320px] md:w-[400px] h-[60px] md:h-[70px]">

                            {/* The Sliding "Golden" Window */}
                            <div
                                className={`absolute top-2 bottom-2 rounded-full border border-neon-yellow/40 bg-gradient-to-b from-neon-yellow/10 to-transparent shadow-[0_0_20px_rgba(254,234,154,0.15)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]`}
                                style={{
                                    left: activeArtist === 'madalina' ? '8px' : '50%',
                                    width: 'calc(50% - 8px)',
                                    transform: activeArtist === 'alexandra' ? 'translateX(0)' : 'translateX(0)'
                                }}
                            >
                                {/* Inner highlight for 3D glass effect */}
                                <div className="absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-neon-yellow/50 to-transparent opacity-50"></div>
                                <div className="absolute inset-x-4 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-neon-yellow/20 to-transparent opacity-30"></div>
                            </div>

                            {/* BUTTON: MĂDĂLINA */}
                            <button
                                onClick={() => setActiveArtist('madalina')}
                                className={`relative z-10 w-1/2 h-full flex items-center justify-center text-sm md:text-lg font-black tracking-[0.15em] uppercase transition-all duration-500 ${activeArtist === 'madalina'
                                        ? 'text-neon-yellow drop-shadow-[0_0_8px_rgba(254,234,154,0.8)]'
                                        : 'text-white/30 hover:text-white/60'
                                    }`}
                            >
                                Mădălina
                            </button>

                            {/* BUTTON: ALEXANDRA */}
                            <button
                                onClick={() => setActiveArtist('alexandra')}
                                className={`relative z-10 w-1/2 h-full flex items-center justify-center text-sm md:text-lg font-black tracking-[0.15em] uppercase transition-all duration-500 ${activeArtist === 'alexandra'
                                        ? 'text-neon-yellow drop-shadow-[0_0_8px_rgba(254,234,154,0.8)]'
                                        : 'text-white/30 hover:text-white/60'
                                    }`}
                            >
                                Alexandra
                            </button>
                        </div>

                        {/* Decorative underline/glow beneath the toggle to ground it */}
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-neon-yellow/10 to-transparent blur-sm"></div>
                    </div>
                </div>

                {/* Dynamic Content */}
                <div key={activeArtist} className="animate-fade-in">
                    <div className="text-center mb-12" >
                        <h2 className="text-4xl md:text-5xl font-black text-off-white leading-tight">
                            {currentArtist.title}
                        </h2>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                        <div className="w-full md:w-1/2">
                            <div className="p-2 rounded-2xl relative" style={{ '--neon-color': '#FAFAD2' } as React.CSSProperties}>
                                <div className="neon-box rounded-2xl overflow-hidden relative group">
                                    <img
                                        src={currentArtist.image}
                                        alt={`${currentArtist.name} - Artist`}
                                        className="rounded-2xl w-full h-auto object-cover aspect-[4/5] transition-transform duration-700 group-hover:scale-105"
                                    />
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent opacity-60"></div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <p className="text-lg text-light-gray leading-relaxed">
                                {currentArtist.description1}
                            </p>
                            <p className="mt-4 text-lg text-light-gray leading-relaxed">
                                {currentArtist.description2}
                            </p>
                            <a
                                href={currentArtist.link}
                                target={isExternal ? "_blank" : "_self"}
                                rel={isExternal ? "noopener noreferrer" : ""}
                                className="mt-8 inline-block text-neon-yellow font-bold text-lg group"
                            >
                                {currentArtist.cta}
                                <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-neon-yellow"></span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MeetTheArtist;
