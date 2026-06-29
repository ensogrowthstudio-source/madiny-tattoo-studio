
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../BookingContext';

// --- SAFE IMAGE COMPONENT ---
const SafeImage: React.FC<{
    src: string;
    fallbackSrc?: string;
    alt: string;
    className?: string;
    onClick?: () => void;
}> = ({ src, fallbackSrc, alt, className, onClick }) => {
    const defaultFallback = "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=800";
    const [imgSrc, setImgSrc] = useState<string>(src);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setImgSrc(src);
        setIsLoading(true);
    }, [src]);

    return (
        <div
            className={`relative overflow-hidden bg-white/5 ${className}`}
            onClick={onClick}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-white/5 backdrop-blur-sm">
                    <div className="w-6 h-6 border-2 border-neon-yellow border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
            <img
                src={imgSrc}
                alt={alt}
                className={`w-full h-full object-cover transition-all duration-700 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                referrerPolicy="no-referrer"
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    if (imgSrc !== fallbackSrc && imgSrc !== defaultFallback) {
                        setImgSrc(fallbackSrc || defaultFallback);
                    }
                }}
            />
        </div>
    );
};

const ArtistPage: React.FC = () => {
    const navigate = useNavigate();
    const { openBooking } = useBooking();
    const [activeArtist, setActiveArtist] = useState<'madalina' | 'alexandra'>('madalina');

    // Lightbox State
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Lock scroll when lightbox is open
    useEffect(() => {
        if (isLightboxOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isLightboxOpen]);

    const artistData = {
        madalina: {
            name: "Mădălina",
            role: "Fine Line Architect",
            quote: "Nu desenez pe piele. Creez amintiri care respiră.",
            image: "https://i.imgur.com/vW47DHk.jpeg",
            bio: "Povestea mea începe cu o obsesie pentru detalii. Într-o lume zgomotoasă, eu caut liniștea din linii. Specializarea mea, fine-line, nu e doar o tehnică, e o filozofie. Necesită o mână fermă și o inimă calmă. În studioul meu, nu ești doar un client, ești o pânză vie cu o poveste unică.",
            tags: ["Fine Line", "Micro-Realism", "Minimalist", "Botanical"],
            gallery: [
                "https://i.imgur.com/QaIWPqZ.jpg",
                "https://i.imgur.com/A5Nqldl.jpg",
                "https://i.imgur.com/5FYP6zh.jpg",
                "https://i.imgur.com/0fkNhSj.jpg"
            ]
        },
        alexandra: {
            name: "Alexandra",
            role: "Color Soul & Piercing Expert",
            quote: "Tatuajele sunt ca niste bijuterii, eu iti ofer bijuterii care rezista o viata.",
            image: "https://i.imgur.com/FiQAfU2.jpeg",
            bio: "Văd lumea în spectre de culoare pe care alții le ignoră. Stilul meu combină delicatețea acuarelei cu precizia geometrică. De asemenea, cred că un piercing bine plasat este bijuteria supremă – una care devine parte din tine. Siguranța și estetica sunt religia mea.",
            tags: ["Watercolor", "Piercing", "Geometric", "Color Realism"],
            gallery: [
                "https://i.imgur.com/KPRqEz1.jpeg",
                "https://i.imgur.com/x8p9eCc.jpeg",
                "https://i.imgur.com/ODtcoQu.jpeg"
            ]
        }
    };

    const current = artistData[activeArtist];

    // Lightbox Navigation
    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setIsLightboxOpen(true);
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
        setTimeout(() => setLightboxIndex(null), 300); // Wait for fade out
    };

    const nextImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((prev) => (prev! + 1) % current.gallery.length);
        }
    }, [lightboxIndex, current.gallery.length]);

    const prevImage = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((prev) => (prev! - 1 + current.gallery.length) % current.gallery.length);
        }
    }, [lightboxIndex, current.gallery.length]);

    // Keyboard support for Lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isLightboxOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, nextImage, prevImage]);

    return (
        <div className="pt-24 min-h-screen bg-dark-bg text-off-white overflow-hidden pb-20">
            <div className={`fixed top-0 right-0 w-[500px] h-[500px] blur-[150px] rounded-full opacity-20 transition-colors duration-1000 -z-10 ${activeArtist === 'madalina' ? 'bg-neon-yellow' : 'bg-purple-500'}`}></div>

            <div className="container mx-auto px-6">
                {/* ARTIST SELECTOR */}
                <div className="flex flex-col items-center mb-12" data-aos="fade-down">
                    <span className="text-xs font-bold tracking-[0.3em] text-light-gray mb-6 uppercase">Select Your Artist</span>
                    <div className="relative group cursor-pointer select-none">
                        <div className="relative flex items-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-2 shadow-2xl w-[300px] md:w-[350px] h-[60px]">
                            <div
                                className="absolute top-2 bottom-2 rounded-full border border-neon-yellow/40 bg-gradient-to-b from-neon-yellow/10 to-transparent shadow-[0_0_20px_rgba(254,234,154,0.15)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                style={{
                                    left: activeArtist === 'madalina' ? '8px' : '50%',
                                    width: 'calc(50% - 8px)',
                                }}
                            ></div>
                            <button onClick={() => setActiveArtist('madalina')} className={`relative z-10 w-1/2 font-black tracking-widest uppercase transition-colors ${activeArtist === 'madalina' ? 'text-neon-yellow' : 'text-light-gray'}`}>Mădălina</button>
                            <button onClick={() => setActiveArtist('alexandra')} className={`relative z-10 w-1/2 font-black tracking-widest uppercase transition-colors ${activeArtist === 'alexandra' ? 'text-neon-yellow' : 'text-light-gray'}`}>Alexandra</button>
                        </div>
                    </div>
                </div>

                <div key={activeArtist} className="animate-fade-in grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* LEFT COLUMN: Artist Profile Image */}
                    <div className="lg:col-span-5 relative group" data-aos="zoom-in">
                        <div className="absolute inset-0 bg-neon-yellow/20 blur-2xl rounded-full transform scale-90 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-[500px] lg:h-[600px]">
                            <SafeImage
                                src={current.image}
                                fallbackSrc="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=800"
                                alt={current.name}
                                className="w-full h-full"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                                <h1 className="text-4xl md:text-5xl font-black uppercase text-white mb-2">{current.name}</h1>
                                <p className="text-neon-yellow tracking-widest text-sm font-bold uppercase">{current.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Bio & Gallery */}
                    <div className="lg:col-span-7 flex flex-col justify-center h-full pt-4">
                        <div className="mb-10 relative">
                            <svg className="absolute -top-6 -left-6 w-12 h-12 text-white/10" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.896 14.353 15.993 15.025 15.291C15.697 14.589 16.635 14.037 17.839 13.635V10.879C16.839 10.979 15.943 10.613 15.151 9.781C14.359 8.949 13.963 7.795 13.963 6.319V2H21.999V6.319C21.999 9.535 20.923 12.019 18.771 13.771C16.619 15.523 15.035 17.933 14.017 21ZM2.003 21L2.003 18C2.003 16.896 2.339 15.993 3.011 15.291C3.683 14.589 4.621 14.037 5.825 13.635V10.879C4.825 10.979 3.929 10.613 3.137 9.781C2.345 8.949 1.949 7.795 1.949 6.319V2H9.985V6.319C9.985 9.535 8.909 12.019 6.757 13.771C4.605 15.523 3.021 17.933 2.003 21Z" /></svg>
                            <h3 className="text-2xl md:text-4xl font-light italic leading-relaxed text-white relative z-10 pl-6 border-l-2 border-neon-yellow">
                                "{current.quote}"
                            </h3>
                        </div>

                        <div className="prose prose-invert max-w-none mb-10">
                            <p className="text-lg text-light-gray leading-loose">
                                {current.bio}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 mb-12">
                            {current.tags.map(tag => (
                                <span key={tag} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-bold tracking-wider hover:border-neon-yellow/50 transition-colors">
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        {/* --- GRID GALLERY SCROLLABLE --- */}
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="h-px flex-grow bg-white/10"></span>
                                <span className="text-xs font-bold text-light-gray uppercase tracking-[0.2em]">Lucrări Recente</span>
                                <span className="h-px flex-grow bg-white/10"></span>
                            </div>

                            {/* Horizontal Scroll Container */}
                            <div className="flex overflow-x-auto gap-3 snap-x snap-mandatory pb-4 custom-scrollbar">
                                {current.gallery.map((img, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => openLightbox(idx)}
                                        // Calculates width to fit exactly 2 on mobile (with gap) and 3 on desktop (with gaps)
                                        className="group flex-shrink-0 snap-center relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-black/40 transition-all hover:border-neon-yellow/50 w-[calc(50%-6px)] md:w-[calc(33.333%-8px)] hover:shadow-[0_0_30px_rgba(254,234,154,0.15)]"
                                    >
                                        <SafeImage
                                            src={img}
                                            alt={`Work ${idx + 1}`}
                                            className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                                            <div className="p-3 bg-neon-yellow text-dark-bg rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <button
                                onClick={() => openBooking()}
                                className="w-full md:w-auto text-center inline-block neon-button px-10 py-4 rounded-lg font-bold text-lg"
                                style={{ '--neon-color': '#FAFAD2' } as React.CSSProperties}
                            >
                                Programează-te la {current.name}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- LIGHTBOX OVERLAY --- */}
            {isLightboxOpen && lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[150] flex items-center justify-center bg-black/95 backdrop-blur-3xl animate-fade-in p-4"
                    onClick={closeLightbox}
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-6 right-6 p-4 text-white/50 hover:text-white bg-black/50 hover:bg-neon-yellow hover:text-dark-bg rounded-full transition-all z-[160]"
                        onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>

                    {/* Prev Button */}
                    <button
                        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-4 bg-black/50 hover:bg-neon-yellow hover:text-dark-bg text-white/70 rounded-full transition-all border border-white/10 z-[160] group"
                        onClick={prevImage}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                    </button>

                    {/* Next Button */}
                    <button
                        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-4 bg-black/50 hover:bg-neon-yellow hover:text-dark-bg text-white/70 rounded-full transition-all border border-white/10 z-[160] group"
                        onClick={nextImage}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                    </button>

                    {/* Image Container - FIXED DIMENSIONS */}
                    <div
                        className="relative w-full max-w-5xl h-[70vh] md:h-[85vh] bg-black/40 rounded-xl border border-white/5 flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={current.gallery[lightboxIndex]}
                            alt="Full screen view"
                            className="w-full h-full object-contain animate-fade-in drop-shadow-2xl"
                        />

                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-light-gray text-xs tracking-[0.2em] font-medium uppercase">
                            {lightboxIndex + 1} / {current.gallery.length}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ArtistPage;
