import React from 'react';
import { useReveal } from '../hooks/useReveal';

const ExpertiseBanner: React.FC = () => {
  const [ref, isVisible] = useReveal({ threshold: 0.5, triggerOnce: false });

  return (
    <div ref={ref} className="bg-[#5a0b0b] min-h-[80px] py-4 md:py-8 relative w-full flex items-center justify-center overflow-hidden isolate">
      <div className="absolute inset-0 z-0 opacity-100 mix-blend-overlay pointer-events-none">
        <img src="/ExpertiseBanner.svg" alt="" className="w-full h-full object-cover" />
      </div>
      <p className={`font-lexend font-black text-2xl md:text-3xl text-white uppercase tracking-tighter leading-tight text-center relative z-10 transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden scale-in'}`}>
        Especialista em raças bovinas e cortes nobres
      </p>
    </div>
  );
};

export default ExpertiseBanner;
