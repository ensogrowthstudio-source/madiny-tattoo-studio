
import React, { useState, useEffect } from 'react';
import { useBooking } from '../BookingContext';

// --- Interfaces (Matched from components/Services.tsx) ---
interface PricingItem {
  label: string;
  value: string;
}

interface PricingCategory {
  title: string;
  items: PricingItem[];
}

interface FeatureItem {
  title?: string;
  text: string;
}

interface FeatureSection {
  title: string;
  description?: string;
  items?: FeatureItem[];
  footer?: string;
}

interface TabContent {
  id: string;
  label: string;
  introText?: string;
  pricing?: PricingCategory[];
  features?: FeatureSection[];
}

interface ServiceData {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription?: string;
  introText?: string;
  pricing?: PricingCategory[];
  policy?: {
    title: string;
    content: string[];
    important?: string;
    closing?: string;
  };
  tabs?: TabContent[];
  icon: React.ReactNode;
  color: string;
}

// --- Data (Unified from components/Services.tsx) ---
const services: ServiceData[] = [
  {
    id: 1,
    title: "Linii Fine, Povești Mari",
    shortDescription: "Specialitatea casei. Detalii delicate și designuri minimaliste sau complexe, executate cu precizie de chirurg.",
    introText: "Detalii suplimentare și tarife precise disponibile direct de la tatuator. Contactează-ne pentru informații complete!",
    pricing: [
      {
        title: "Alb/Negru",
        items: [
          { label: "Mic (5cm)", value: "400 RON" },
          { label: "Mediu (5-10cm)", value: "500-800 RON" },
          { label: "Mare (10-15cm)", value: "900-1400 RON" },
          { label: "Masterpiece (>15cm)", value: "La cerere" }
        ]
      },
      {
        title: "Color",
        items: [
          { label: "Mic (5cm)", value: "500 RON" },
          { label: "Mediu (5-10cm)", value: "600-1000 RON" },
          { label: "Mare (10-15cm)", value: "1100-1600 RON" },
          { label: "Masterpiece (>15cm)", value: "La cerere" }
        ]
      },
      {
        title: "Contur",
        items: [
          { label: "Mic (5cm)", value: "300 RON" },
          { label: "Mediu (5-10cm)", value: "400-600 RON" },
          { label: "Mare (10-15cm)", value: "700-900 RON" },
          { label: "Masterpiece (>15cm)", value: "La cerere" }
        ]
      },
      {
        title: "Brodat",
        items: [
          { label: "<5 cm", value: "700 lei" },
          { label: "6 cm", value: "850 lei" },
          { label: "7 cm", value: "1000 lei" },
          { label: "8 cm", value: "1150 lei" },
          { label: "9 cm", value: "1300 lei" },
          { label: "10 cm", value: "1450 lei" },
          { label: "11 cm", value: "1600 lei" },
          { label: "12 cm", value: "1700 lei" },
          { label: "13 cm", value: "1800 lei" },
          { label: "14 cm", value: "1900 lei" },
          { label: "15 cm", value: "2000 lei" },
          { label: "Masterpiece (>15cm)", value: "La cerere" }
        ]
      }
    ],
    policy: {
      title: "Politica de avans pentru programări",
      content: [
        "Pentru a confirma o programare la salonul nostru de tatuaj, este necesar un avans cuprins între 100 și 500 lei, în funcție de costul total al tatuajului.",
        "Avansul este nereturnabil în următoarele situații:",
        "1. Clientul nu se prezintă la programare.",
        "2. Clientul nu anunță în timp util dorința de a reprograma (cu cel puțin 48 de ore înainte de ora stabilită)."
      ],
      important: "Această politică ne ajută să respectăm timpul fiecărui client și să menținem un program eficient. Dacă ne anunțați cu cel puțin 48 de ore înainte, vom face tot posibilul să găsim o nouă dată convenabilă pentru reprogramare, fără a pierde avansul achitat.",
      closing: "Vă mulțumim pentru înțelegere și pentru încrederea acordată!"
    },
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>,
    color: "#FAFAD2"
  },
  {
    id: 2,
    title: "A Doua Șansă (Laser Removal)",
    shortDescription: "Ai un tatuaj de care vrei să scapi? Îl facem să dispară ca prin minune. Sigur și eficient.",
    introText: "Redescoperă libertatea pielii tale: consultă tarifele noastre competitive pentru eliminarea tatuajelor cu laser și transformă-ți aspectul cu încredere.",
    pricing: [
      {
        title: "Dimensiuni (1 - 65 cm²)",
        items: [
          { label: "1-5 cm²", value: "200 RON" },
          { label: "5-10 cm²", value: "250 RON" },
          { label: "11-20 cm²", value: "300 RON" },
          { label: "21-30 cm²", value: "350 RON" },
          { label: "31-40 cm²", value: "400 RON" },
          { label: "41-50 cm²", value: "450 RON" },
          { label: "51-65 cm²", value: "500 RON" }
        ]
      },
      {
        title: "Dimensiuni (66 - 200 cm²)",
        items: [
          { label: "66-80 cm²", value: "550 RON" },
          { label: "81-95 cm²", value: "600 RON" },
          { label: "96-110 cm²", value: "650 RON" },
          { label: "111-125 cm²", value: "700 RON" },
          { label: "126-140 cm²", value: "750 RON" },
          { label: "140-160 cm²", value: "800 RON" },
          { label: "160-180 cm²", value: "900 RON" },
          { label: "180-200 cm²", value: "1000 RON" }
        ]
      }
    ],
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    color: "#FAFAD2"
  },
  {
    id: 3,
    title: "Micropigmentare si Piercing",
    shortDescription: "Găuri precise și machiaj semi-permanent. Igienă maximă și materiale premium.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4" /></svg>,
    color: "#FAFAD2",
    tabs: [
      {
        id: "micropigmentare",
        label: "Micropigmentare",
        introText: "Definește-ți stilul cu precizie: vezi tarifele noastre pentru micropigmentare și experimentează transformarea delicată a trăsăturilor.",
        pricing: [
          {
            title: "Buze",
            items: [{ label: "Preț", value: "800 RON" }]
          },
          {
            title: "Sprâncene",
            items: [{ label: "Preț", value: "800 RON" }]
          },
          {
            title: "Retuș",
            items: [{ label: "Preț", value: "200 RON" }]
          }
        ]
      },
      {
        id: "piercing",
        label: "Piercing",
        introText: "Realizate cu profesionalism și atenție la detalii, pentru a vă asigura o experiență sigură și confortabilă.",
        features: [
          {
            title: "De ce să alegi salonul nostru?",
            items: [
              { title: "Echipament steril", text: "Folosim doar instrumente și bijuterii sterile de înaltă calitate." },
              { title: "Profesioniști cu experiență", text: "Personalul nostru este instruit să efectueze piercinguri corect, rapid și fără dureri inutile." },
              { title: "Igienă impecabilă", text: "Respectăm cele mai înalte standarde de igienă pentru siguranța ta." },
              { title: "Consiliere personalizată", text: "Te ajutăm să alegi tipul de piercing care ți se potrivește cel mai bine." }
            ]
          },
          {
            title: "Costul unui piercing: 200 RON",
            description: "Prețul include:",
            items: [
              { text: "Realizarea piercingului." },
              { text: "O bijuterie sterilă de calitate superioară." },
              { text: "Sfaturi pentru îngrijire corectă post-procedură." }
            ]
          },
          {
            title: "De ce folosim doar titan pur?",
            description: "Pentru primele luni după efectuarea unui piercing, folosim exclusiv bijuterii din titan pur, deoarece este o necesitate, nu doar o recomandare.",
            items: [
              { title: "Hipoalergenic", text: "Titanul pur este complet lipsit de nichel, reducând riscul de iritații sau complicații." },
              { title: "Vindecare mai rapidă", text: "Biocompatibil și acceptat ușor de organism, titanul ajută la o vindecare mai confortabilă." },
              { title: "Rezistență la coroziune", text: "Nu ruginește și nu corodează, asigurând igienă optimă." },
              { title: "Ușor și confortabil", text: "Este extrem de ușor, ideal pentru zonele sensibile." }
            ]
          },
          {
            title: "Cât timp trebuie purtat titanul?",
            description: "Recomandăm purtarea bijuteriei din titan pentru cel puțin 2-3 luni, până la finalizarea procesului de vindecare.",
            footer: "După această perioadă, poți opta pentru alte materiale sigure, iar echipa noastră te poate ghida în alegerea potrivită."
          }
        ]
      }
    ]
  }
];

