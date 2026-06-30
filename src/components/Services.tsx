import React, { useEffect, useRef } from 'react';
import { CrossIcon } from './Icons';
import { ArrowRight } from 'lucide-react';

export function Services() {
  const services = [
    {
      number: '01',
      title: 'Acompanhamento de Flagrante',
      description: 'Sabemos que esse é um dos momentos mais delicados e urgentes para qualquer pessoa. Por isso, oferecemos atendimento imediato, cuidando de cada detalhe desde o primeiro contato, para garantir que todos os direitos sejam preservados.',
    },
    {
      number: '02',
      title: 'Tribunal do Júri',
      description: 'Nos dedicamos à defesa de nossos clientes em processos de grande impacto, atuando de forma técnica e estratégica, mas também humana, para que cada detalhe seja apresentado com clareza e firmeza diante do júri.',
    },
    {
      number: '03',
      title: 'Lei Maria da Penha',
      description: 'Atuamos tanto na defesa do acusado, quanto no acompanhamento de vítimas em casos de violência doméstica, oferecendo apoio jurídico acolhedor e atencioso, sempre com respeito, sensibilidade e firmeza na proteção dos direitos.',
    }
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }

          cardRefs.current.forEach((card, index) => {
            if (!card) return;
            // The top position we defined in sticky
            const stickyTop = 130 + index * 20; 
            const rect = card.getBoundingClientRect();
            
            // If the card has hit its sticky position
            if (rect.top <= stickyTop + 1) { // +1 for floating point issues
              // Calculate how many subsequent cards are overlapping it
              // A simple way is to use the scroll distance from when it stuck
              // or just calculate based on subsequent cards position.
              
              // We'll calculate a scale based on how far we scrolled past its sticky point
              // But a simpler visual trick: check the distance to the NEXT card's top.
              const nextCard = cardRefs.current[index + 1];
              let scale = 1;
              
              if (nextCard) {
                const nextRect = nextCard.getBoundingClientRect();
                const distanceToNext = nextRect.top - rect.top;
                
                // Normal distance is the height + gap. When stacking, distance approaches 20px.
                // We map this visual overlap to a subtle scale.
                const totalOverlap = rect.height - 20; 
                let overlapAmount = rect.height - distanceToNext;
                if (overlapAmount < 0) overlapAmount = 0;
                
                let progress = overlapAmount / totalOverlap;
                if (progress > 1) progress = 1;
                
                scale = 1 - (progress * 0.05); // Scale down by up to 5%
              }

              card.style.transform = `scale(${scale})`;
              card.style.transformOrigin = 'top center';
            } else {
              card.style.transform = 'scale(1)';
            }
          });
          
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="servicos" ref={containerRef} className="w-full bg-adv-black border-b border-adv-border py-24 lg:py-32">
      <div className="max-w-[1140px] w-full mx-auto px-[1.25em]">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column (Sticky) */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-32 flex flex-col items-start pt-4">
            <div className="flex items-center gap-3 mb-8">
              <CrossIcon className="w-4 h-4 text-white" />
              <span className="uppercase tracking-widest text-[11px] font-medium text-white/70">Serviços</span>
            </div>
            <h2 className="section-title text-5xl lg:text-6xl xl:text-7xl font-serif font-normal tracking-tight text-white leading-[1.05]">
              <span className="title-line"><span>Atuação estratégica</span></span>
              <span className="title-line"><span>em <span className="italic pr-2 text-adv-green">defesa criminal</span></span></span>
            </h2>
            <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="mt-12 inline-block bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors w-max shrink-0 hidden lg:block">
              Falar com uma advogada
            </a>
          </div>

          {/* Right Column (Cards) */}
          <div className="w-full lg:w-7/12 flex flex-col gap-8 lg:gap-10">
            {services.map((service, index) => (
              <div 
                key={index}
                ref={el => cardRefs.current[index] = el}
                className="sticky bg-[#0a0a0a] border border-white/10 p-8 lg:p-12 flex flex-col md:flex-row items-center gap-8 lg:gap-12 shadow-2xl"
                style={{ top: `calc(130px + ${index * 20}px)` }}
              >
                  
                {/* Number Box */}
                <div className="w-full md:w-auto shrink-0 flex items-center justify-start md:justify-center border-b md:border-b-0 md:border-r border-white/5 pb-6 md:pb-0 md:pr-8 lg:pr-12">
                  <span className="text-[5rem] lg:text-[7rem] font-serif font-light text-adv-green leading-none">
                    {service.number}
                  </span>
                </div>

                {/* Content Box */}
                <div className="w-full flex flex-col items-start py-2">
                  <h3 className="text-2xl lg:text-3xl font-serif mb-4 flex items-baseline gap-3 text-white">
                    {service.title}
                  </h3>
                  <p className="text-white/60 font-light leading-relaxed text-[15px] lg:text-base text-pretty">
                    {service.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
