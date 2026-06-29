
import React, { useState, useEffect, useRef } from 'react';
import { useBooking } from '../BookingContext';

const Booking: React.FC = () => {
    const { isBookingOpen, closeBooking } = useBooking();

    // --- STATE MANAGEMENT ---
    const [step, setStep] = useState(1);
    const modalContentRef = useRef<HTMLDivElement>(null);

    // Step 1: Concept
    const [bodyPart, setBodyPart] = useState<string | null>(null);
    const [complexity, setComplexity] = useState<number>(2);

    // Step 2: Time Intervals
    const [selectedInterval, setSelectedInterval] = useState<string | null>(null);
    const [energyBlock, setEnergyBlock] = useState<'morning' | 'afternoon' | 'fullday' | null>(null);

    // Step 3: Identity & Visuals
    const [formData, setFormData] = useState({ name: '', phone: '', description: '', honey: '' });
    const [attachment, setAttachment] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // Form & Modal Status
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    // Reset form when modal opens/closes
    useEffect(() => {
        if (!isBookingOpen) {
            // Optional: reset state after closing or keep it? 
            // Keeping it allows user to resume if they accidentally closed.
        }
    }, [isBookingOpen]);

    // --- LOGIC & HELPERS ---

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAttachment(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const scrollToTop = () => {
        if (modalContentRef.current) {
            modalContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
            setTimeout(scrollToTop, 100);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
            setTimeout(scrollToTop, 100);
        }
    };

    // --- DATA CONSTANTS ---
    const bodyParts = [
        { id: 'arm', label: 'Braț' },
        { id: 'leg', label: 'Picior' },
        { id: 'back', label: 'Spate' },
        { id: 'chest', label: 'Piept' },
        { id: 'ribs', label: 'Coaste' },
        { id: 'hand', label: 'Mână' },
        { id: 'neck', label: 'Gât' },
        { id: 'other', label: 'Altul' },
    ];

    const complexityLabels = [
        "Mic (5cm)",
        "Mediu (5-10cm)",
        "Mare (10-15cm)",
        "Masterpiece (>15cm)"
    ];

    const intervalOptions = [
        { id: 'asap', label: 'Cât mai curând', sub: 'Urgent' },
        { id: 'this_week', label: 'Săptămâna Asta', sub: 'Zilele acestea' },
        { id: 'next_week', label: 'Săptămâna Viitoare', sub: 'Planificat' },
        { id: 'this_month', label: 'Luna Asta', sub: 'Relaxat' },
        { id: 'next_month', label: 'Luna Viitoare', sub: 'Viitor' },
    ];

    // Validation
    const canProceed = () => {
        if (step === 1) return bodyPart !== null;
        if (step === 2) return selectedInterval !== null;
        if (step === 3) return formData.name.trim() !== '' && formData.phone.trim() !== '';
        return false;
    };

    // 1. OPEN PAYMENT MODAL
    const handlePreSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!canProceed()) return;

        if (attachment && attachment.size > 10 * 1024 * 1024) {
            alert("Fișierul ales este prea mare (Max 10MB).");
            return;
        }

        setShowPaymentModal(true);
    };

    // 2. ACTUAL SUBMIT LOGIC
    const submitForm = async () => {
        if (formData.honey) return;

        setStatus('loading');
        setShowPaymentModal(false);

        const data = new FormData();
        data.append("_captcha", "false");
        data.append("_template", "table");
        data.append("_subject", `Nouă Programare Tattoo: ${formData.name} (Avans Confirmat)`);

        data.append("Zona_Corp", bodyParts.find(p => p.id === bodyPart)?.label || 'Nespecificat');
        data.append("Complexitate", complexityLabels[complexity - 1]);

        const intervalLabel = intervalOptions.find(i => i.id === selectedInterval)?.label || 'Nespecificat';
        data.append("Perioada_Preferata", intervalLabel);
        data.append("Preferinta_Orara", energyBlock || 'Flexibil');

        data.append("Nume", formData.name);
        data.append("Telefon", formData.phone);
        data.append("Detalii_Idee", formData.description);
        data.append("Status_Plata", "Clientul a confirmat plata avansului");

        if (attachment) {
            data.append("Atasament_Referinta", attachment);
        }

        try {
            const response = await fetch("https://formsubmit.co/ajax/braescu.eduard@gmail.com", {
                method: "POST",
                body: data
            });
            const result = await response.json().catch(() => null);

            if (response.ok) {
                setStatus('success');
                scrollToTop();
            } else {
                console.error("Form submit failed:", response.status, result);
                alert("Eroare la trimitere. Te rugăm să ne scrii pe WhatsApp.");
                setStatus('idle');
            }
        } catch (error) {
            console.error("Network error:", error);
            const confirmed = window.confirm("Eroare conexiune. Vrei să ne scrii pe WhatsApp?");
            if (confirmed) window.location.href = "https://wa.me/40700000000";
            setStatus('idle');
        }
    };

    if (!isBookingOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-dark-bg/95 backdrop-blur-md animate-fade-in"
                onClick={closeBooking}
            ></div>

            {/* Modal Container */}
            <div
                className="relative w-full h-full md:h-auto md:max-h-[90vh] md:max-w-4xl bg-[#0A0A0A] md:rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-fade-in z-20"
                style={{ animationDuration: '0.3s' }}
            >
                {/* Header (Sticky) */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-black/20 shrink-0 z-30">
                    <div>
                        <span className="block text-neon-yellow text-[10px] font-bold tracking-[0.3em] uppercase">Make it Real</span>
                        <h2 className="text-xl font-black text-white uppercase leading-none mt-1">Să Începem</h2>
                    </div>
                    <button
                        onClick={closeBooking}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors"
                        aria-label="Close"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Content (Scrollable) */}
                <div ref={modalContentRef} className="flex-grow overflow-y-auto custom-scrollbar relative">
                    {/* Background Blob in Modal */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-yellow/5 blur-[100px] rounded-full pointer-events-none opacity-50"></div>

                    <div className="p-6 md:p-10 max-w-2xl mx-auto relative z-10">

                        {/* Status Bar */}
                        {status !== 'success' && (
                            <div className="flex items-center gap-2 mb-8 justify-center">
                                <span className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-neon-yellow' : 'w-2 bg-white/20'}`}></span>
                                <span className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-neon-yellow' : 'w-2 bg-white/20'}`}></span>
                                <span className={`h-1.5 rounded-full transition-all duration-300 ${step >= 3 ? 'w-8 bg-neon-yellow' : 'w-2 bg-white/20'}`}></span>
                            </div>
                        )}

                        {status !== 'success' ? (
                            <form onSubmit={handlePreSubmit}>
                                {/* STEP 1: CONCEPT */}
                                {step === 1 && (
                                    <div className="animate-fade-in space-y-10">
                                        <div>
                                            <label className="block text-white text-sm uppercase tracking-widest font-bold mb-6 text-center">1. Zona Corpului</label>
                                            <div className="grid grid-cols-4 gap-3 md:gap-4">
                                                {bodyParts.map((part) => (
                                                    <button
                                                        key={part.id}
                                                        type="button"
                                                        onClick={() => setBodyPart(part.id)}
                                                        className={`rounded-2xl border flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 py-4 px-2 ${bodyPart === part.id
                                                            ? 'bg-neon-yellow text-dark-bg border-neon-yellow shadow-[0_0_20px_rgba(240,214,136,0.2)]'
                                                            : 'bg-white/5 border-transparent text-light-gray hover:bg-white/10 hover:border-white/20'
                                                            }`}
                                                    >
                                                        <span className="text-[11px] md:text-xs font-bold uppercase tracking-wide">{part.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-end mb-6">
                                                <label className="text-white text-sm uppercase tracking-widest font-bold">2. Detalii & Mărime</label>
                                                <span className="text-neon-yellow font-bold text-xs bg-neon-yellow/10 px-3 py-1 rounded-full border border-neon-yellow/20">{complexityLabels[complexity - 1]}</span>
                                            </div>
                                            <div className="relative h-12 bg-white/5 rounded-full border border-white/10 flex items-center px-2">
                                                <div className="absolute left-2 right-2 h-1 bg-white/10 rounded-full"></div>
                                                <div className="absolute left-2 h-1 bg-neon-yellow rounded-full transition-all duration-300" style={{ width: `${((complexity - 1) / 3) * 100}%` }}></div>
                                                {[1, 2, 3, 4].map((level) => (
                                                    <button
                                                        key={level}
                                                        type="button"
                                                        onClick={() => setComplexity(level)}
                                                        className={`relative z-10 w-8 h-8 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${complexity === level
                                                            ? 'bg-dark-bg border-neon-yellow scale-125 shadow-[0_0_15px_rgba(240,214,136,0.5)]'
                                                            : complexity > level ? 'bg-neon-yellow border-neon-yellow' : 'bg-dark-bg border-white/30 hover:border-white'
                                                            }`}
                                                        style={{ marginLeft: level === 1 ? '0' : 'auto', marginRight: level === 4 ? '0' : 'auto' }}
                                                    >
                                                        {complexity === level && <div className="w-2 h-2 bg-neon-yellow rounded-full"></div>}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* STEP 2: TIMING */}
                                {step === 2 && (
                                    <div className="animate-fade-in space-y-10">
                                        <div>
                                            <label className="block text-white text-sm uppercase tracking-widest font-bold mb-6 text-center">Când ești disponibil?</label>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {intervalOptions.map((option) => (
                                                    <button
                                                        key={option.id}
                                                        type="button"
                                                        onClick={() => setSelectedInterval(option.id)}
                                                        className={`p-5 rounded-xl border text-left flex items-center justify-between group transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95 ${selectedInterval === option.id
                                                            ? 'bg-neon-yellow text-dark-bg border-neon-yellow shadow-[0_0_20px_rgba(254,234,154,0.3)]'
                                                            : 'bg-white/5 border-transparent text-light-gray hover:border-white/20'
                                                            }`}
                                                    >
                                                        <div>
                                                            <span className="block font-bold text-sm uppercase tracking-wider">{option.label}</span>
                                                            <span className={`text-xs opacity-60 ${selectedInterval === option.id ? 'text-black' : 'text-white'}`}>{option.sub}</span>
                                                        </div>
                                                        {selectedInterval === option.id && <svg className="w-5 h-5 flex-shrink-0 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-white text-sm uppercase tracking-widest font-bold mb-6">Preferință Orară (Opțional)</label>
                                            <div className="flex flex-wrap gap-3">
                                                {[{ id: 'morning', label: '☀️ Dimineața' }, { id: 'afternoon', label: '🌙 După-amiază' }, { id: 'fullday', label: '🔥 Full Day' }].map((block) => (
                                                    <button
                                                        key={block.id}
                                                        type="button"
                                                        onClick={() => setEnergyBlock(energyBlock === block.id ? null : block.id as any)}
                                                        className={`px-6 py-3 rounded-full border text-sm font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 ${energyBlock === block.id ? 'bg-white text-dark-bg border-white shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'bg-transparent border-white/10 text-white/60 hover:border-white/40 hover:text-white hover:bg-white/5'}`}
                                                    >
                                                        {block.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* STEP 3: IDENTITY */}
                                {step === 3 && (
                                    <div className="animate-fade-in space-y-8">
                                        <div className="space-y-6">
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-neon-yellow transition-colors placeholder-transparent"
                                                    placeholder="Nume"
                                                    id="name"
                                                />
                                                <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs text-white/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-neon-yellow uppercase tracking-widest font-bold">Numele Tău</label>
                                            </div>
                                            <div className="relative group">
                                                <input
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-neon-yellow transition-colors placeholder-transparent"
                                                    placeholder="Telefon"
                                                    id="phone"
                                                />
                                                <label htmlFor="phone" className="absolute left-0 -top-3.5 text-xs text-white/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-neon-yellow uppercase tracking-widest font-bold">Telefon (WhatsApp)</label>
                                            </div>
                                            <div className="relative group">
                                                <textarea
                                                    rows={3}
                                                    value={formData.description}
                                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-neon-yellow transition-colors placeholder-transparent resize-none"
                                                    placeholder="Descriere"
                                                    id="desc"
                                                />
                                                <label htmlFor="desc" className="absolute left-0 -top-3.5 text-xs text-white/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/30 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-neon-yellow uppercase tracking-widest font-bold">Ideea ta (Pe scurt)</label>
                                            </div>
                                            <input type="text" value={formData.honey} onChange={(e) => setFormData({ ...formData, honey: e.target.value })} className="hidden" />
                                        </div>
                                        <div className={`relative border border-dashed rounded-xl p-6 text-center transition-all ${attachment ? 'border-neon-yellow bg-neon-yellow/5' : 'border-white/20 hover:border-white/40'}`}>
                                            <input type="file" onChange={handleFileChange} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                                            {attachment ? (
                                                <div className="flex items-center justify-center gap-4">
                                                    {previewUrl && <img src={previewUrl} className="w-12 h-12 object-cover rounded-lg" alt="Preview" />}
                                                    <div className="text-left">
                                                        <p className="text-neon-yellow font-bold text-sm truncate max-w-[150px]">{attachment.name}</p>
                                                        <p className="text-xs text-white/50">Click pentru a schimba</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="pointer-events-none">
                                                    <svg className="w-8 h-8 mx-auto text-white/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                    <p className="text-sm text-white/50">Ai o referință? Încarcă poza aici.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* FOOTER ACTIONS */}
                                <div className="mt-12 pt-6 border-t border-white/5 flex gap-4">
                                    {step > 1 && (
                                        <button
                                            type="button"
                                            onClick={handleBack}
                                            className="px-6 py-4 rounded-xl border border-white/10 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
                                        >
                                            Înapoi
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        onClick={step === 3 ? undefined : (e) => { e.preventDefault(); handleNext(); }}
                                        disabled={!canProceed() || status === 'loading'}
                                        className={`flex-grow py-4 rounded-xl font-black uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 ${canProceed()
                                            ? 'bg-neon-yellow text-dark-bg hover:bg-white'
                                            : 'bg-white/10 text-white/30 cursor-not-allowed'
                                            }`}
                                    >
                                        {status === 'loading' ? (
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                        ) : (
                                            step === 3 ? 'Trimite Cererea' : 'Continuă'
                                        )}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            /* SUCCESS STATE */
                            <div className="bg-[#0A0A0A] border border-neon-yellow p-8 md:p-12 rounded-3xl text-center shadow-[0_0_100px_rgba(240,214,136,0.1)] max-w-lg mx-auto animate-fade-in my-10">
                                <div className="w-24 h-24 bg-neon-yellow/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-neon-yellow">
                                    <svg className="w-10 h-10 text-neon-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <h3 className="text-3xl font-black text-white uppercase mb-4">Mesaj Primit!</h3>
                                <p className="text-light-gray mb-8 leading-relaxed">
                                    Am notat tot. Mădălina sau Alexandra vor analiza cererea și confirmarea plății, apoi te vor contacta pe WhatsApp.
                                </p>
                                <button onClick={() => { setStatus('idle'); setStep(1); closeBooking(); }} className="text-sm text-neon-yellow font-bold uppercase tracking-widest hover:text-white transition-colors border-b border-neon-yellow hover:border-white pb-1">
                                    Înapoi la Site
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* --- PAYMENT MODAL (NESTED) --- */}
            {showPaymentModal && (
                <div className="absolute inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="relative w-full max-w-md bg-dark-bg border border-neon-yellow/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(240,214,136,0.15)] animate-bounce-in flex flex-col">
                        <div className="bg-white/5 p-6 border-b border-white/5 flex justify-between items-center">
                            <h3 className="text-xl font-black text-white uppercase tracking-wider">Confirmare Avans</h3>
                            <button onClick={() => setShowPaymentModal(false)} className="text-white/50 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-8 flex flex-col items-center text-center">
                            <p className="text-neon-yellow text-xs font-bold uppercase tracking-[0.2em] mb-4">Pasul Final: Scan & Pay</p>
                            <div className="relative w-48 h-48 mx-auto bg-white rounded-xl p-2 shadow-2xl overflow-hidden group mb-6">
                                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://revolut.me/madalinatpu&color=111111&bgcolor=FEEA9A&margin=10`} alt="Revolut QR" className="w-full h-full object-contain mix-blend-multiply" />
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-yellow/40 to-transparent h-2 w-full animate-scan pointer-events-none"></div>
                            </div>
                            <style>{`@keyframes scan { 0% { top: -10%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 110%; opacity: 0; } } .animate-scan { animation: scan 2s linear infinite; }`}</style>
                            <p className="text-white/80 text-sm mb-6 leading-relaxed">
                                Pentru a finaliza programarea, te rugăm să achiți avansul de <strong className="text-neon-yellow">100 RON</strong> scanând codul.
                                <br /><span className="text-xs opacity-50 mt-1 block">Menționează numele "{formData.name}" la detalii plată.</span>
                            </p>
                            <button onClick={submitForm} className="w-full bg-white text-dark-bg font-bold uppercase py-4 rounded-xl hover:bg-neon-yellow transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(254,234,154,0.4)] flex items-center justify-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                Am Plătit - Trimite Cererea
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Booking;
