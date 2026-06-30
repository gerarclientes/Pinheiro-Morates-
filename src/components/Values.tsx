import React, { useState, useEffect, useRef } from 'react';
import { CrossIcon } from './Icons';
import { Plus } from 'lucide-react';

function useCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    if (!hasTriggered) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(end * easeOutExpo));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasTriggered]);

  return { count, ref };
}

function AnimatedCounter({ end, suffix = '', duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  const { count, ref } = useCounter(end, duration);
  
  return (
    <div ref={ref} className="text-4xl lg:text-5xl font-normal">
      {count}{suffix}
    </div>
  );
}

const valuesData = [
  {
    id: 'estrategia',
    title: 'Estratégia',
    description: 'Cada defesa é construída a partir de uma análise cuidadosa do caso, considerando detalhes, provas e possibilidades jurídicas para definir o melhor caminho de atuação.',
  },
  {
    id: 'combatividade',
    title: 'Combatividade',
    description: 'Atuamos com firmeza na defesa dos direitos de nossos clientes, conduzindo cada etapa com técnica, presença e dedicação.',
  },
  {
    id: 'acolhimento',
    title: 'Acolhimento',
    description: 'Sabemos que um processo criminal envolve pessoas, histórias e momentos delicados. Por isso, oferecemos orientação clara, escuta atenta e acompanhamento próximo.',
  }
];

export function Values() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeValue = valuesData[activeIndex];

  const handleItemClick = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    setActiveIndex(index);
    if (window.innerWidth < 1024) {
      const target = e.currentTarget;
      setTimeout(() => {
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }, 350);
    }
  };

  return (
    <section className="w-full bg-adv-black text-white border-b border-adv-border pt-24 lg:pt-32">
      <div className="max-w-[1140px] w-full mx-auto px-[1.25em]">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 pb-24 border-b border-adv-border">
          
          {/* Label */}
          <div className="lg:col-span-3 flex items-start gap-3">
             <CrossIcon className="w-4 h-4 text-white" />
             <span className="uppercase tracking-widest text-xs font-medium text-white/70">Nossos valores</span>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-5 flex flex-col gap-12 pr-0 lg:pr-12 border-r-0 lg:border-r border-adv-border">
            <h2 className="section-title text-5xl lg:text-6xl font-serif font-normal tracking-tight max-w-sm leading-[1.1]">
              <span className="title-line"><span>Princípios que</span></span>
              <span className="title-line"><span>orientam <span className="italic pr-1 text-adv-green">cada defesa</span></span></span>
            </h2>
            
            <div className="flex flex-col gap-2 lg:gap-4">
              {valuesData.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div key={item.id} className="flex flex-col">
                    <div 
                      onClick={(e) => handleItemClick(index, e)}
                      className={`py-4 flex items-center justify-between transition-colors cursor-pointer group ${
                        isActive ? 'text-adv-green' : 'text-white/30 hover:text-white'
                      }`}
                    >
                      <div className="text-4xl lg:text-5xl font-normal">{item.title}</div>
                      <div className={`transition-transform duration-500 ${isActive ? 'rotate-45 text-adv-green' : 'text-white/30 group-hover:text-white'}`}>
                        <Plus className="w-8 h-8 font-light" strokeWidth={1} />
                      </div>
                    </div>

                    {/* Mobile/Tablet Image & Card */}
                    <div className={`lg:hidden grid transition-all duration-700 ease-in-out ${isActive ? 'grid-rows-[1fr] opacity-100 mb-8' : 'grid-rows-[0fr] opacity-0 mb-0'}`}>
                      <div className="overflow-hidden">
                        <div className="w-full flex justify-end mt-6">
                          <div className="w-full max-w-[400px] flex flex-col pl-4 pb-8 sm:pb-12">
                            <div className="w-full aspect-[5/4] sm:aspect-[4/5] overflow-hidden">
                              <img 
                                src="https://gerarclientes.com.br/wp-content/uploads/2026/06/Frame-4-1.png" 
                                alt="Pinheiro & Morates" 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            {/* Overlay Card */}
                            <div className="relative -mt-12 sm:-mt-20 -ml-4 sm:-ml-8 bg-black text-white p-6 sm:p-8 w-[95%] z-10 self-start border border-white/5">
                              <h4 className="font-normal text-lg mb-4 text-adv-green">{item.title}</h4>
                              <p className="text-sm font-light leading-relaxed opacity-80 text-pretty">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image & Card (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-4 relative pl-0 lg:pl-12 mt-12 lg:mt-0 justify-end">
            <div className="w-full max-w-[400px] flex flex-col group pb-8">
              <div className="w-full aspect-[4/5] relative overflow-hidden bg-white/5">
                <img 
                  src="https://gerarclientes.com.br/wp-content/uploads/2026/06/Frame-4-1.png" 
                  alt="Pinheiro & Morates" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay Card */}
              <div className="relative -mt-16 -ml-8 bg-black text-white p-8 w-[95%] z-10 self-start overflow-hidden min-h-[220px] flex items-center border border-white/5">
                {valuesData.map((item, index) => (
                  <div 
                    key={`card-${item.id}`}
                    className={`absolute inset-0 p-8 transition-all duration-700 ease-out flex flex-col justify-start ${
                      activeIndex === index ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 translate-y-8 z-0 pointer-events-none'
                    }`}
                  >
                    <h4 className="font-normal text-lg mb-4 text-adv-green">{item.title}</h4>
                    <p className="text-sm font-light leading-relaxed opacity-80 text-pretty">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-adv-border pt-16 pb-16">
          <div className="flex flex-col gap-2 p-6 lg:p-12 border-r border-b lg:border-b-0 border-adv-border">
            <AnimatedCounter end={2} />
            <div className="text-xs text-white/50 uppercase tracking-wider font-medium whitespace-pre-line leading-relaxed">
              {"SÓCIAS\nCRIMINALISTAS"}
            </div>
          </div>
          <div className="flex flex-col gap-2 p-6 lg:p-12 lg:border-r border-b lg:border-b-0 border-adv-border">
            <AnimatedCounter end={3} />
            <div className="text-xs text-white/50 uppercase tracking-wider font-medium whitespace-pre-line leading-relaxed">
              {"ÁREAS DE\nATUAÇÃO"}
            </div>
          </div>
          <div className="flex flex-col gap-2 p-6 lg:p-12 border-r border-adv-border">
            <AnimatedCounter end={100} suffix="%" />
            <div className="text-xs text-white/50 uppercase tracking-wider font-medium whitespace-pre-line leading-relaxed">
              {"FOCO EM ADVOCACIA\nCRIMINAL"}
            </div>
          </div>
          <div className="flex flex-col gap-2 p-6 lg:p-12">
            <AnimatedCounter end={1} />
            <div className="text-xs text-white/50 uppercase tracking-wider font-medium whitespace-pre-line leading-relaxed">
              {"ESCRITÓRIO EM\nCARAZINHO - RS"}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
