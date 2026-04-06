import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface Breed {
  id: string;
  name: string;
  description1: string;
  description2: string;
  image: string;
}

const BREED_DATA: Breed[] = [
  {
    id: 'angus',
    name: 'Angus',
    description1: 'A carne Angus é conhecida pela maciez e pelo sabor intenso, resultado da sua marmorização equilibrada que derrete na brasa e garante cortes suculentos. Adaptada ao Brasil, a raça oferece textura uniforme e valoriza cortes como picanha, ancho e entrecôte no churrasco.',
    description2: 'Na grelha, a Angus facilita acertar o ponto, já que a gordura interna atua como um “autobasteamento”. O resultado é uma crosta dourada por fora, interior macio e uma experiência consistente, ideal para quem busca sabor e segurança no preparo.',
    image: '/Angus.jpg',
  },
  {
    id: 'wagyu',
    name: 'Wagyu',
    description1: 'A carne Wagyu é famosa pela marmorização extrema, que derrete facilmente e cria uma textura macia e amanteigada. Originária do Japão, transforma cortes como ribeye e picanha em uma experiência sofisticada, com sabor profundo e aroma marcante.',
    description2: 'No churrasco, o Wagyu pede fogo alto e preparo rápido, já que sua gordura nobre se dissolve com facilidade. Em poucos minutos, forma uma crosta delicada enquanto mantém o interior extremamente suculento, ideal para uma experiência premium.',
    image: '/Wagyu.jpg',
  },
  {
    id: 'hereford',
    name: 'Hereford',
    description1: 'A carne Hereford se destaca pelo sabor marcante e pela suculência equilibrada, entregando uma experiência robusta sem excesso de gordura. Adaptada ao Brasil, produz cortes como fraldinha e contrafilé com textura consistente e perfil clássico de churrasco.',
    description2: 'Na grelha, funciona muito bem em fogo médio a forte, criando uma crosta saborosa enquanto preserva a maciez interna. É uma escolha versátil, perfeita para quem busca praticidade sem abrir mão de um sabor autêntico.',
    image: '/Hereford.jpg',
  },
  {
    id: 'akaushi',
    name: 'Akaushi',
    description1: 'Conhecido como o “Wagyu Vermelho”, o Akaushi apresenta marmorização elevada com predominância de gorduras monoinsaturadas. O resultado é uma carne extremamente macia, com sabor presente e equilíbrio entre intensidade e leveza.',
    description2: 'Na brasa, exige atenção ao ponto para preservar sua suculência característica. Entrega uma textura delicada e um sabor refinado, agradando tanto paladares exigentes quanto quem busca elevar o nível do churrasco.',
    image: '/Akaushi.jpg',
  },
  {
    id: 'curraleiro',
    name: 'Curraleiro Pé-Duro',
    description1: 'Raça rústica e 100% brasileira, o Curraleiro Pé-Duro produz uma carne com sabor autêntico e marcante. Sua adaptação ao clima do sertão resulta em cortes mais magros, porém com intensidade e identidade únicas.',
    description2: 'Na grelha, se destaca quando preparado com atenção ao ponto, valorizando sua textura firme e sabor concentrado. É ideal para quem busca uma experiência diferente, conectada às raízes da pecuária nacional.',
    image: '/Curraleiro Pé-Duro.jpg',
  },
  {
    id: 'vaca-velha',
    name: 'Vaca Velha',
    description1: 'A Vaca Velha se destaca pela maturação natural ao longo dos anos, resultando em uma carne de sabor profundo e complexo. Sua gordura amarelada, rica em nutrientes, contribui para uma experiência intensa e diferenciada.',
    description2: 'Na grelha, entrega cortes com alto nível de umami, formando uma crosta rica enquanto mantém o interior suculento. É a escolha ideal para quem busca fugir do padrão e explorar sabores mais evoluídos e únicos.',
    image: '/Vaca Velha.jpg',
  },
];

const Breeds: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const current = BREED_DATA[currentIdx];
  const [ref, isVisible] = useReveal({ threshold: 0.1, triggerOnce: false });

  const nextBreed = () => setCurrentIdx((prev) => (prev + 1) % BREED_DATA.length);
  const prevBreed = () => setCurrentIdx((prev) => (prev === 0 ? BREED_DATA.length - 1 : prev - 1));

  return (
    <section id="racas" ref={ref} className="bg-black text-white py-24 relative overflow-hidden min-h-screen flex flex-col items-center justify-center">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-[100px]">
        <h2 className={`font-lexend font-black text-4xl md:text-6xl uppercase mb-16 tracking-tighter text-center md:text-left transition-all duration-1000 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-bottom'}`}>
          Raças com que trabalho
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
          <div className={`relative w-full lg:w-1/2 aspect-[696/419] bg-black overflow-hidden shrink-0 transition-all duration-1000 delay-200 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-left'}`}>
            <img
              key={current.image}
              src={current.image}
              alt={current.name}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${isVisible ? 'animate-ken-burns' : ''}`}
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: 'linear-gradient(184deg, rgba(0,0,0,0) 22%, rgb(0,0,0) 80%)' }}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
              {BREED_DATA.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 transition-all duration-300 rounded-full ${i === currentIdx ? 'w-12 bg-accent' : 'w-4 bg-white/40'}`}
                />
              ))}
            </div>
          </div>

          <div className={`w-full lg:w-[600px] flex flex-col justify-between py-4 transition-all duration-1000 delay-400 ${isVisible ? 'reveal-visible' : 'reveal-hidden from-right'}`}>
            {/* Text Content */}
            <div key={current.id} className="space-y-6 order-2 lg:order-1 mt-8 lg:mt-0 animate-fade-in-right">
              <div className="space-y-2">
                <h3 className="font-lexend font-black text-4xl md:text-5xl uppercase text-white tracking-tight">
                  {current.name}
                </h3>
                <div className="bg-accent h-1.5 w-24" />
              </div>
              <div className="space-y-4 min-h-[220px] md:min-h-[180px]">
                <p className="text-lg text-white/80 leading-relaxed">{current.description1}</p>
                <p className="text-lg text-white/80 leading-relaxed">{current.description2}</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="order-1 lg:order-2 flex items-center justify-center sm:justify-start pt-8 lg:border-t border-white/10 lg:mt-8">
              <div className="flex items-center gap-8 md:gap-12">
                <button
                  onClick={prevBreed}
                  aria-label="Raça anterior"
                  className="p-4 border-2 border-white/10 hover:border-accent text-white/40 hover:text-accent transition-all"
                >
                  <ChevronLeft size={32} />
                </button>

                <div className="flex items-center space-x-4">
                  <span className="text-accent font-black text-2xl tracking-tighter">
                    {String(currentIdx + 1).padStart(2, '0')}
                  </span>
                  <div className="h-px w-8 bg-white/20" />
                  <span className="text-white/40 font-bold text-xl tracking-tighter">
                    {String(BREED_DATA.length).padStart(2, '0')}
                  </span>
                </div>

                <button
                  onClick={nextBreed}
                  aria-label="Próxima raça"
                  className="text-accent hover:text-white transition-colors"
                >
                  <div className="p-4 border-2 border-accent hover:bg-accent hover:text-black transition-all">
                    <ChevronRight size={32} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breeds;
