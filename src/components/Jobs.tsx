import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface Experience {
  name: string;
  location: string;
  role: string;
  image: string;
}

const EXPERIENCES: Experience[] = [
  { name: 'Restaurante Osso', location: 'São Paulo', role: 'Parrilheiro', image: '/osso.jpg' },
  { name: 'Clan BBQ', location: 'Rio de Janeiro', role: 'Parrilheiro', image: '/clan.png' },
  { name: 'Malta Beef Club', location: 'Rio de Janeiro', role: 'Chefe de parrilha', image: '/malta.jpg' },
];

const Teams: React.FC = () => {
  const [ref, isVisible] = useReveal({ threshold: 0.2, triggerOnce: false });

  return (
    <section id="equipes" ref={ref} className="relative min-h-screen py-24 bg-black overflow-hidden flex flex-col items-center justify-center border-b border-white/10">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/fire-bg.png" alt="" className="w-full h-full object-cover scale-y-[-1]" />
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-[100px] relative z-10 flex flex-col items-center">
        <h2 className={`text-4xl md:text-[48px] font-lexend font-black uppercase tracking-[-0.03em] text-white text-center mb-16 leading-tight transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}>
          Equipes que já participei
        </h2>

        <div className="flex flex-wrap items-start justify-center gap-16 md:gap-[100px] w-full mb-24">
          {EXPERIENCES.map((exp, index) => (
            <div
              key={exp.name}
              className={`flex flex-col items-center text-center transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-[225px] h-[225px] rounded-full border-4 border-accent overflow-hidden mb-6 flex-shrink-0 bg-black hover:scale-105 transition-transform duration-500">
                <img src={exp.image} alt={exp.name} className="w-full h-full object-cover" />
              </div>
              <h3 className=" text-2xl font-lexend font-black uppercase text-white tracking-[0.5px] leading-tight mb-2 ">
                {exp.name}
              </h3>
              <h4 className="text-md font-lexend font-black uppercase text-white tracking-[0.5px] leading-tight mb-2 max-w-[250px]">
                {exp.location}
              </h4>
              <p className="text-accent text-sm font-lexend uppercase tracking-[0.9px]">
                {exp.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teams;
