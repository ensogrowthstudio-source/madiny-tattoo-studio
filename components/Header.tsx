
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LogoSvg from './LogoSvg';
import { useBooking } from '../BookingContext';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openBooking } = useBooking();

  const isHome = location.pathname === '/';

  const navLinks = [
    { to: '/', text: 'Acasă' },
    { to: '/artist', text: 'Artist' },
    { to: '/servicii', text: 'Servicii' },
    { to: '/studio', text: 'Studio' },
    { to: '/contact', text: 'Contact' },   // Redirect Contact to Contact Page
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (target: string) => {
    setIsMenuOpen(false);

    if (target === 'booking') {
      openBooking();
    } else if (target.startsWith('section:')) {
      const sectionId = target.split(':')[1];
      // If it's a legacy section link (except contact/booking), handle scroll
      if (isHome) {
        const elem = document.getElementById(sectionId);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const elem = document.getElementById(sectionId);
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    } else {
      navigate(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-bg/90 shadow-lg shadow-neon-yellow/10 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex-shrink-0" onClick={() => window.scrollTo(0, 0)}>
            <LogoSvg className="h-10 md:h-12 w-auto transition-transform duration-300 hover:scale-105" />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <button
                key={`${link.text}-${index}`}
                onClick={() => handleNavigation(link.to)}
                className="text-off-white hover:text-neon-yellow transition-colors duration-300 font-medium tracking-wider bg-transparent border-none cursor-pointer"
              >
                {link.text}
              </button>
            ))}
            <button onClick={() => openBooking()} style={{ '--neon-color': '#FAFAD2' } as React.CSSProperties} className="neon-button px-6 py-2 rounded-md font-bold">Programează-te</button>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-off-white focus:outline-none" aria-label="Toggle menu">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
              </svg>
            </button>
          </div>
        </div>

        <div className={`md:hidden mt-4 transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <nav className="flex flex-col space-y-2 items-center bg-dark-bg/90 backdrop-blur-sm rounded-lg shadow-lg p-4">
            {navLinks.map((link, index) => (
              <button
                key={`${link.text}-${index}`}
                onClick={() => handleNavigation(link.to)}
                className="text-off-white hover:text-neon-yellow transition-colors duration-300 font-medium py-3 w-full text-center text-lg bg-transparent border-none"
              >
                {link.text}
              </button>
            ))}
            <button onClick={() => handleNavigation('booking')} style={{ '--neon-color': '#FAFAD2' } as React.CSSProperties} className="w-full mt-2 text-center neon-button px-6 py-3 rounded-md font-bold">Programează-te</button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
