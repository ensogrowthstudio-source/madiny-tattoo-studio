
import React from 'react';

interface LogoSvgProps {
  className?: string;
}

const LogoSvg: React.FC<LogoSvgProps> = ({ className }) => {
  // Single line paths for "MADINY" and "TATTOO"
  
  const pathData = `
    M113,100 L113,40 L138,80 L163,40 L163,100
    M188,100 L213,40 L238,100 M198,80 L228,80
    M263,100 L263,40 L288,40 Q313,40 313,70 Q313,100 288,100 Z
    M338,40 L338,100
    M363,100 L363,40 L413,100 L413,40
    M438,40 L463,75 L488,40 M463,75 L463,100

    M125,200 L125,140 M105,140 L145,140
    M165,200 L190,140 L215,200 M175,180 L205,180
    M255,200 L255,140 M235,140 L275,140
    M315,200 L315,140 M295,140 L335,140
    M385,140 A30,30 0 1,1 385,200 A30,30 0 1,1 385,140
    M465,140 A30,30 0 1,1 465,200 A30,30 0 1,1 465,140
  `;

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 600 280"
      className={className}
      aria-label="Madiny Tattoo Logo"
    >
      <defs>
        {/* Main Glow Filter - Reduced intensity for eye comfort */}
        <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
          {/* Reduced stdDeviation from 4/10 to 2/6 to reduce "fuzziness" */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g>
        {/* 1. Outer Neon Glow (Animated Color) */}
        <g className="neon-glow-stroke" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
           <path d={pathData} />
        </g>

        {/* 2. Inner White Tube (Core) */}
        <g fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
           <path d={pathData} />
        </g>
      </g>
    </svg>
  );
};

export default LogoSvg;