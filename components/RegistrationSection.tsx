import React from 'react';
import { QrCodeIcon } from '../assets/qr-code';

interface SectionProps {
  isVisible: boolean;
}

const RegistrationSection: React.FC<SectionProps> = ({ isVisible }) => {
  return (
    <section
      id="registration"
      className={`py-20 px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-cyan-400">
            Registration
          </span>
        </h2>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-green-500/30 rounded-xl p-8 md:p-12">
          <div className="text-5xl font-bold text-green-400 mb-4">FREE FOR ALL</div>
          <p className="text-slate-300 text-lg mb-8">
            Scan the QR code below to register for the events.
          </p>
          <div className="bg-white p-4 md:p-8 rounded-lg inline-block mb-6 shadow-lg shadow-cyan-500/20">
             <QrCodeIcon className="w-48 h-48" />
          </div>
           <p className="text-yellow-400 text-2xl font-bold animate-pulse mb-4">SCAN ME</p>
          <p className="text-slate-400 text-sm">
            Registrations for all events are handled via a single form accessible through the QR code.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;
