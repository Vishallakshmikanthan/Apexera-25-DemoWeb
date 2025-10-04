import React from 'react';
import { IeeeLogo, EpsLogo, SairamLogo, EnsavLogo, SairamInstitutionsLogo } from '../assets/logos';


interface SectionProps {
  isVisible: boolean;
}

const AboutSection: React.FC<SectionProps> = ({ isVisible }) => {
  return (
    <section
      id="about"
      className={`py-20 px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap mb-12">
            <IeeeLogo className="h-10 md:h-12 text-slate-300"/>
            <EpsLogo className="h-10 md:h-12 text-slate-300"/>
            <SairamLogo className="h-10 md:h-12 text-slate-300"/>
            <EnsavLogo className="h-10 md:h-12 text-slate-300"/>
            <SairamInstitutionsLogo className="h-14 md:h-16 text-slate-300"/>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
            About APEXERA '25
          </span>
        </h2>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-8 mb-8">
          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            APEXERA '25, organized by the IEEE Electronic Packaging Society - SEC Student Branch Chapter,
            is a congress focused on sustainable development and innovation. Join us on the journey
            "Towards the summit of Sustainable Era" to blend technology, creativity, and critical thinking
            to address global challenges.
          </p>
          <div className="border-t border-cyan-500/30 pt-6 mt-6">
            <div className="text-cyan-400 font-semibold mb-2">Host Institution</div>
            <div className="text-white text-lg">Sri Sairam Engineering College</div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default AboutSection;
