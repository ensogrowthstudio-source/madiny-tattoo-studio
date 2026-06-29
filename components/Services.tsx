
import React, { useState, useEffect, useRef } from 'react';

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
  delay: number;
}

const servicesList: ServiceData[] = [
  {
    id: 1,
    title: "Linii Fine, Povești Mari",
    shortDescription: "Specialitatea casei. Detalii delicate și designuri minimaliste sau complexe, executate cu precizie de chirurg.",
    introText: "Detalii suplimentare și tarife precise disponibile direct de la tatuator. Contactează-ne pentru informații complete!",
    pricing: [
      {
        title: "Alb/Negru",
        items: [
          { label: "Mic (1-5cm)", value: "400 RON" },
          { label: "Mediu (6-9cm)", value: "500-800 RON" },
          { label: "Mare (10-15cm)", value: "900-1400 RON" }
        ]
      },
      {
        title: "Color",
        items: [
          { label: "Mic (1-4cm)", value: "500 RON" },
          { label: "Mediu (5-9cm)", value: "600-1000 RON" },
          { label: "Mare (10-15cm)", value: "1100-1600 RON" }
        ]
      },
      {
        title: "Contur",
        items: [
          { label: "Mic (1-4cm)", value: "300 RON" },
          { label: "Mediu (4-9cm)", value: "400-600 RON" },
          { label: "Mare (10-15cm)", value: "700-900 RON" }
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
          { label: "15 cm", value: "2000 lei" }
        ]
      }
    ],
    policy: {
      title: "Politica de avans",
      content: [
        "Avans necesar: 100 - 400 RON în funcție de complexitate.",
        "Avansul este nereturnabil dacă nu anunțați cu 48h înainte."
      ],
      important: "Reprogramarea este gratuită dacă ne anunțați în timp util.",
      closing: "Mulțumim pentru înțelegere!"
    },
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>,
    color: "#FAFAD2",
    delay: 0
  },
  {
    id: 2,
    title: "A Doua Șansă (Laser Removal)",
    shortDescription: "Ai un tatuaj de care vrei să scapi? Îl facem să dispară ca prin minune. Sigur și eficient.",
    introText: "Tarife competitive pentru eliminarea tatuajelor cu laser.",
    pricing: [
      {
        title: "Prețuri Orientative",
        items: [
          { label: "Sprâncene", value: "300 RON" },
          { label: "Mic (< 5 cm²)", value: "150 RON" },
          { label: "Mediu (20-30 cm²)", value: "300 RON" }
        ]
      }
    ],
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    color: "#FAFAD2",
    delay: 150
  },
  {
    id: 3,
    title: "Micropigmentare si Piercing",
    shortDescription: "Găuri precise și machiaj semi-permanent. Igienă maximă și materiale premium.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4" /></svg>,
    color: "#FAFAD2",
    delay: 300,
    tabs: [
      {
        id: "micropigmentare",
        label: "Micropigmentare",
        introText: "Sprâncene și buze perfect conturate.",
        pricing: [
          {
            title: "General",
            items: [{ label: "Buze / Sprâncene", value: "800 RON" }, { label: "Retuș", value: "200 RON" }]
          }
        ]
      },
      {
        id: "piercing",
        label: "Piercing",
        introText: "Realizate cu profesionalism. Titan pur.",
        features: [
          {
            title: "Piercing: 200 RON",
            description: "Include manoperă + bijuterie sterilă din titan.",
            items: [
              { title: "Material", text: "Titan pur (Hipoalergenic)" },
              { title: "Vindecare", text: "Rapidă și fără complicații" }
            ]
          }
        ]
      }
    ]
  }
];

