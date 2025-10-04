import React from 'react';
import type { Contact } from '../types';

const contacts: Contact[] = [
    { name: 'Student Co-ordinators', role: '' },
    { name: 'Dr. B.Vijaya Ramnath', role: 'HOD/Mech Society Captain' },
    { name: 'Dr. P. Maheshwari', role: 'Society Advisor' },
    { name: 'Dr. J. Raja & Dr. K. Palanikumar', role: 'Campus 1 & Campus 2 Principal' },
    { name: 'Dr. Sai Prakash Leo Muthu', role: 'Chairman & CEO Sairam Institution' }
];

const ContactCard: React.FC<{ contact: Contact }> = ({ contact }) => (
    <div className="text-center px-4">
        <h3 className="text-white font-bold text-sm md:text-base">{contact.name}</h3>
        {contact.role && <p className="text-cyan-400 text-xs md:text-sm">{contact.role}</p>}
    </div>
);

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900/70 backdrop-blur-sm border-t border-cyan-500/30 py-6 px-4 mt-20">
      <div className="max-w-7xl mx-auto flex items-center justify-center flex-wrap gap-y-4">
        {contacts.map((contact, index) => (
          <React.Fragment key={index}>
            <ContactCard contact={contact} />
            {index < contacts.length - 1 && (
              <div className="h-12 w-px bg-slate-700 hidden md:block" />
            )}
          </React.Fragment>
        ))}
      </div>
       <div className="max-w-6xl mx-auto text-center mt-8 pt-6 border-t border-slate-800">
          <div className="text-slate-500 text-xs">
            © 2025 Sri Sairam Engineering College. All rights reserved.
          </div>
        </div>
    </footer>
  );
};

export default Footer;
