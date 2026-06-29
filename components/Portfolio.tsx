
import React, { useState, useEffect } from 'react';

// ----------------------------------------------------------------------
// CONFIGURATION
// ----------------------------------------------------------------------

// 1. INSTAGRAM FEED SETUP
// The link you provided (instagram.com/madinytattoo) is for BROWSERS to visit the page.
// To fetch live photos programmatically, Instagram REQUIRES a private "User Access Token".
// If you get a token from developers.facebook.com, paste it here:
const INSTAGRAM_TOKEN = '';

// 2. PROFILE LINKS
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/madinytattoo/';
const TIKTOK_USERNAME = 'madinytattoo';

type Platform = 'instagram' | 'tiktok';

interface FeedItem {
    id: string | number;
    image: string; // media_url
    permalink?: string;
    likes?: string; // only available on some endpoints
    caption?: string;
    type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
}

// ----------------------------------------------------------------------
// MOCK DATA (Fallback - Used when no Token is provided)
// ----------------------------------------------------------------------
// We use these high-quality placeholders because Instagram does not allow
// embedding a profile feed via URL (like TikTok does).
const fallbackInstagramData: FeedItem[] = [
    { id: 1, image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=600', likes: '1.2k', type: 'IMAGE', caption: 'Fine line floral work' },
    { id: 2, image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=600', likes: '856', type: 'IMAGE', caption: 'Custom design process' },
    { id: 3, image: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&q=80&w=600', likes: '2.4k', type: 'IMAGE', caption: 'Minimalist geometry' },
    { id: 4, image: 'https://images.unsplash.com/photo-1590246294703-34858d7e974f?auto=format&fit=crop&q=80&w=600', likes: '1.5k', type: 'IMAGE', caption: 'Botanical sleeve concept' },
    { id: 5, image: 'https://images.unsplash.com/photo-1614947936136-21a4f8de22e3?auto=format&fit=crop&q=80&w=600', likes: '930', type: 'IMAGE', caption: 'Blackwork shading' },
];

// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

const PortfolioCard: React.FC<{ item: FeedItem; index: number; onClick: () => void }> = ({ item, index, onClick }) => {
    return (
        <div
            onClick={onClick}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className={`flex-shrink-0 relative group cursor-pointer snap-center overflow-hidden rounded-xl border border-white/5 transition-all duration-500 hover:border-neon-yellow/50 hover:shadow-[0_0_30px_rgba(254,234,154,0.15)] w-64 md:w-80 aspect-[4/5]`}
        >
            {/* Image */}
            <img
                src={item.image}
                alt={item.caption || "Instagram Post"}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

            {/* Hover Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 drop-shadow-lg" fill="white" viewBox="0 0 24 24" stroke="none">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </div>

                <div className="flex justify-between items-end">
                    <div className="w-full">
                        <p className="font-bold text-sm tracking-wide truncate">{item.caption}</p>
                        <p className="text-xs opacity-75">Apasă pentru zoom</p>
                    </div>
                </div>
            </div>

            <div className="absolute top-3 right-3 p-1.5 bg-black/50 backdrop-blur-md rounded-full text-white/90">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0 3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162z" /></svg>
            </div>
        </div>
    );
};

// ----------------------------------------------------------------------
// MAIN COMPONENT
// ----------------------------------------------------------------------

const Portfolio: React.FC = () => {
    const [activePlatform, setActivePlatform] = useState<Platform>('tiktok'); // TikTok is now default
    const [instagramPosts, setInstagramPosts] = useState<FeedItem[]>(fallbackInstagramData);
    const [loadingInsta, setLoadingInsta] = useState(false);

    // Lightbox State
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Lightbox Navigation
    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setIsLightboxOpen(true);
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
        setTimeout(() => setLightboxIndex(null), 300);
    };

    const nextImage = React.useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null && instagramPosts.length > 0) {
            setLightboxIndex((prev) => (prev! + 1) % instagramPosts.length);
        }
    }, [lightboxIndex, instagramPosts.length]);

    const prevImage = React.useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (lightboxIndex !== null && instagramPosts.length > 0) {
            setLightboxIndex((prev) => (prev! - 1 + instagramPosts.length) % instagramPosts.length);
        }
    }, [lightboxIndex, instagramPosts.length]);

    // Lock scroll
    useEffect(() => {
        if (isLightboxOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isLightboxOpen]);

    // Keyboard support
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

    // Load TikTok Script dynamically
    useEffect(() => {
        if (activePlatform === 'tiktok') {
            const scriptId = 'tiktok-embed-script';

            const existingScript = document.getElementById(scriptId);
            if (existingScript) existingScript.remove();

            const script = document.createElement('script');
            script.id = scriptId;
            script.src = "https://www.tiktok.com/embed.js";
            script.async = true;
            document.body.appendChild(script);

            return () => {
                const s = document.getElementById(scriptId);
                if (s) s.remove();
            };
        }
    }, [activePlatform]);

    // Fetch Instagram Data
    useEffect(() => {
        if (activePlatform === 'instagram') {
            if (!INSTAGRAM_TOKEN) {
                setInstagramPosts(fallbackInstagramData);
                return;
            }

            const fetchInstagram = async () => {
                setLoadingInsta(true);
                try {
                    const response = await fetch(`https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url&access_token=${INSTAGRAM_TOKEN}&limit=10`);
                    const data = await response.json();
                    if (data && data.data) {
                        const formatted: FeedItem[] = data.data.map((item: any) => ({
                            id: item.id,
                            image: item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url,
                            permalink: item.permalink,
                            type: item.media_type,
                            caption: item.caption ? item.caption.slice(0, 50) + '...' : ''
                        }));
                        setInstagramPosts(formatted);
                    }
                } catch (error) {
                    console.error("Error fetching Instagram feed:", error);
                    setInstagramPosts(fallbackInstagramData);
                } finally {
                    setLoadingInsta(false);
                }
            };
            fetchInstagram();
        }
    }, [activePlatform]);

    return (
        <section id="portofoliu" className="py-12 md:py-20 bg-dark-bg overflow-hidden relative min-h-[800px]">
            {/* Background Ambient based on platform */}
            <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-colors duration-1000 ${activePlatform === 'instagram' ? 'bg-pink-600' : 'bg-cyan-600'}`}></div>
            <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-colors duration-1000 ${activePlatform === 'instagram' ? 'bg-purple-600' : 'bg-red-600'}`}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-12">
                    <h2 data-aos="fade-up" className="text-4xl md:text-5xl font-black text-off-white">Artă pe Piele. Punct.</h2>
                    <p data-aos="fade-up" data-aos-delay="100" className="mt-4 text-lg text-light-gray">
                        Urmărește-ne procesul creativ și rezultatele finale.
                    </p>
                </div>

                {/* Creative Platform Toggle */}
                <div className="flex justify-center items-center gap-6 md:gap-16 mb-12 select-none" data-aos="zoom-in">
                    <button
                        onClick={() => setActivePlatform('tiktok')}
                        className={`relative group transition-all duration-500`}
                    >
                        <span className={`text-3xl md:text-6xl font-black uppercase tracking-tighter transition-all duration-500 ${activePlatform === 'tiktok' ? 'text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-white to-red-500 drop-shadow-[0_0_25px_rgba(34,211,238,0.6)] scale-110' : 'text-white/10 hover:text-white/30'}`}>
                            TikTok
                        </span>
                        {activePlatform === 'tiktok' && <div className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-red-500 rounded-full blur-sm"></div>}
                    </button>

                    {/* Divider */}
                    <div className="h-16 w-px bg-white/10 rotate-12 mx-2"></div>

                    <button
                        onClick={() => setActivePlatform('instagram')}
                        className={`relative group transition-all duration-500`}
                    >
                        <span className={`text-3xl md:text-6xl font-black uppercase tracking-tighter transition-all duration-500 ${activePlatform === 'instagram' ? 'text-transparent bg-clip-text bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 drop-shadow-[0_0_25px_rgba(236,72,153,0.6)] scale-110' : 'text-white/10 hover:text-white/30'}`}>
                            Instagram
                        </span>
                        {activePlatform === 'instagram' && <div className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full blur-sm"></div>}
                    </button>
                </div>

                {/* ----------------------------------------------------------------------- */}
                {/* FEED CONTENT CONTAINER */}
                {/* ----------------------------------------------------------------------- */}
                <div className="min-h-[400px] transition-all duration-500 ease-in-out">

                    {/* TIKTOK VIEW (Embed) */}
                    {activePlatform === 'tiktok' && (
                        <div className="animate-fade-in flex justify-center pb-12 relative">
                            {/* Glow effect behind the widget */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[110%] bg-gradient-to-br from-cyan-500/10 via-transparent to-red-500/10 blur-3xl -z-10 pointer-events-none"></div>

                            <div className="relative rounded-xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.05)] bg-white">
                                <blockquote
                                    className="tiktok-embed"
                                    cite={`https://www.tiktok.com/@${TIKTOK_USERNAME}`}
                                    data-unique-id={TIKTOK_USERNAME}
                                    data-embed-type="creator"
                                    style={{ maxWidth: '780px', minWidth: '288px', marginBottom: 0 }}
                                >
                                    <section>
                                        <a target="_blank" href={`https://www.tiktok.com/@${TIKTOK_USERNAME}?refer=creator_embed`}>@{TIKTOK_USERNAME}</a>
                                    </section>
                                </blockquote>

                                {/* FADE OVERLAY: Blends the white widget bottom into the black background */}
                                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
                    )}

                    {/* INSTAGRAM VIEW (Horizontal Scroll) */}
                    {activePlatform === 'instagram' && (
                        <div className="animate-fade-in">
                            <div className="flex space-x-4 md:space-x-8 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory horizontal-scrollbar pl-6 md:pl-24">
                                {instagramPosts.map((item, index) => (
                                    <PortfolioCard
                                        key={item.id}
                                        item={item}
                                        index={index}
                                        onClick={() => openLightbox(index)}
                                    />
                                ))}
                                <div className="flex-shrink-0 w-8"></div>
                            </div>
                        </div>
                    )}

                    {/* CTA Button */}
                    <div className="mt-8 text-center px-6">
                        <a
                            href={activePlatform === 'instagram' ? INSTAGRAM_PROFILE_URL : `https://www.tiktok.com/@${TIKTOK_USERNAME}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-3 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl ${activePlatform === 'instagram'
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_20px_rgba(219,39,119,0.3)]'
                                : 'bg-gradient-to-r from-gray-900 via-gray-800 to-black border border-white/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                                }`}
                        >
                            {activePlatform === 'instagram' ? (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0 3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" /></svg>
                                    Follow on Instagram
                                </>
                            ) : (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                                    Watch on TikTok
                                </>
                            )}
                        </a>
                    </div>
                </div>
            </div>

            {/* --- LIGHTBOX OVERLAY --- */}
            {isLightboxOpen && lightboxIndex !== null && instagramPosts.length > 0 && (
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
                        className="relative w-full max-w-5xl h-[70vh] md:h-[85vh] bg-black/40 rounded-xl border border-white/5 flex items-center justify-center p-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {instagramPosts[lightboxIndex].type === 'VIDEO' ? (
                            <video
                                src={instagramPosts[lightboxIndex].image} // We use image as fallback for video src since we don't have direct video url in this mock
                                controls
                                className="w-full h-full object-contain animate-fade-in drop-shadow-2xl"
                                poster={instagramPosts[lightboxIndex].image}
                            />
                        ) : (
                            <img
                                src={instagramPosts[lightboxIndex].image}
                                alt={instagramPosts[lightboxIndex].caption || 'Portfolio Image'}
                                className="w-full h-full object-contain animate-fade-in drop-shadow-2xl"
                            />
                        )}

                        {/* Caption Overlay */}
                        {instagramPosts[lightboxIndex].caption && (
                            <div className="absolute bottom-16 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                                <p className="text-white text-center text-sm md:text-base">{instagramPosts[lightboxIndex].caption}</p>
                            </div>
                        )}

                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-light-gray text-xs tracking-[0.2em] font-medium uppercase">
                            {lightboxIndex + 1} / {instagramPosts.length}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Portfolio;
