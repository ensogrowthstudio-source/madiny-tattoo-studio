
import React from 'react';
import { useBooking } from '../BookingContext';

const MobileStickyBar: React.FC = () => {
  const { openBooking, isBookingOpen } = useBooking();

  const handleBookingClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openBooking();
  };

  // Don't show the sticky bar if the booking modal is open (Focus Mode)
  if (isBookingOpen) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-bg/90 backdrop-blur-md p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] border-t border-white/5 z-50 flex items-center justify-between gap-3">
      <a href="tel:+40700000000" className="flex-shrink-0 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-neon-yellow/20 active:scale-95 transition-all text-neon-yellow" aria-label="Call Now">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>
      <button 
        onClick={handleBookingClick}
        style={{'--neon-color': '#FAFAD2'} as React.CSSProperties} 
        className="neon-button flex-grow text-center px-6 py-3 rounded-xl font-bold text-lg tracking-wide uppercase shadow-[0_0_15px_rgba(254,234,154,0.15)] animate-pulse-glow"
      >
        Programează-te
      </button>
    </div>
  );
};

export default MobileStickyBar;
