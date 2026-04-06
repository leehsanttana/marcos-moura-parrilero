import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface ContactLink {
  href: string;
  icon: string;
  label: string;
}

const CONTACT_LINKS: ContactLink[] = [
  { href: 'https://wa.me/5521983682922', icon: '/ic_baseline-whatsapp.svg', label: '+55 21 98368-2922' },
  { href: 'mailto:marcosmourabbq@gmail.com', icon: '/material-symbols_mail-outline.svg', label: 'marcosmourabbq@gmail.com' },
  { href: 'https://www.instagram.com/marcos_moura_jr/', icon: '/mdi_instagram.svg', label: '@marcos_moura_jr' },
];

const Contact: React.FC = () => {
  const [ref, isVisible] = useReveal({ threshold: 0.2, triggerOnce: false });

  return (
    <footer id="contato" ref={ref} className="bg-black pt-24 pb-12 flex flex-col justify-center gap-12 w-full overflow-hidden">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full max-w-[1600px] mx-auto px-6 md:px-[100px] gap-12">
        <div className="overflow-hidden">
          <div className={`flex flex-col font-lexend font-black text-[80px] md:text-[100px] leading-[0.9] md:leading-[99px] tracking-[-4px] md:tracking-[-8px] uppercase text-white ${isVisible ? 'animate-curtain' : 'translate-y-full opacity-0'}`}>
            <span>Marcos</span>
            <span>MOURA</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className={`font-lexend font-black text-2xl text-white uppercase transition-all duration-1000 delay-300 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}>
            Entre em contato!
          </h3>
          <div className="flex flex-col gap-4">
            {CONTACT_LINKS.map(({ href, icon, label }, index) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`flex gap-2 items-center group transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <img src={icon} alt="" className="w-6 h-6 transition-transform group-hover:scale-110" />
                <span className="font-lexend text-base text-white lowercase group-hover:text-accent transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`w-full max-w-[1600px] mx-auto px-6 md:px-[100px] pt-6 border-t border-white/10 transition-all duration-1000 delay-700 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}>
        <p className="text-sm text-white/50 text-center tracking-[1.4px] uppercase">
          © 2025 Marcos Moura - Mestre Parrilleiro
        </p>
      </div>
    </footer>
  );
};

export default Contact;
