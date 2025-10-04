import React, { useEffect, useRef, useState } from 'react';
import { events, sdgColors } from '../constants';
import type { Event } from '../types';

interface SectionProps {
  isVisible: boolean;
}

const MatlabVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <path d="M20 150 C 60 50, 100 180, 180 80" stroke="#FFD700" strokeWidth="2" fill="none" strokeDasharray="5" opacity="0.8">
        <animate attributeName="stroke-dashoffset" values="10;0;10" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M20 120 L 50 100 L 80 130 L 110 90 L 140 110 L 180 70" stroke="#00FFFF" strokeWidth="2" fill="none" opacity="0.6"/>
      {/* FIX: Replaced invalid 'delay' attribute with 'begin' for SVG animate element. */}
      {[20, 50, 80, 110, 140, 180].map((x,i) => <circle key={i} cx={x} cy={[120,100,130,90,110,70][i]} r="3" fill="#00FFFF"><animate attributeName="r" values="3;5;3" dur="2s" begin={`${i*0.2}s`} repeatCount="indefinite" /></circle>)}
      <text x="100" y="180" textAnchor="middle" fill="#00FFFF" fontSize="14" fontFamily="monospace">analyze(data)</text>
    </svg>
);

const AiVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* FIX: Replaced invalid 'delay' attribute with 'begin' for SVG animate element. */}
        {[...Array(5)].map((_, i) => <circle key={i} cx="40" cy={40 + i * 30} r="5" fill="#667eea"><animate attributeName="r" values="5;7;5" dur="3s" begin={`${i*0.15}s`} repeatCount="indefinite" /></circle>)}
        {/* FIX: Replaced invalid 'delay' attribute with 'begin' for SVG animate element. */}
        {[...Array(4)].map((_, i) => <circle key={i} cx="100" cy={55 + i * 30} r="6" fill="#00FFFF"><animate attributeName="r" values="6;4;6" dur="2.5s" begin={`${i*0.1}s`} repeatCount="indefinite" /></circle>)}
        {/* FIX: Replaced invalid 'delay' attribute with 'begin' for SVG animate element. */}
        {[...Array(5)].map((_, i) => <circle key={i} cx="160" cy={40 + i * 30} r="5" fill="#FFD700"><animate attributeName="r" values="5;7;5" dur="3s" begin={`${0.2 + i*0.15}s`} repeatCount="indefinite" /></circle>)}
        {/* FIX: Replaced forEach with map to return a valid ReactNode. */}
        {[...Array(5)].map((_, i) => [...Array(4)].map((_, j) => <line key={`${i}-${j}`} x1="40" y1={40 + i * 30} x2="100" y2={55 + j * 30} stroke="#00FFFF" strokeWidth="0.5" opacity="0.3" />))}
        {/* FIX: Replaced forEach with map to return a valid ReactNode. */}
        {[...Array(4)].map((_, i) => [...Array(5)].map((_, j) => <line key={`${i}-${j}`} x1="100" y1={55 + i * 30} x2="160" y2={40 + j * 30} stroke="#FFD700" strokeWidth="0.5" opacity="0.3" />))}
    </svg>
);

const PanelVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <path d="M 50 100 C 70 80, 130 80, 150 100" stroke="#f093fb" strokeWidth="2" fill="none">
        <animate attributeName="stroke-dasharray" values="0 100; 50 50; 100 0" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M 150 100 C 130 120, 70 120, 50 100" stroke="#00FFFF" strokeWidth="2" fill="none">
        <animate attributeName="stroke-dasharray" values="100 0; 50 50; 0 100" dur="4s" repeatCount="indefinite" />
      </path>
      <circle cx="40" cy="100" r="10" fill="#f093fb"><animateTransform attributeName="transform" type="translate" values="0 0; 0 -5; 0 0" dur="2s" repeatCount="indefinite" /></circle>
      <circle cx="160" cy="100" r="10" fill="#00FFFF"><animateTransform attributeName="transform" type="translate" values="0 0; 0 5; 0 0" dur="2s" repeatCount="indefinite" /></circle>
      <circle cx="100" cy="60" r="8" fill="#FFD700" />
    </svg>
);

const CodingVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full" fontFamily="monospace" fontSize="12" fill="#4facfe">
        <text x="30" y="70">{'>'}<tspan id="line1"></tspan></text>
        <rect x="30" y="80" width="140" height="2" fill="#22c55e" opacity="0.6">
            <animate attributeName="width" values="0;140;0" dur="4s" repeatCount="indefinite" />
        </rect>
        <text x="30" y="110">{'>'}<tspan id="line2"></tspan></text>
         <rect x="30" y="120" width="120" height="2" fill="#fbbf24" opacity="0.6">
            <animate attributeName="width" values="0;120;0" dur="5s" repeatCount="indefinite" />
        </rect>
        <style>{`
            #line1:after {
                content: 'solve(sustainability)';
                animation: typing1 4s steps(20) infinite;
                overflow: hidden;
                white-space: nowrap;
                display: inline-block;
                border-right: 2px solid #4facfe;
            }
             #line2:after {
                content: 'return innovation';
                animation: typing2 5s steps(18) infinite;
                overflow: hidden;
                white-space: nowrap;
                display: inline-block;
                border-right: 2px solid #fbbf24;
            }
            @keyframes typing1 { from { width: 0; } to { width: 10.5em; } }
            @keyframes typing2 { from { width: 0; } to { width: 9.5em; } }
        `}</style>
    </svg>
);

const PitchingVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
        <path d="M100 80 Q80 110 85 140 L115 140 Q120 110 100 80" fill="#fbbf24" />
        <rect x="90" y="140" width="20" height="10" fill="#64748b"/>
        <path d="M90 70 L80 60 M110 70 L120 60 M100 60 L100 50" stroke="#FFD700" strokeWidth="2" strokeLinecap="round">
           <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
        </path>
         <path d="M50 120 h100" stroke="#43e97b" strokeWidth="2" />
        <path d="M60 110 v20 M140 110 v20" stroke="#43e97b" strokeWidth="2" />
        <path d="M70 150 h60" stroke="#43e97b" strokeWidth="2" />
        <circle cx="100" cy="130" r="30" stroke="#43e97b" strokeWidth="1" fill="none" strokeDasharray="4">
             <animateTransform attributeName="transform" type="rotate" from="0 100 130" to="360 100 130" dur="10s" repeatCount="indefinite" />
        </circle>
    </svg>
);

const DebateVisualization: React.FC = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <path d="M30 60 Q30 40 50 40 L80 40 Q90 40 90 50 L90 80 Q90 90 80 90 L55 90 L45 100 L50 90 L50 90 Q40 90 30 80 Z" fill="#fa709a" opacity="0.6">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" begin="0s" repeatCount="indefinite" />
      </path>
      <path d="M170 60 Q170 40 150 40 L120 40 Q110 40 110 50 L110 80 Q110 90 120 90 L145 90 L155 100 L150 90 L150 90 Q160 90 170 80 Z" fill="#4facfe" opacity="0.6">
        {/* FIX: Replaced invalid 'delay' attribute with 'begin' for SVG animate element. */}
         <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" begin="1.5s" repeatCount="indefinite" />
      </path>
      <text x="100" y="140" textAnchor="middle" fill="#FFD700" fontSize="18" fontWeight="bold">VS</text>
    </svg>
);


const day1Visualizations = [<MatlabVisualization />, <AiVisualization />, <PanelVisualization />];
const day2Visualizations = [<CodingVisualization />, <PitchingVisualization />, <DebateVisualization />];