// --- FAQ Data ---
const faqData = [
  {
    q: "Cât de repede mă pot programa?",
    a: "În general, avem nevoie de un avans de 2-4 săptămâni pentru proiecte mari (Sleeve, Spate, Masterpiece). Pentru tatuaje mici (Fine Line, Minimalist) sau sesiuni de Piercing, putem găsi locuri mult mai rapid, uneori chiar în aceeași săptămână, în funcție de anulări."
  },
  {
    q: "Cât de tare doare?",
    a: "Fiecare persoană are o toleranță diferită la durere. Zonele cu mai multă grăsime și mușchi dor mai puțin, în timp ce zonele osoase (coaste, genunchi, coloană) sunt mai sensibile. Noi folosim tehnici blânde (în special pe Fine Line) și asigurăm pauze oricând ai nevoie."
  },
  {
    q: "Ce fac înainte de programare?",
    a: "Odihnește-te bine. Este esențial să mănânci consistent înainte de a veni la studio și să fii hidratat(ă). Nu consuma alcool sau droguri cu 24-48 de ore înainte – acestea subțiază sângele și pot afecta negativ vindecarea."
  },
  {
    q: "Pot veni cu însoțitor?",
    a: "Pentru a menține un mediu calm, concentrat și perfect steril, rugăm clienții să vină neînsoțiți. Studioul nostru are un spațiu de așteptare limitat, iar prezența prietenilor poate distrage atât artistul, cât și pe tine."
  },
  {
    q: "Cum îmi îngrijesc tatuajul proaspăt?",
    a: "La finalul ședinței vei primi instrucțiuni detaliate direct de la noi (și o folie de protecție specială). Esențial: menține tatuajul curat, nu te scărpina și aplică o cremă specială doar în strat foarte subțire."
  }
];

const ServicesPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1); // Default open first one
  const [activeTabMap, setActiveTabMap] = useState<Record<number, string>>({});
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleSection = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleTabChange = (serviceId: number, tabId: string) => {
    setActiveTabMap(prev => ({ ...prev, [serviceId]: tabId }));
  };

  // Helper to resolve the currently active tab or default to first
  const getActiveTab = (service: ServiceData) => {
    if (!service.tabs || service.tabs.length === 0) return null;
    const activeId = activeTabMap[service.id] || service.tabs[0].id;
    return service.tabs.find(t => t.id === activeId) || service.tabs[0];
  };

  return (
    <div className="pt-24 min-h-screen bg-dark-bg text-off-white pb-20 overflow-x-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in" style={{ animationDuration: '0.6s' }}>
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white mb-4">Meniul <span className="text-neon-yellow">Nostru</span></h1>
          <p className="text-light-gray max-w-xl mx-auto text-sm md:text-base leading-relaxed opacity-80">Tarife transparente. Calitate premium garantată pentru fiecare procedură. Alege serviciul dorit pentru detalii.</p>
        </div>

        <div className="space-y-5">
          {services.map((service, index) => {
            const isOpen = expandedId === service.id;
            const activeTab = getActiveTab(service);

            // Determine content to display based on whether tabs exist
            const displayIntro = activeTab?.introText || service.introText;
            const displayPricing = activeTab?.pricing || service.pricing;
            const displayFeatures = activeTab?.features; // Features usually come from tabs like in Piercing
            const displayPolicy = service.policy;
            const displayFullDesc = service.fullDescription;

            return (
              <div
                key={service.id}
                className={`group rounded-2xl border transition-all duration-500 overflow-hidden animate-fade-in ${isOpen ? 'bg-white/5 border-neon-yellow/40 shadow-[0_0_30px_rgba(254,234,154,0.1)]' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleSection(service.id)}
                  className="p-6 md:p-8 flex items-center justify-between cursor-pointer select-none"
                >
                  <div className="flex items-center gap-5 md:gap-8">
                    <div className={`p-3.5 md:p-5 rounded-2xl transition-all duration-500 ${isOpen ? 'bg-neon-yellow text-dark-bg scale-110 shadow-[0_0_15px_rgba(254,234,154,0.4)]' : 'bg-white/5 text-light-gray group-hover:text-white group-hover:bg-white/10'}`}>
                      {service.icon}
                    </div>
                    <div>
                      <h3 className={`text-xl md:text-2xl font-black uppercase tracking-wide transition-colors duration-300 ${isOpen ? 'text-white' : 'text-off-white/80'}`}>{service.title}</h3>
                      <p className="text-[10px] md:text-xs text-light-gray/60 font-bold tracking-[0.25em] uppercase mt-1.5">{service.shortDescription.split('.')[0]}.</p>
                    </div>
                  </div>

                  <div className={`transform transition-all duration-500 ${isOpen ? 'rotate-180 text-neon-yellow' : 'text-light-gray/30 group-hover:text-light-gray/60'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>

                {/* Accordion Body */}
                <div className={`transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'max-h-[2500px] opacity-100' : 'max-h-0 opacity-0 invisible overflow-hidden'}`}>
                  <div className="p-6 md:p-10 pt-0 border-t border-white/5 mt-2 bg-gradient-to-b from-white/[0.03] to-transparent">

                    {/* TABS (If applicable) */}
                    {service.tabs && (
                      <div className="flex flex-wrap gap-2 mb-8 mt-6">
                        {service.tabs.map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => handleTabChange(service.id, tab.id)}
                            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${activeTab?.id === tab.id ? 'bg-neon-yellow text-dark-bg shadow-md' : 'bg-white/5 text-light-gray hover:bg-white/10'}`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* INTRO / DESCRIPTION */}
                    <div className="mb-10 mt-6">
                      {displayIntro && <p className="text-white text-base md:text-lg font-medium leading-relaxed border-l-4 border-neon-yellow pl-6">{displayIntro}</p>}
                      {displayFullDesc && <p className="mt-4 text-light-gray text-sm md:text-base leading-relaxed">{displayFullDesc}</p>}
                    </div>

                    {/* FEATURES (Specific to Piercing or others) */}
                    {displayFeatures && (
                      <div className="mb-12 space-y-6">
                        {displayFeatures.map((section, idx) => (
                          <div key={idx} className="bg-white/5 p-5 md:p-6 rounded-xl border border-white/5 hover:border-neon-yellow/20 transition-colors">
                            <h4 className="text-lg font-bold text-neon-yellow mb-3">{section.title}</h4>
                            {section.description && <p className="text-white mb-4 italic text-sm">{section.description}</p>}
                            {section.items && (
                              <ul className="space-y-3">
                                {section.items.map((item, i) => (
                                  <li key={i} className="flex flex-col md:flex-row md:items-start gap-1 md:gap-2 text-sm md:text-base">
                                    {item.title && <span className="font-bold text-white whitespace-nowrap">{item.title}:</span>}
                                    <span className="text-light-gray">{item.text}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {section.footer && <p className="mt-4 text-white/80 text-xs md:text-sm border-t border-white/10 pt-3">{section.footer}</p>}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* PRICING */}
                    {displayPricing && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10">
                        {displayPricing.map((category, idx) => (
                          <div key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                            <h4 className="text-neon-yellow font-black uppercase tracking-[0.2em] text-[11px] mb-6 flex items-center gap-2.5">
                              <div className="w-2 h-2 rounded-full bg-neon-yellow shadow-[0_0_8px_#FEEA9A]"></div>
                              {category.title}
                            </h4>
                            <ul className="space-y-4">
                              {category.items.map((item, i) => (
                                <li key={i} className="flex items-baseline justify-between group/item">
                                  <span className="text-off-white font-semibold text-sm md:text-base group-hover/item:text-white transition-colors">{item.label}</span>
                                  <span className="flex-grow border-b border-white/10 mx-3 relative -top-1 opacity-20 group-hover/item:opacity-60 transition-all"></span>
                                  <span className="text-white font-black text-sm md:text-base whitespace-nowrap bg-white/5 px-2.5 py-1 rounded-md">{item.value}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* POLICY (Specific to Tattoos) */}
                    {displayPolicy && (
                      <div className="mb-12 p-6 md:p-8 rounded-xl bg-gradient-to-br from-neon-yellow/10 to-transparent border border-neon-yellow/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-neon-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {displayPolicy.title}
                        </h4>
                        <div className="space-y-2 text-light-gray text-sm leading-relaxed relative z-10">
                          {displayPolicy.content.map((line, i) => (<p key={i} className={line.match(/^\d\./) ? "pl-4 text-white/90" : ""}>{line}</p>))}
                        </div>
                        {displayPolicy.important && <p className="mt-4 text-neon-yellow/90 text-sm italic border-t border-white/10 pt-4 relative z-10">{displayPolicy.important}</p>}
                        {displayPolicy.closing && <p className="mt-6 text-white font-bold text-center relative z-10">{displayPolicy.closing}</p>}
                      </div>
                    )}

                    {/* FOOTER CTA */}
                    <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-3 text-light-gray/60 italic text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Prețurile sunt orientative și pot varia.
                      </div>
                      <button
                        onClick={() => openBooking()}
                        className="w-full md:w-auto neon-button px-10 py-4 rounded-xl font-black text-xs md:text-sm uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(254,234,154,0.15)] flex items-center justify-center gap-3 group"
                        style={{ '--neon-color': service.color } as React.CSSProperties}
                      >
                        Programează o ședință
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- FAQ SECTION --- */}
        <div className="mt-24 max-w-4xl mx-auto px-4 md:px-0">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-5xl font-black text-off-white">Întrebări Frecvente</h2>
            <p className="mt-4 text-light-gray text-lg">
              Tot ce trebuie să știi înainte de prima ta ședință la Madiny Tattoo.
            </p>
          </div>

          <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
            {faqData.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-xl transition-all duration-300 overflow-hidden ${isOpen ? 'bg-white/10 border-neon-yellow/50 shadow-[0_0_20px_rgba(254,234,154,0.1)]' : 'bg-black/40 border-white/10 hover:border-white/20'}`}
                >
                  <button
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                  >
                    <span className={`font-bold text-lg md:text-xl transition-colors pr-8 ${isOpen ? 'text-neon-yellow' : 'text-white'}`}>
                      {faq.q}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`flex-shrink-0 h-6 w-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-neon-yellow' : 'text-light-gray'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    className={`px-6 transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
                  >
                    <p className="text-light-gray text-sm md:text-base leading-relaxed border-t border-white/10 pt-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;