const ServiceCard: React.FC<{
  service: ServiceData;
  isActive: boolean;
  onClick: () => void;
  positionStyles: React.CSSProperties;
  cardClasses: string;
}> = ({ service, isActive, onClick, positionStyles, cardClasses }) => (
  <div
    onClick={(e) => {
      // Only trigger click if not part of a drag interaction
      onClick();
    }}
    style={{
      ...positionStyles,
      '--neon-color': service.color
    } as React.CSSProperties}
    className={`absolute top-0 left-1/2 w-[280px] md:w-[350px] bg-card-bg p-8 rounded-2xl transition-all duration-500 ease-out flex flex-col h-[420px] md:h-[450px] select-none ${cardClasses} ${isActive ? 'cursor-grab active:cursor-grabbing z-30 shadow-[0_0_40px_-10px_rgba(240,214,136,0.2)] border-2 border-[var(--neon-color)]' : 'cursor-pointer z-20 border border-white/5 hover:border-[var(--neon-color)] hover:z-25'}`}
  >
    <div className={`text-[var(--neon-color)] mb-6 transition-transform duration-500 ${isActive ? 'scale-110' : 'scale-100'}`}>{service.icon}</div>
    <h3 className={`text-2xl font-bold text-off-white mb-4 transition-colors duration-300 ${isActive ? 'text-white' : 'text-off-white/80'}`}>{service.title}</h3>
    <p className={`text-light-gray leading-relaxed flex-grow transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-70 line-clamp-4'}`}>{service.shortDescription}</p>

    <div className={`mt-6 text-sm font-bold text-[var(--neon-color)] uppercase tracking-wider flex items-center gap-2 transition-all duration-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      Vezi detalii <span className="text-lg">&rarr;</span>
    </div>

    {/* Dark Overlay for inactive cards */}
    {!isActive && <div className="absolute inset-0 bg-black/60 rounded-2xl z-20 transition-opacity duration-500 hover:opacity-40"></div>}
  </div>
);

const ServiceModal: React.FC<{ service: ServiceData; onClose: () => void }> = ({ service, onClose }) => {
  const [activeTabId, setActiveTabId] = useState<string | null>(null);

  useEffect(() => {
    if (service?.tabs && service.tabs.length > 0) {
      setActiveTabId(service.tabs[0].id);
    } else {
      setActiveTabId(null);
    }
  }, [service]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const currentTab = service.tabs?.find(tab => tab.id === activeTabId);
  const displayIntro = currentTab?.introText || service.introText;
  const displayPricing = currentTab?.pricing || service.pricing;
  const displayFeatures = currentTab?.features;
  const displayPolicy = service.policy;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md animate-fade-in" onClick={onClose}></div>

      <div
        className="relative w-full h-full md:max-w-4xl md:h-auto md:max-h-[90vh] bg-card-bg md:rounded-2xl border-0 md:border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-fade-in"
        style={{ animationDuration: '0.3s' }}
      >
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/5 bg-card-bg z-10 shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <div className="p-2 rounded-full bg-neon-yellow/10 text-neon-yellow shrink-0">
              {React.cloneElement(service.icon as React.ReactElement<any>, { className: "h-6 w-6" })}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white truncate">{service.title}</h3>
          </div>
          <button onClick={onClose} className="ml-4 p-3 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors shrink-0">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar">
          {service.tabs && (
            <div className="flex justify-center mb-10">
              <div className="bg-black/60 p-1.5 rounded-full border border-white/10 flex">
                {service.tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTabId(tab.id)} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 uppercase tracking-wide ${activeTabId === tab.id ? 'bg-neon-yellow text-dark-bg' : 'text-light-gray hover:text-white'}`}>{tab.label}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-10 space-y-4">
            {displayIntro && <p className="text-white text-lg md:text-xl font-light leading-relaxed">{displayIntro}</p>}
          </div>

          {displayFeatures && (
            <div className="mb-10 grid gap-6">
              {displayFeatures.map((section, idx) => (
                <div key={idx} className="bg-white/5 p-6 rounded-xl border border-white/5">
                  <h4 className="text-lg font-bold text-neon-yellow mb-2">{section.title}</h4>
                  <p className="text-white text-sm opacity-80 mb-4">{section.description}</p>
                  <ul className="space-y-2">
                    {section.items?.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm text-light-gray"><span className="text-neon-yellow">•</span> {item.title && <strong className="text-white">{item.title}: </strong>}{item.text}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {displayPricing && (
            <div className="mb-10">
              <h4 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-6">Tarife</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {displayPricing.map((category, idx) => (
                  <div key={idx} className="bg-white/[0.03] p-6 rounded-xl border border-white/5">
                    <h5 className="text-neon-yellow font-bold mb-4 text-sm uppercase">{category.title}</h5>
                    <ul className="space-y-3">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex justify-between text-sm">
                          <span className="text-light-gray">{item.label}</span>
                          <span className="text-white font-bold">{item.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {displayPolicy && (
            <div className="bg-gradient-to-r from-neon-yellow/10 to-transparent p-6 rounded-xl border-l-4 border-neon-yellow">
              <h4 className="font-bold text-white mb-2">{displayPolicy.title}</h4>
              <ul className="text-sm text-light-gray space-y-1 list-disc pl-4">
                {displayPolicy.content.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}

          <div className="mt-10 text-center">
            <button onClick={onClose} className="text-white/50 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors">Închide fereastra</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Dragging State
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // --- NAVIGATION LOGIC ---
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + servicesList.length) % servicesList.length);
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % servicesList.length);
  };

  const handleCardClick = (index: number) => {
    if (isDragging) return;
    if (index === activeIndex) setSelectedService(servicesList[index]);
    else setActiveIndex(index);
  };

  // --- UNIFIED TOUCH & MOUSE HANDLERS ---
  const handleStart = (clientX: number) => {
    setIsDragging(false); // Reset drag status
    setStartX(clientX);
  };

  const handleEnd = (clientX: number) => {
    const diff = startX - clientX;
    if (Math.abs(diff) > 30) { // Reduced threshold for easier swipe
      setIsDragging(true);
      if (diff > 0) handleNext();
      else handlePrev();
    }
    setTimeout(() => setIsDragging(false), 100);
  };

  return (
    <section id="servicii" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-24">
          <h2 data-aos="fade-up" className="text-4xl md:text-6xl font-black text-off-white uppercase tracking-tight">Servicii</h2>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-6 text-lg text-light-gray font-light">
            Swipe, Drag sau Click pentru detalii.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative h-[480px] md:h-[550px] w-full max-w-[1200px] mx-auto flex items-center justify-center overflow-visible perspective-1000 cursor-grab active:cursor-grabbing touch-pan-y"
          onMouseDown={(e) => handleStart(e.clientX)}
          onMouseUp={(e) => handleEnd(e.clientX)}
          onMouseLeave={() => setIsDragging(false)}
          onTouchStart={(e) => handleStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleEnd(e.changedTouches[0].clientX)}
        >
          {servicesList.map((service, index) => {
            // Shortest path logic for circular carousel
            const len = servicesList.length;
            let position = (index - activeIndex) % len;
            if (position < 0) position += len;
            if (position > len / 2) position -= len;
            // Result: 0 (Center), 1 (Right), -1 (Left) for 3 items.

            let isActive = position === 0;
            let positionStyle: React.CSSProperties = {};

            // Adjusted offsets for better mobile visibility
            const mobileOffset = '290px';
            const desktopOffset = '380px';
            const offset = isMobile ? '85%' : desktopOffset;

            if (isActive) {
              positionStyle = {
                transform: 'translateX(-50%) scale(1)',
                zIndex: 30,
                opacity: 1
              };
            } else if (position === 1) { // Right
              positionStyle = {
                transform: `translateX(calc(-50% + ${offset})) scale(0.85)`,
                zIndex: 20,
                opacity: 0.6
              };
            } else if (position === -1) { // Left
              positionStyle = {
                transform: `translateX(calc(-50% - ${offset})) scale(0.85)`,
                zIndex: 20,
                opacity: 0.6
              };
            } else {
              positionStyle = {
                transform: 'translateX(-50%) scale(0.5)',
                zIndex: 0,
                opacity: 0,
                pointerEvents: 'none'
              };
            }

            return (
              <ServiceCard
                key={service.id}
                service={service}
                isActive={isActive}
                onClick={() => handleCardClick(index)}
                positionStyles={positionStyle}
                cardClasses="transition-all duration-500 ease-out origin-center shadow-2xl"
              />
            );
          })}


        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 md:mt-12 gap-4">
          {servicesList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => { setActiveIndex(idx); }}
              className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-10 bg-neon-yellow shadow-[0_0_10px_#FEEA9A]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}
    </section>
  );
};

export default Services;
