import React from 'react';
import { useReveal } from '../hooks/useReveal';

const About: React.FC = () => {
  const [ref, isVisible] = useReveal({ threshold: 0.2, triggerOnce: false });

  return (
    <section id="sobre-mim" ref={ref} className="min-h-screen bg-black border-b border-white/5 flex flex-col justify-center">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-[100px] py-24">
        <div className="flex flex-col md:flex-row items-start justify-between">
          <div className={`md:w-1/3 mb-12 md:mb-0 text-left transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-left'}`}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-4">
              <span className="text-accent">+5 Anos</span><br />
              <span className="text-white">Experiência</span>
            </h2>
            <div className="h-1 w-20 bg-accent" />
          </div>

          <div className={`md:w-2/3 md:pl-20 transition-all duration-1000 delay-200 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-right'}`}>
            <p className="text-lg md:text-xl leading-relaxed text-white font-medium tracking-tight mb-8">
              Atuando em grandes casas de carne no Rio de Janeiro e em São Paulo. Tenho conhecimento avançado em técnicas de maturação, como dry aged e wet aged, aplicadas para maximizar sabor, maciez e qualidade. Possuo domínio de cortes tradicionais, especiais e nobres, além de profundo entendimento sobre raças bovinas e sua influência no marmoreio, textura e sabor da carne.
            </p>
            <p className="text-sm md:text-base text-white/50 leading-loose tracking-widest uppercase">
              Experiência consolidada em casas renomadas, buscando sempre a máxima qualidade e fidelidade às tradições da parrilla.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
