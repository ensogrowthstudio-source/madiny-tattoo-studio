import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
    {
        author: 'Andrei V.',
        text: '"O experiență absolut incredibilă. Atenția la detalii și masteratul artiștilor te lasă fără cuvinte. Locul 1 de departe!"',
        rating: 5,
    },
    {
        author: 'Maria C.',
        text: '"Nu e doar un tatuaj, e artă la cel mai înalt nivel. Igiena este impecabilă, vibe-ul este super chill."',
        rating: 5,
    },
    {
        author: 'Alexandru D.',
        text: '"Echipament de ultimă generație și o echipă care știe exact ce face. Rezultatul a depășit orice așteptare."',
        rating: 5,
    },
    {
        author: 'Elena S.',
        text: '"Cel mai bun studio din București. Mi-au transformat ideea într-o capodoperă. Extrem de profesioniști."',
        rating: 5,
    },
    {
        author: 'Mihai T.',
        text: '"Pasiune pură și talent extraordinar. O să revin cu siguranță pentru următorul proiect!"',
        rating: 5,
    }
];

const GoogleStars = () => (
    <div className="flex gap-1 md:gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => (
            <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-neon-yellow fill-neon-yellow drop-shadow-[0_0_8px_rgba(254,234,154,0.5)]" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

const TestimonialsWidget: React.FC = () => {
    return (
        <section className="py-16 md:py-20 bg-dark-bg relative overflow-hidden border-t border-white/5">
            {/* Immersive Background Effects */}
            <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-neon-yellow/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-white/5 blur-[100px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

            {/* Subtle Background Typography */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none overflow-hidden opacity-5">
                <span className="text-[5rem] md:text-[10rem] font-black uppercase tracking-tighter leading-none text-transparent stroke-white" style={{ WebkitTextStroke: '1px white' }}>
                    MIND BLOWING
                </span>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">

                    {/* Left Side: Bold Rating Presentation */}
                    <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left" data-aos="fade-right">
                        <h2 className="text-3xl md:text-4xl font-black uppercase leading-tight mb-4">
                            MAESTRII <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow to-white">ÎN ARTĂ</span>
                        </h2>
                        <p className="text-sm md:text-base text-light-gray/60 italic font-light border-l-2 border-neon-yellow pl-4 py-1 mb-8 self-center lg:self-start text-left max-w-[280px] md:max-w-sm">
                            "Rezultatele vorbesc de la sine. Nu luăm comenzi, creăm identități."
                        </p>

                        <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-neon-yellow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>
                            <div className="flex flex-row items-center gap-4 p-3 relative z-10 w-full">
                                <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10 shrink-0" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                                <div className="flex items-center gap-2.5">
                                    <span className="text-2xl md:text-3xl font-black text-white tracking-tighter leading-none mt-1">5.0</span>
                                    <GoogleStars />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Dynamic Staggered Marquee */}
                    <div className="lg:col-span-8 relative h-[350px] md:h-[400px] overflow-hidden rounded-3xl mask-image-vertical">
                        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-dark-bg to-transparent z-20 pointer-events-none"></div>
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark-bg to-transparent z-20 pointer-events-none"></div>

                        <motion.div
                            className="flex flex-col gap-4"
                            animate={{ y: [0, -800] }}
                            transition={{
                                y: { duration: 40, repeat: Infinity, ease: 'linear' },
                            }}
                        >
                            {[...reviews, ...reviews, ...reviews].map((review, i) => (
                                <div
                                    key={i}
                                    className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-5 md:p-6 rounded-2xl hover:bg-white/[0.05] hover:-translate-y-1 hover:border-neon-yellow/20 transition-all duration-300 transform-gpu group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-neon-yellow/10 rounded-full blur-2xl -mr-12 -mt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div>
                                            <span className="text-lg font-black uppercase tracking-widest text-white mb-1 block">{review.author}</span>
                                            <div className="w-8 h-[2px] bg-neon-yellow/30 group-hover:bg-neon-yellow transition-colors duration-300"></div>
                                        </div>
                                        <span className="text-4xl text-neon-yellow/20 font-serif leading-none h-6 mt-[-5px]">"</span>
                                    </div>
                                    <p className="text-sm md:text-base text-light-gray/80 font-light leading-relaxed relative z-10">
                                        {review.text}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                </div>
            </div>
            <style>{`
        .mask-image-vertical {
            mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
        </section>
    );
};

export default TestimonialsWidget;
