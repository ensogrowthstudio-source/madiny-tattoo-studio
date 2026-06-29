
import React, { useState, useRef } from 'react';
import { useBooking } from '../BookingContext';

const Offer: React.FC = () => {
    const [activeTab, setActiveTab] = useState<0 | 1 | 2>(0);
    const { openBooking } = useBooking();

    // --- COOKIE HELPERS ---
    const setCookie = (name: string, value: string, days: number) => {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
    };

    const getCookie = (name: string) => {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    };

    // --- OFFER 1: DISCOUNT CODE STATE ---
    const [discountCode, setDiscountCode] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // PERSISTENCE EFFECT
    React.useEffect(() => {
        const savedCode = getCookie('madiny_discount');
        if (savedCode) {
            setDiscountCode(savedCode);
        }
    }, []);

    const generateDiscount = async () => {
        setIsGenerating(true);
        // Simulating delay for effect
        await new Promise(resolve => setTimeout(resolve, 800));

        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let result = '';
        for (let i = 0; i < 5; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        setDiscountCode(result);
        setCookie('madiny_discount', result, 7); // Save for 7 days
        setIsGenerating(false);
    };

    // --- OFFER 3: VOUCHER STATE & LOGIC ---
    const [voucherData, setVoucherData] = useState({ from: '', to: '', value: '' });
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleVoucherInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setVoucherData({ ...voucherData, [e.target.name]: e.target.value });
    };

    const handleOpenPaymentModal = () => {
        if (!voucherData.from || !voucherData.to || !voucherData.value) {
            alert("Te rugăm să completezi toate câmpurile!");
            return;
        }
        setShowPaymentModal(true);
    };

    const downloadVoucher = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // 1. SETUP CANVAS (High Res 1200x600)
        const width = 1200;
        const height = 600;
        canvas.width = width;
        canvas.height = height;

        // --- PREMIUM ASSETS ---
        const goldGradient = ctx.createLinearGradient(0, 0, width, height);
        goldGradient.addColorStop(0, '#BF953F');    // Dark gold
        goldGradient.addColorStop(0.2, '#FCF6BA');  // Light gold
        goldGradient.addColorStop(0.5, '#B38728');  // Medium gold
        goldGradient.addColorStop(0.8, '#FBF5B7');  // Light gold
        goldGradient.addColorStop(1, '#AA771C');    // Dark gold

        const darkGradient = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, 600);
        darkGradient.addColorStop(0, '#1a1a1a');
        darkGradient.addColorStop(1, '#050505');

        // 2. BACKGROUND & TEXTURE
        ctx.fillStyle = darkGradient;
        ctx.fillRect(0, 0, width, height);

        // Subtle Diagonal Pattern
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        for (let i = -width; i < width * 2; i += 15) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i - height, height);
            ctx.stroke();
        }
        ctx.restore();

        // 3. WATERMARK (Big "M")
        ctx.save();
        ctx.font = '900 450px "Poppins", sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.02;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.translate(width / 2, height / 2);
        ctx.fillText('M', 0, 30);
        ctx.restore();

        // 4. DECORATIVE BORDERS
        const padding = 25;
        const innerPad = 40;

        // Thin Outer Border (Gold)
        ctx.strokeStyle = goldGradient;
        ctx.lineWidth = 1;
        ctx.strokeRect(padding, padding, width - padding * 2, height - padding * 2);

        // Thick Inner Frame (Gold)
        ctx.strokeStyle = goldGradient;
        ctx.lineWidth = 3;
        ctx.strokeRect(innerPad, innerPad, width - innerPad * 2, height - innerPad * 2);

        // Ornamental Corners (Rects)
        ctx.fillStyle = goldGradient;
        const cornerSize = 12;
        // Top Left
        ctx.fillRect(innerPad - 3, innerPad - 3, cornerSize, cornerSize);
        // Top Right
        ctx.fillRect(width - innerPad - cornerSize + 3, innerPad - 3, cornerSize, cornerSize);
        // Bottom Left
        ctx.fillRect(innerPad - 3, height - innerPad - cornerSize + 3, cornerSize, cornerSize);
        // Bottom Right
        ctx.fillRect(width - innerPad - cornerSize + 3, height - innerPad - cornerSize + 3, cornerSize, cornerSize);

        // 5. HEADER CONTENT
        ctx.textAlign = 'center';

        // BRAND NAME
        ctx.shadowColor = 'rgba(0,0,0,0.8)';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 28px "Poppins", sans-serif';
        ctx.letterSpacing = "6px";
        ctx.fillText('MADINY TATTOO', width / 2, 90);

        // SUBTITLE
        ctx.fillStyle = '#888';
        ctx.font = '400 14px "Poppins", sans-serif';
        ctx.letterSpacing = "3px";
        ctx.fillText('BUCHAREST • FINE ART STUDIO', width / 2, 120);

        // 6. MAIN TITLE "GIFT VOUCHER"
        ctx.save();
        ctx.shadowColor = 'rgba(254, 234, 154, 0.4)';
        ctx.shadowBlur = 25;
        ctx.fillStyle = goldGradient;
        ctx.font = '900 100px "Poppins", sans-serif';
        ctx.letterSpacing = "2px";
        ctx.textBaseline = 'middle';
        ctx.fillText('GIFT VOUCHER', width / 2, 220);
        ctx.restore();

        // Separator Line
        ctx.beginPath();
        ctx.moveTo(width / 2 - 120, 275);
        ctx.lineTo(width / 2 + 120, 275);
        ctx.strokeStyle = goldGradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        // 7. DATA FIELDS
        const leftX = 140;
        const rightX = width - 140;
        const row1Y = 350;
        const row2Y = 460;

        // Labels Helper
        const drawLabel = (text: string, x: number, y: number, align: CanvasTextAlign) => {
            ctx.textAlign = align;
            ctx.fillStyle = '#666';
            ctx.font = '600 13px "Poppins", sans-serif';
            ctx.letterSpacing = "1.5px";
            ctx.fillText(text.toUpperCase(), x, y);
        };

        // Values Helper
        const drawValue = (text: string, x: number, y: number, align: CanvasTextAlign) => {
            ctx.textAlign = align;
            ctx.fillStyle = '#FFF';
            ctx.font = '600 34px "Poppins", sans-serif';
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.shadowBlur = 4;
            ctx.fillText(text, x, y);

            // Underline effect
            ctx.beginPath();
            const lineLen = 380;
            const lineStart = align === 'left' ? x : x - lineLen;
            ctx.moveTo(lineStart, y + 15);
            ctx.lineTo(lineStart + lineLen, y + 15);
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 1;
            ctx.stroke();
        };

        // Row 1: From / To
        drawLabel('De la (From)', leftX, row1Y, 'left');
        drawValue(voucherData.from || 'Guest', leftX, row1Y + 40, 'left');

        drawLabel('Pentru (To)', rightX, row1Y, 'right');
        drawValue(voucherData.to || 'Guest', rightX, row1Y + 40, 'right');

        // Row 2: Value (Center)
        ctx.textAlign = 'center';
        drawLabel('Valoare (Value)', width / 2, row2Y, 'center');

        ctx.save();
        ctx.fillStyle = goldGradient;
        ctx.font = '700 65px "Poppins", sans-serif';
        ctx.shadowColor = 'rgba(254, 234, 154, 0.2)';
        ctx.shadowBlur = 15;
        ctx.fillText(`${voucherData.value} RON`, width / 2, row2Y + 70);
        ctx.restore();

        // 8. FOOTER METADATA
        const uniqueId = Math.random().toString(36).substr(2, 9).toUpperCase();
        const date = new Date().toLocaleDateString('ro-RO');

        ctx.fillStyle = '#444';
        ctx.font = '500 12px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.letterSpacing = "1px";
        ctx.fillText(`SERIAL: ${uniqueId}  //  DATE: ${date}  //  VALID: 12 MONTHS`, width / 2, height - 55);

        // 9. FINAL NOISE TEXTURE (Film Grain)
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * 12;
            data[i] = Math.min(255, Math.max(0, data[i] + noise));
            data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
            data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
        }
        ctx.putImageData(imageData, 0, 0);

        // DOWNLOAD
        const link = document.createElement('a');
        link.download = `MadinyTattoo_Voucher_${voucherData.to || 'Guest'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        // Close Modal after action
        setShowPaymentModal(false);
    };

    return (
        <section className="py-16 md:py-24 bg-dark-bg border-t border-white/5 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-yellow/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* 1. TITLE OUTSIDE THE BOX */}
                <div className="text-center mb-12" data-aos="fade-down">
                    <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tighter">
                        Ofertă? <span className="text-neon-yellow relative inline-block">
                            Normal că avem!
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-neon-yellow opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </svg>
                        </span>
                    </h2>
                    <p className="mt-4 text-light-gray text-lg max-w-2xl mx-auto">
                        Alege oferta care ți se potrivește. Fie că e pentru tine, pentru gașca ta sau un cadou special.
                    </p>
                </div>

                {/* 2. MAIN SWAPPABLE CONTAINER */}
                <div className="max-w-4xl mx-auto" data-aos="zoom-in-up">

                    {/* TABS NAVIGATION */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 inline-flex shadow-lg flex-wrap justify-center gap-1 md:gap-0">
                            {[
                                { label: 'Reducere Solo', icon: '👤' },
                                { label: 'Friend Pack', icon: '👥' },
                                { label: 'Gift Voucher', icon: '🎁' }
                            ].map((tab, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTab(idx as 0 | 1 | 2)}
                                    className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${activeTab === idx
                                        ? 'bg-neon-yellow text-dark-bg shadow-[0_0_15px_rgba(254,234,154,0.4)]'
                                        : 'text-light-gray hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <span className="text-lg">{tab.icon}</span> <span className="hidden md:inline">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* CONTENT BOX */}
                    <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] min-h-[400px] flex items-center justify-center relative overflow-hidden transition-all duration-500">

                        {/* Decorative Elements inside box */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon-yellow/10 to-transparent blur-2xl rounded-bl-full pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent blur-2xl rounded-tr-full pointer-events-none"></div>

                        {/* --- TAB 0: SOLO DISCOUNT --- */}
                        {activeTab === 0 && (
                            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center animate-fade-in">
                                <div className="text-center md:text-left">
                                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-4">Codul Tău Norocos</h3>
                                    <p className="text-light-gray leading-relaxed mb-4">
                                        Prinde o reducere instantă de <span className="text-neon-yellow font-bold">15%</span> pentru orice tatuaj de peste 500 RON. Generează codul, fă o captură de ecran și arată-l la recepție.
                                    </p>
                                    <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 px-3 py-1.5 rounded-full mb-6 relative group">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                        <span className="text-[10px] text-red-400 font-black uppercase tracking-[0.15em]">OFERTĂ LIMITATĂ</span>
                                        <div className="absolute inset-0 bg-red-500/10 blur-lg rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                    <div className="text-xs text-white/40 uppercase tracking-widest font-medium">
                                        *Valabil pentru o singură sesiune
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center">
                                    {!discountCode ? (
                                        <button
                                            onClick={generateDiscount}
                                            disabled={isGenerating}
                                            className={`relative group overflow-hidden bg-transparent border-2 border-neon-yellow text-neon-yellow font-black uppercase text-xl px-10 py-5 rounded-xl transition-all hover:bg-neon-yellow hover:text-dark-bg shadow-[0_0_20px_rgba(254,234,154,0.1)] ${isGenerating ? 'opacity-50 cursor-wait' : ''}`}
                                        >
                                            {isGenerating ? 'Generăm...' : 'Generează Cod'}
                                        </button>
                                    ) : (
                                        <div className="flex flex-col items-center w-full">
                                            <div className="w-full bg-white/5 border border-dashed border-neon-yellow/50 p-6 rounded-xl relative group">
                                                <div className="absolute -top-3 -right-3 bg-neon-yellow text-dark-bg text-xs font-bold px-3 py-1 rounded-full uppercase">Activ</div>
                                                <div className="text-center">
                                                    <div className="text-4xl md:text-5xl font-black text-white tracking-[0.15em] font-mono drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                                                        {discountCode}
                                                    </div>
                                                    <p className="mt-4 text-neon-yellow text-[10px] font-bold uppercase tracking-widest animate-pulse">
                                                        Arată acest cod la salon
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* --- TAB 1: FRIEND PACK --- */}
                        {activeTab === 1 && (
                            <div className="w-full text-center animate-fade-in">
                                <div className="inline-flex items-center justify-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                        <span className="text-3xl">🫵</span>
                                    </div>
                                    <div className="w-12 h-0.5 bg-neon-yellow/50 relative">
                                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-neon-yellow font-bold text-xs bg-dark-bg px-1">+</div>
                                    </div>
                                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                        <span className="text-3xl">🤘</span>
                                    </div>
                                </div>

                                <h3 className="text-2xl md:text-4xl font-black text-white uppercase mb-4">Veniți Doi, Câștigați Amândoi</h3>
                                <p className="text-light-gray text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                                    Tatuajele sunt mai mișto când ai cu cine să împarți durerea (și bucuria). Vino cu un prieten și primiți amândoi câte o reducere de <span className="text-neon-yellow font-bold text-2xl mx-1">100 RON</span> din prețul final al sesiunii.
                                    <br /><span className="text-sm opacity-80 block mt-4 font-bold tracking-wide">*Ofertă valabilă pentru tatuaje cu o valoare individuală de minim 400 RON.</span>
                                </p>

                                <button onClick={openBooking} className="inline-block neon-button px-10 py-4 rounded-xl font-bold text-lg uppercase tracking-wide" style={{ '--neon-color': '#FAFAD2' } as React.CSSProperties}>
                                    Programează-te cu un Prieten
                                </button>
                                <p className="mt-4 text-xs text-white/30">*Ambele programări trebuie să fie în aceeași zi.</p>
                            </div>
                        )}

                        {/* --- TAB 2: VOUCHER GENERATOR --- */}
                        {activeTab === 2 && (
                            <div className="w-full max-w-md mx-auto animate-fade-in flex flex-col items-center">

                                <div className="text-center mb-8">
                                    <h3 className="text-2xl font-black text-white uppercase mb-2">Trimite un Cadou</h3>
                                    <p className="text-sm text-light-gray leading-relaxed">
                                        Completează datele, plătește prin Revolut și trimite voucherul prietenului tău.
                                    </p>
                                </div>

                                <div className="w-full space-y-5 bg-white/5 p-6 rounded-xl border border-white/10 relative overflow-hidden group">
                                    {/* Gloss effect */}
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-yellow/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-neon-yellow uppercase mb-2 ml-1 tracking-widest">De la (Numele Tău)</label>
                                        <input
                                            type="text"
                                            name="from"
                                            value={voucherData.from}
                                            onChange={handleVoucherInput}
                                            placeholder="ex: Alex"
                                            maxLength={20}
                                            className="w-full bg-black/60 border border-white/10 rounded-lg p-3 text-white focus:border-neon-yellow outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-neon-yellow uppercase mb-2 ml-1 tracking-widest">Pentru (Prieten)</label>
                                        <input
                                            type="text"
                                            name="to"
                                            value={voucherData.to}
                                            onChange={handleVoucherInput}
                                            placeholder="ex: Andrei"
                                            maxLength={20}
                                            className="w-full bg-black/60 border border-white/10 rounded-lg p-3 text-white focus:border-neon-yellow outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-neon-yellow uppercase mb-2 ml-1 tracking-widest">Valoare (RON)</label>
                                        <input
                                            type="number"
                                            name="value"
                                            value={voucherData.value}
                                            onChange={handleVoucherInput}
                                            placeholder="ex: 500"
                                            className="w-full bg-black/60 border border-white/10 rounded-lg p-3 text-white focus:border-neon-yellow outline-none transition-colors"
                                        />
                                    </div>

                                    <button
                                        onClick={handleOpenPaymentModal}
                                        disabled={!voucherData.from || !voucherData.to || !voucherData.value}
                                        className="w-full bg-neon-yellow text-dark-bg font-black uppercase py-4 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(254,234,154,0.3)] group relative overflow-hidden"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            Generare & Plată
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Hidden Canvas for Image Generation */}
                    <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>

                    {/* --- PAYMENT MODAL --- */}
                    {showPaymentModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                            {/* Backdrop */}
                            <div
                                className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-fade-in"
                                onClick={() => setShowPaymentModal(false)}
                            ></div>

                            {/* Modal Content */}
                            <div className="relative w-full max-w-lg bg-dark-bg border border-neon-yellow/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(240,214,136,0.15)] animate-bounce-in flex flex-col">

                                {/* Modal Header */}
                                <div className="bg-white/5 p-6 border-b border-white/5 flex justify-between items-center">
                                    <h3 className="text-xl font-black text-white uppercase tracking-wider">Finalizare Cadou</h3>
                                    <button onClick={() => setShowPaymentModal(false)} className="text-white/50 hover:text-white transition-colors">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>

                                <div className="p-8 flex flex-col items-center text-center">

                                    {/* Step 1: Scan & Pay */}
                                    <div className="mb-8 w-full">
                                        <p className="text-neon-yellow text-xs font-bold uppercase tracking-[0.2em] mb-4">Pasul 1: Scan & Pay</p>

                                        <div className="relative w-48 h-48 mx-auto bg-white rounded-xl p-2 shadow-2xl overflow-hidden group">
                                            <img
                                                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://revolut.me/madalinatpu&color=111111&bgcolor=FEEA9A&margin=10`}
                                                alt="Revolut QR"
                                                className="w-full h-full object-contain mix-blend-multiply"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-yellow/40 to-transparent h-2 w-full animate-scan pointer-events-none"></div>
                                        </div>
                                        <style>{`
                                    @keyframes scan {
                                        0% { top: -10%; opacity: 0; }
                                        10% { opacity: 1; }
                                        90% { opacity: 1; }
                                        100% { top: 110%; opacity: 0; }
                                    }
                                    .animate-scan {
                                        animation: scan 2s linear infinite;
                                    }
                                    .animate-bounce-in {
                                        animation: bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                                    }
                                    @keyframes bounceIn {
                                        0% { opacity: 0; transform: scale(0.9); }
                                        100% { opacity: 1; transform: scale(1); }
                                    }
                                `}</style>

                                        <div className="mt-4">
                                            <p className="text-white/60 text-sm mb-1">Transferă suma de:</p>
                                            <p className="text-4xl font-black text-white">{voucherData.value} <span className="text-neon-yellow text-xl">RON</span></p>
                                            <div className="mt-2 inline-block px-3 py-1 rounded bg-white/10 text-xs text-white/80 font-mono">
                                                Revolut: @madinytattoo
                                            </div>
                                        </div>
                                    </div>

                                    {/* Separator */}
                                    <div className="w-full h-px bg-white/10 mb-8 relative">
                                        <div className="absolute left-1/2 -translate-x-1/2 -top-2 bg-dark-bg px-2 text-white/30 text-xs">apoi</div>
                                    </div>

                                    {/* Step 2: Download & Send */}
                                    <div className="w-full">
                                        <p className="text-neon-yellow text-xs font-bold uppercase tracking-[0.2em] mb-4">Pasul 2: Descarcă & Trimite</p>
                                        <p className="text-light-gray text-sm mb-6 leading-relaxed">
                                            După ce ai făcut plata, descarcă voucherul și trimite-l prietenului tău împreună cu confirmarea plății (document pdf).
                                        </p>

                                        <button
                                            onClick={downloadVoucher}
                                            className="w-full bg-white text-dark-bg font-bold uppercase py-4 rounded-xl hover:bg-neon-yellow transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(254,234,154,0.4)] flex items-center justify-center gap-2"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            Am Plătit - Descarcă Voucher
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Offer;
