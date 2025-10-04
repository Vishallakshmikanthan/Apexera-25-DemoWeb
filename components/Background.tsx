import React from 'react';

const Lightning = () => (
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
            <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <path d="M-100 200 C 100 100, 300 300, 500 200 S 800 100, 1000 200 S 1300 300, 1500 200 S 1800 100, 2000 200" stroke="#FFD700" strokeWidth="1" fill="none" opacity="0.4" filter="url(#glow)">
            <animate attributeName="d" values="M-100 200 C 100 100, 300 300, 500 200 S 800 100, 1000 200 S 1300 300, 1500 200 S 1800 100, 2000 200; M-100 200 C 100 150, 300 250, 500 200 S 800 150, 1000 200 S 1300 250, 1500 200 S 1800 150, 2000 200; M-100 200 C 100 100, 300 300, 500 200 S 800 100, 1000 200 S 1300 300, 1500 200 S 1800 100, 2000 200" dur="8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;0.5;0.2" dur="6s" repeatCount="indefinite" />
        </path>
         <path d="M2000 500 C 1800 600, 1600 400, 1400 500 S 1100 600, 900 500 S 600 400, 400 500 S 100 600, -100 500" stroke="#FFD700" strokeWidth="1" fill="none" opacity="0.4" filter="url(#glow)">
            <animate attributeName="d" values="M2000 500 C 1800 600, 1600 400, 1400 500 S 1100 600, 900 500 S 600 400, 400 500 S 100 600, -100 500; M2000 500 C 1800 550, 1600 450, 1400 500 S 1100 550, 900 500 S 600 450, 400 500 S 100 550, -100 500; M2000 500 C 1800 600, 1600 400, 1400 500 S 1100 600, 900 500 S 600 400, 400 500 S 100 600, -100 500" dur="10s" repeatCount="indefinite" />
             <animate attributeName="opacity" values="0.4;0.1;0.4" dur="7s" repeatCount="indefinite" />
        </path>
    </svg>
)


const CircuitBackground = () => (
  <div className="fixed inset-0 opacity-20 pointer-events-none overflow-hidden">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M0 10h20M10 0v20M20 10h20M30 0v20M40 10h20M50 0v20M60 10h20M70 0v20M80 10h20M90 0v20" stroke="#00aaff" strokeWidth="0.2" fill="none" />
           <path d="M10 10 C 20 10, 10 20, 20 20 M30 10 C 20 10, 30 20, 20 20 M30 30 C 20 30, 30 20, 20 20"  stroke="#00aaff" strokeWidth="0.2" fill="none"/>
           <circle cx="10" cy="10" r="1" fill="#00aaff" />
           <circle cx="30" cy="10" r="1" fill="#00aaff" />
           <circle cx="50" cy="10" r="1" fill="#00aaff" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  </div>
);

const DataParticlesBackground = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
    {[...Array(30)].map((_, i) => {
      const size = Math.random() * 2 + 1;
      const left = Math.random() * 100;
      const animationDuration = Math.random() * 20 + 15;
      const animationDelay = Math.random() * 10;

      return (
        <div
          key={i}
          className="absolute bg-cyan-400 rounded-full"
          style={{
            left: `${left}%`,
            bottom: '-20px',
            width: `${size}px`,
            height: `${size}px`,
            animation: `float-particle ${animationDuration}s linear ${animationDelay}s infinite`,
          }}
        />
      );
    })}
    <style>{`
        @keyframes float-particle {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh);
            opacity: 0;
          }
        }
    `}</style>
  </div>
);


const Background: React.FC = () => {
    return (
        <div className="fixed inset-0 -z-10">
            <CircuitBackground />
            <Lightning />
            <DataParticlesBackground />
        </div>
    );
};

export default Background;
