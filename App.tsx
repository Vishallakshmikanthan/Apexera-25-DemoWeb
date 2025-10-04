import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Background from './components/Background';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import RegistrationSection from './components/RegistrationSection';
import Footer from './components/Footer';
import type { SectionVisibility } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<SectionVisibility>({});

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);

    const sections = ['home', 'about', 'events', 'registration'];
    const newVisibility: SectionVisibility = {};
    let currentSection = 'home';

    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId);
      if (element) {
        const rect = element.getBoundingClientRect();
        newVisibility[sectionId] = rect.top < window.innerHeight * 0.75;
        
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          currentSection = sectionId;
        }
      }
    });

    setIsVisible(newVisibility);
    setActiveSection(currentSection);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#010413] text-white min-h-screen overflow-x-hidden font-sans">
      <Background />
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />
      <main>
        <HeroSection scrollY={scrollY} scrollToSection={scrollToSection} />
        <AboutSection isVisible={!!isVisible.about} />
        <EventsSection isVisible={!!isVisible.events} />
        <RegistrationSection isVisible={!!isVisible.registration} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
