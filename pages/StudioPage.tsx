
import React from 'react';
import { motion } from 'framer-motion';

const StudioPage: React.FC = () => {
    const [activeStandard, setActiveStandard] = React.useState<'gear' | 'hygiene' | 'flow'>('gear');

    const standardsData = {
        gear: {
            title: 'Premium Gear',
            icon: '💎',
            description: 'Folosim exclusiv cele mai bune mașini de tatuat și pigmenți de top la nivel global, pentru o vindecare perfectă și culori vibrante pe termen lung.'
        },
        hygiene: {
            title: 'Igienă Ultra',
            icon: '🛡️',
            description: 'Sterilizarea este religia noastră. Lucrăm într-un mediu avizat sanitar, utilizând echipamente de unică folosință și protocoale stricte de siguranță.'
        },
        flow: {
            title: 'Creative Flow',
            icon: '🎨',
            description: 'Studio-ul este dotat cu tehnologie modernă pentru design, tablete grafice și ecrane HD pentru a vizualiza proiectul tău înainte de a fi pe piele.'
        }
    };

    return (
        <div className="pt-24 pb-16 min-h-screen bg-dark-bg text-white overflow-hidden">
            {/* 1. HERO SECTION */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://i.imgur.com/LfQRx3a.jpg"
                        alt="Madiny Studio Header"
                        className="w-full h-full object-cover opacity-50 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-transparent to-dark-bg"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center" data-aos="zoom-out">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-4"
                    >
                        THE <span className="text-neon-yellow">STUDIO</span>
                    </motion.h1>
                    <p className="text-xl md:text-2xl text-light-gray font-light tracking-[0.2em] uppercase">
                        UNDE ARTA ÎNTÂLNEȘTE PIELEA
                    </p>
                </div>
            </section>

            {/* 2. THE VIBE (Creative Presentation) */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div data-aos="fade-right">
                            <h2 className="text-4xl md:text-5xl font-black uppercase mb-8 leading-none">
                                MAI MULT DECÂT <br />
                                <span className="text-neon-yellow underline decoration-white/10 underline-offset-8">UN SALON</span>
                            </h2>
                            <div className="space-y-6 text-lg text-light-gray leading-relaxed">
                                <p>
                                    Madiny Tattoo Studio nu este doar un spațiu de lucru; este un sanctuar al creativității în inima Bucureștiului. Am creat acest loc cu o viziune clară: să oferim o experiență premium, departe de aspectul clinic și rece al saloanelor tradiționale.
                                </p>
                                <p>
                                    Aici, vibrația este una de relaxare, inspirație și profesionalism absolut. De la luminile ambientale calde la design-ul industrial-chic, fiecare detaliu este gândit să te facă să te simți parte dintr-un proces artistic exclusivist.
                                </p>
                            </div>
                        </div>
                        <div className="relative" data-aos="fade-left">
                            <div className="absolute -inset-4 bg-neon-yellow/10 blur-2xl rounded-full"></div>
                            <img
                                src="/assets/studio_vibe.png"
                                alt="Studio Vibe"
                                className="rounded-2xl shadow-2xl relative z-10 border border-white/10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CORE VALUES / GEAR (Swappable Widget - Premium Refinement) */}
            <section className="py-20 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/4 w-48 h-48 bg-neon-yellow/5 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-10" data-aos="fade-up">
                        <h2 className="text-2xl md:text-4xl font-black uppercase mb-3 tracking-[0.05em]">STANDARDELE NOASTRE</h2>
                        <div className="w-12 h-0.5 bg-neon-yellow mx-auto mb-3 opacity-50"></div>
                        <p className="text-light-gray/40 uppercase tracking-[0.4em] text-[10px]">Excelență în fiecare detaliu</p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {/* Tab Switcher - More Compact */}
                        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
                            {[
                                { id: 'gear', label: 'Gear', icon: '💎' },
                                { id: 'hygiene', label: 'Igienă', icon: '🛡️' },
                                { id: 'flow', label: 'Flow', icon: '🎨' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveStandard(tab.id as any)}
                                    className={`px-5 py-2.5 rounded-full font-black uppercase tracking-[0.2em] text-[9px] md:text-[10px] transition-all duration-300 flex items-center gap-2 border ${activeStandard === tab.id
                                        ? 'bg-neon-yellow text-dark-bg border-neon-yellow shadow-[0_5px_15px_rgba(254,234,154,0.2)]'
                                        : 'bg-white/5 text-light-gray/60 border-white/5 hover:border-white/10 hover:text-white'
                                        }`}
                                >
                                    <span className="text-base">{tab.icon}</span>
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Content Area - Premium Minimalist */}
                        <div className="relative min-h-[200px] flex items-center justify-center">
                            <motion.div
                                key={activeStandard}
                                initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="w-full bg-white/[0.03] backdrop-blur-md border border-white/5 p-8 md:px-12 md:py-10 rounded-[1.5rem] shadow-xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-yellow/5 blur-3xl rounded-full -mr-16 -mt-16"></div>

                                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
                                    <div className="md:col-span-3 text-center md:text-left">
                                        <div className="text-3xl mb-4 opacity-80">{standardsData[activeStandard].icon}</div>
                                        <h3 className="text-xl md:text-2xl font-black uppercase mb-4 text-white tracking-tight">
                                            {standardsData[activeStandard].title}
                                        </h3>
                                        <p className="text-sm md:text-base text-light-gray/70 leading-relaxed font-light max-w-lg mx-auto md:mx-0">
                                            {standardsData[activeStandard].description}
                                        </p>
                                    </div>
                                    <div className="md:col-span-2 hidden md:flex justify-end">
                                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-neon-yellow/10 to-transparent border border-white/5 flex items-center justify-center p-6 group rotate-3 hover:rotate-0 transition-transform duration-500">
                                            <div className="w-full h-full rounded-lg border border-dashed border-white/10 flex items-center justify-center overflow-hidden relative">
                                                <span className="text-5xl filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-125">
                                                    {standardsData[activeStandard].icon}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. GEAR PHOTO SPLIT */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                        <div className="md:w-1/2" data-aos="fade-left">
                            <h2 className="text-4xl md:text-5xl font-black uppercase mb-8 tracking-tighter">
                                TEHNOLOGIE <br />
                                <span className="text-neon-yellow underline decoration-white/5 underline-offset-8">DE ULTIMĂ ORĂ</span>
                            </h2>
                            <p className="text-xl text-light-gray italic border-l-4 border-neon-yellow pl-8 py-4 bg-white/5 rounded-r-2xl">
                                "Arta are nevoie de cele mai bune unelte pentru a prinde viață. Nu facem compromisuri când vine vorba de calitatea echipamentului nostru."
                            </p>
                        </div>
                        <div className="md:w-1/2" data-aos="zoom-in">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-neon-yellow/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
                                <img
                                    src="/assets/studio_gear.png"
                                    alt="Studio Gear"
                                    className="rounded-3xl shadow-2xl border border-white/10 relative z-10 transition-transform duration-700 group-hover:scale-[1.02]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default StudioPage;
