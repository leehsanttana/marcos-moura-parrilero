import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const SOCIAL_LINKS = [
  { href: 'https://wa.me/5521983682922', icon: '/ic_baseline-whatsapp.svg', label: 'WhatsApp' },
  { href: 'mailto:Marcosmourea@gmail.com', icon: '/material-symbols_mail-outline.svg', label: 'Email' },
  { href: 'https://instagram.com/JR.MOURA18', icon: '/mdi_instagram.svg', label: 'Instagram' },
];

const Hero: React.FC = () => {
  const [ref, isVisible] = useReveal({ threshold: 0.1 });

  return (
    <section id="hero" ref={ref} className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-black pt-20 pb-20 md:pb-0">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/hero-bg.png" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-[100px] px-6 md:px-[100px] w-full max-w-[1600px] mx-auto relative z-10">
        <div className={`w-full md:w-[489px] h-[400px] md:h-[72vh] mt-8 shrink-0 relative overflow-hidden bg-black transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-left'}`}>
          <img
            src="/hero-image.jpg"
            alt="Marcos Moura"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent opacity-40" />
        </div>

        <div className="flex flex-col items-start text-left flex-1 min-w-0">
          <div className="overflow-hidden">
            <h1 className={`font-lexend font-black text-6xl sm:text-[100px] md:text-[160px] leading-[0.9] md:leading-[144px] tracking-[-4px] md:tracking-[-8px] uppercase text-white ${isVisible ? 'animate-curtain' : 'translate-y-full opacity-0'}`}>
              Marcos<br />MOURA
            </h1>
          </div>
          
          <div className={`bg-accent h-[4px] md:h-[8px] w-32 md:w-[256px] mt-4 transition-all duration-1000 delay-300 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`} />

          <p className={`mt-8 font-lexend text-sm md:text-[18px] leading-relaxed tracking-[2px] text-white uppercase max-w-[637px] transition-all duration-1000 delay-400 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}>
            Paixão pela excelência no preparo, atendimento e experiência do cliente.
          </p>

          <div className="mt-12 flex w-full gap-6">
            {SOCIAL_LINKS.map(({ href, icon, label }, index) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`hover:opacity-60 transition-all duration-700 hover:scale-110 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
                aria-label={label}
              >
                <img src={icon} alt="" className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 text-accent animate-bounce hidden md:block">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
