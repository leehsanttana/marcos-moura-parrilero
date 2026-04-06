import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Sobre Mim', href: '#sobre-mim' },
  { label: 'Raças Bovinas', href: '#racas' },
  { label: 'Equipes', href: '#equipes' },
  { label: 'Contato', href: '#contato' },
];

const CONTACT_LINKS = [
  { href: 'https://wa.me/5521983682922', icon: '/ic_baseline-whatsapp.svg', label: '+55 21 98368-2922' },
  { href: 'mailto:marcosmourabbq@gmail.com', icon: '/material-symbols_mail-outline.svg', label: 'marcosmourabbq@gmail.com' },
  { href: 'https://www.instagram.com/marcos_moura_jr/', icon: '/mdi_instagram.svg', label: '@marcos_moura_jr' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Always close menu

    if (targetId.startsWith('#')) {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const lenis = (window as any).lenis;
        if (lenis) {
          // Add offset to account for fixed header
          lenis.scrollTo(targetElement, { offset: -80 });
        } else {
           // Fallback to native smooth scroll
           const y = targetElement.getBoundingClientRect().top + window.scrollY - 80;
           window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    } else {
      // Fallback for external links
       window.open(targetId, targetId.startsWith('mailto') ? '_self' : '_blank');
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 h-20 flex items-center">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-[100px] flex justify-between items-center">
          <a 
            href="#hero" 
            className="text-2xl font-lexend font-black uppercase tracking-tighter cursor-pointer text-white hover:text-accent transition-colors"
            onClick={(e) => handleScroll(e, '#hero')}
          >
            Marcos Moura
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-bold uppercase tracking-widest text-white hover:text-accent transition-colors"
                onClick={(e) => handleScroll(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-accent p-2 hover:bg-white/5 transition-colors rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-[49] bg-black transition-all duration-500 md:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full pt-32 pb-12 px-8">
          <nav className="flex flex-col space-y-8 mb-16">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="text-4xl xs:text-5xl font-lexend font-black uppercase tracking-tighter text-white hover:text-accent transition-all transform hover:translate-x-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-12 space-y-6">
            <h4 className="font-lexend font-black text-xs uppercase tracking-[3px] text-accent mb-6">
              Contatos
            </h4>
            <div className="flex flex-col gap-6">
              {CONTACT_LINKS.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  className="flex gap-4 items-center group"
                  onClick={(e) => {
                     // Contacts are mostly external links
                     setIsMenuOpen(false);
                  }}
                >
                  <img src={icon} alt="" className="size-6" />
                  <span className="font-lexend text-sm text-white/70 group-hover:text-accent transition-colors truncate">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
