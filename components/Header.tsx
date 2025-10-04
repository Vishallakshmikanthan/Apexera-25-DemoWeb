import React from 'react';

interface HeaderProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const Logo: React.FC = () => (
    <div className="flex items-center justify-center w-12 h-12 bg-slate-900 rounded-lg relative border-2 border-cyan-500/50">
        <span className="font-bold text-2xl text-white">A</span>
        <svg className="absolute w-full h-full text-cyan-400" viewBox="0 0 48 48">
            <path d="M14 34 L34 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
    </div>
);


const Header: React.FC<HeaderProps> = ({ activeSection, scrollToSection }) => {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Logo />
            <div>
              <div className="text-lg font-bold text-cyan-400">APEXERA '25</div>
              <div className="text-xs text-slate-400">IEEE EPS - SEC</div>
            </div>
          </div>
          <div className="hidden md:flex space-x-1">
            {['home', 'about', 'events', 'registration', 'contact'].map(section => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`relative px-4 py-2 rounded-lg transition-colors duration-300 ${
                  activeSection === section
                    ? 'text-cyan-400'
                    : 'text-slate-300 hover:text-cyan-400'
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
                {activeSection === section && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-yellow-400 rounded-full"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
