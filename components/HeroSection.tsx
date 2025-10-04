import React from 'react';
import { ChevronDownIcon } from './icons';
import { QrCodeIcon } from '../assets/qr-code';

interface HeroProps {
  scrollY: number;
  scrollToSection: (id: string) => void;
}

const InfoItem: React.FC<{label: string, value: string, colorClass?: string}> = ({label, value, colorClass = 'text-white'}) => (
    <div className="text-center">
        <div className="text-sm text-cyan-300 mb-1">{label}</div>
        <div className={`font-bold text-lg ${colorClass}`}>{value}</div>
    </div>
);


const HeroSection: React.FC<HeroProps> = ({ scrollY, scrollToSection }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-[#010413] to-[#010413]"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      />
      
      <div className="relative z-10 text-center px-4 w-full max-w-6xl mx-auto">
        <div className="mb-4">
          <p className="text-slate-300 text-sm">SEC STUDENT BRANCH CHAPTER in Associative with</p>
          <h2 className="text-yellow-400 text-xl md:text-2xl font-bold tracking-wider">IEEE ELECTRONIC PACKAGING SOCIETY</h2>
        </div>

        <p className="text-slate-300 mb-6 text-lg">Welcome You All To The</p>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-4 relative inline-block uppercase tracking-widest">
            APEXERA
          <span className="text-yellow-400 ml-2 text-5xl md:text-7xl align-super">'25</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 italic mb-12">
          "Towards the summit of Sustainable Era"
        </p>

        <div className="flex flex-col md:flex-row items-center justify-around gap-8 md:gap-16">
            {/* Day 1 Events */}
            <div className="flex flex-col gap-4 text-left md:text-right">
                <h3 className="text-cyan-400 font-bold text-3xl">DAY 1</h3>
                <p className="text-xl font-semibold">TECHTANGLE</p>
                <p className="text-xl font-semibold">MIND</p>
                <p className="text-xl font-semibold">CONVERGE</p>
            </div>

            {/* Center Info */}
            <div className="flex flex-col items-center gap-4 p-6 border-2 border-cyan-500/50 bg-slate-900/50 rounded-xl backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-4">
                    <InfoItem label="Date & Time" value="TBA" />
                    <InfoItem label="Venue" value="TBA" />
                    <InfoItem label="Cash Prize" value="UPTO ₹ TBA" colorClass="text-yellow-400" />
                    <InfoItem label="Registration" value="FREE!" colorClass="text-green-400" />
                </div>
                <div className="p-2 bg-white rounded-lg">
                    <QrCodeIcon className="w-24 h-24" />
                </div>
                <button onClick={() => scrollToSection('registration')} className="text-yellow-400 font-bold animate-pulse">SCAN ME</button>
            </div>

            {/* Day 2 Events */}
            <div className="flex flex-col gap-4 text-left">
                <h3 className="text-cyan-400 font-bold text-3xl">DAY 2</h3>
                <p className="text-xl font-semibold">ALGOARENA</p>
                <p className="text-xl font-semibold">INNOVISION</p>
                <p className="text-xl font-semibold">WORD WARRIORS</p>
            </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => scrollToSection('about')}>
          <ChevronDownIcon className="w-8 h-8 text-cyan-400 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