interface EventCardProps {
  event: Event;
  idx: number;
  visualization: React.ReactNode;
  theme: 'cyan' | 'blue';
  isVisible: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, idx, visualization, theme, isVisible }) => {
  const EventIcon = event.icon;
  const hoverBorder = theme === 'cyan' ? 'hover:border-cyan-400 hover:shadow-cyan-500/20' : 'hover:border-blue-400 hover:shadow-blue-500/20';
  const border = theme === 'cyan' ? 'border-cyan-500/30' : 'border-blue-500/30';
  const iconColor = theme === 'cyan' ? 'text-cyan-400' : 'text-blue-400';
  const subtitleColor = theme === 'cyan' ? 'text-cyan-400' : 'text-blue-400';
  const buttonGradient = theme === 'cyan' 
    ? 'from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500' 
    : 'from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400';

  return (
    <div
      className={`bg-slate-900/50 backdrop-blur-sm border ${border} rounded-xl overflow-hidden ${hoverBorder} hover:shadow-lg transition-all duration-700 ease-in-out transform hover:-translate-y-2 flex flex-col ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      style={{ transitionDelay: `${idx * 100}ms` }}
    >
      <div className="relative h-48 bg-gradient-to-br from-slate-800/50 to-slate-900/50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">{visualization}</div>
        <EventIcon className={`w-20 h-20 ${iconColor} relative z-10`} strokeWidth={1.5} />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
        <div className={`${subtitleColor} text-sm mb-3 italic`}>{event.subtitle}</div>
        <div className="text-slate-400 text-sm mb-4 bg-slate-800/50 px-3 py-1 rounded inline-block self-start">{event.type}</div>
        <p className="text-slate-300 text-sm mb-4">{event.description}</p>
        <div className="text-yellow-400 text-xs font-semibold mb-2">Outcome:</div>
        <p className="text-slate-400 text-xs mb-4 italic">{event.outcome}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {event.sdgs.map(sdg => (
            <div key={sdg} className="px-3 py-1 rounded text-xs font-semibold text-white" style={{ backgroundColor: sdgColors[sdg] }}>
              SDG {sdg}
            </div>
          ))}
        </div>
        
        <div className="mt-auto pt-4">
            <button className={`w-full bg-gradient-to-r ${buttonGradient} text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`}>
                Register Now
            </button>
        </div>

      </div>
    </div>
  );
};


const EventsSection: React.FC<SectionProps> = ({ isVisible }) => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '-1', 10);
            if (cardIndex > -1) {
              setVisibleCards((prev) => {
                const newSet = new Set(prev);
                newSet.add(cardIndex);
                return newSet;
              });
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.1, // Animate when 10% of the card is visible
      }
    );

    const currentRefs = cardRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []); // Run once on mount

  return (
    <section
      id="events"
      className={`py-20 px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
            Our Events
          </span>
        </h2>

        {/* Day 1 */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg text-2xl font-bold shadow-lg shadow-cyan-500/50">
              DAY 1
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.day1.map((event, idx) => (
              // FIX: Changed ref callback to not return a value to match the expected type.
              <div key={idx} ref={el => { cardRefs.current[idx] = el; }} data-index={idx}>
                <EventCard 
                    event={event} 
                    idx={idx} 
                    visualization={day1Visualizations[idx]} 
                    theme="cyan" 
                    isVisible={visibleCards.has(idx)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Day 2 */}
        <div>
          <div className="flex items-center justify-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-lg text-2xl font-bold shadow-lg shadow-blue-500/50">
              DAY 2
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.day2.map((event, idx) => {
              const cardIndex = idx + events.day1.length;
              return (
                // FIX: Changed ref callback to not return a value to match the expected type.
                <div key={idx} ref={el => { cardRefs.current[cardIndex] = el; }} data-index={cardIndex}>
                    <EventCard 
                        event={event} 
                        idx={cardIndex} 
                        visualization={day2Visualizations[idx]} 
                        theme="blue" 
                        isVisible={visibleCards.has(cardIndex)}
                    />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;