import React, { useRef, useEffect, useState } from 'react';
import { CrossIcon } from './Icons';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Júlia Nery',
    time: '11 meses atrás',
    text: 'Ótimo escritório! Recomendo',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    id: 2,
    name: 'Edilene Molina',
    time: '11 meses atrás',
    text: 'Ótima localização e de fácil acesso, profissionais excelentes, me senti segura e amparada, recomendo a todos.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    id: 3,
    name: 'Bruna Rosa',
    time: '11 meses atrás',
    text: 'Serviço ótimo!',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    id: 4,
    name: 'Bruna Lima',
    time: '11 meses atrás',
    text: 'Uma ótima profissional, super competente, recomendo muito!',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  },
  {
    id: 5,
    name: 'Carlos Santos',
    time: '1 ano atrás',
    text: 'Excelente atendimento e agilidade no meu processo. Muito satisfeito.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'
  }
];

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" xmlns="http://www.w3.org/2000/svg" className="bg-white rounded-full p-[2px] shadow-sm">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.86 2.45c1.23-.9 2.94-.9 4.17 0l1.39 1.02a2.82 2.82 0 002.5.42l1.63-.5c1.47-.46 3 0 3.66 1.34l.75 1.54a2.82 2.82 0 001.99 1.51l1.7.23c1.53.21 2.5 1.59 2.21 3.09l-.3 1.69a2.82 2.82 0 00.56 2.47l1.1 1.3c.99 1.18.8 2.9-.4 3.86l-1.33 1.06a2.82 2.82 0 00-1.07 2.28l.12 1.71c.1 1.54-1.07 2.89-2.62 3.03l-1.71.16a2.82 2.82 0 00-2.14 1.29l-.86 1.49c-.77 1.33-2.45 1.73-3.79.9l-1.5-.94a2.82 2.82 0 00-2.52.12l-1.46.95C9 23.36 7.33 22.84 6.64 21.46l-.79-1.56a2.82 2.82 0 00-2.03-1.4l-1.7-.22c-1.54-.2-2.52-1.6-2.22-3.1l.31-1.72a2.82 2.82 0 00-.59-2.48l-1.12-1.3C-.49 14.5-.28 12.78.93 11.83l1.34-1.04a2.82 2.82 0 001.03-2.26l-.13-1.7c-.12-1.54 1.04-2.9 2.59-3.05l1.71-.17c.92-.09 1.71-.65 2.14-1.46l.87-1.5c.77-1.33 2.46-1.73 3.8-.88l1.49.94c.8.5 1.76.55 2.6.14l1.45-.96z" fill="#3b82f6"/>
      <path d="M10 15.5l-3.5-3.5 1.41-1.41L10 12.67l6.59-6.59L18 7.5l-8 8z" fill="white"/>
    </svg>
  );
}

export function TeamHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const centeredTitleRef = useRef<HTMLDivElement>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= testimonials.length - 2 ? 0 : prev + 1));
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? testimonials.length - 3 : prev - 1));
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          // scrolled in this section
          const scrolled = -rect.top;
          
          // We have h-[250vh], so scrollable distance is 1.5 * windowHeight
          const scrollableDistance = rect.height - windowHeight;
          
          if (scrollableDistance > 0) {
            let progress = scrolled / scrollableDistance;
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;
            
            if (imageRef.current) {
              // Optional: reverse parallax the image inside the scaled container
              // so it feels like looking through a window
              const imgScale = 1.4 - (0.4 * progress);
              imageRef.current.style.transform = `scale(${imgScale})`;
            }

            if (centeredTitleRef.current) {
              // Fades out mostly before the main content fades in
              const titleOpacity = Math.max(0, 1 - (progress * 3));
              centeredTitleRef.current.style.opacity = `${titleOpacity}`;
              // When opacity is 0, add pointer-events-none to prevent selection
              centeredTitleRef.current.style.pointerEvents = titleOpacity > 0 ? "auto" : "none";
            }

            if (contentRef.current) {
              // Fade in content as it fills the screen
              // Content appears in the last 40% of the progress
              const contentProgress = Math.max(0, (progress - 0.6) * 2.5);
              contentRef.current.style.opacity = `${contentProgress}`;
              contentRef.current.style.transform = `translateY(${40 * (1 - contentProgress)}px)`;
              contentRef.current.style.pointerEvents = contentProgress > 0 ? "auto" : "none";
            }
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initially
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="avaliacoes" ref={sectionRef} className="relative w-full h-[250vh] bg-adv-black">
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Image Container */}
        <div 
          ref={imageContainerRef} 
          className="absolute z-0 w-full h-full overflow-hidden transition-all duration-75 ease-out will-change-transform"
        >
          <img 
            ref={imageRef}
            src="https://gerarclientes.com.br/wp-content/uploads/2026/06/ChatGPT-Image-30-de-jun.-de-2026-18_56_23.png" 
            alt="Escritório jurídico" 
            className="w-full h-full object-cover opacity-80 transition-transform duration-75 ease-out will-change-transform scale-[1.4]"
          />
          <div className="absolute inset-0 bg-[#281912]/80" />
          
          {/* Centered Title inside image */}
          <div 
            ref={centeredTitleRef}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-opacity duration-75 ease-out will-change-transform"
          >
            <h3 className="section-title text-4xl md:text-6xl lg:text-[80px] leading-[1.05] font-serif font-normal tracking-tight text-white mb-6">
              <span className="title-line"><span>O que dizem sobre</span></span>
              <span className="title-line"><span><span className="italic text-adv-green">nossa atuação</span></span></span>
            </h3>
            <span className="uppercase tracking-widest text-sm md:text-lg lg:text-xl font-medium text-white/90 max-w-2xl text-pretty mt-[20px]">
              Histórias, percepções e experiências de quem confiou em nosso trabalho.
            </span>
          </div>
        </div>

        {/* Content */}
        <div 
          ref={contentRef} 
          className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-12 opacity-0 translate-y-10 transition-all duration-75 ease-out will-change-transform"
        >
          <div className="flex flex-col items-center mb-12">
            <div className="flex items-center gap-3 mb-4">
               <CrossIcon className="w-4 h-4 text-white" />
               <span className="uppercase tracking-widest text-xs font-medium text-white/90">Depoimentos</span>
            </div>
            <h2 className="section-title text-4xl md:text-5xl font-serif text-white tracking-tight text-center">
               <span className="title-line"><span>O que nossos clientes dizem</span></span>
            </h2>
          </div>

          <div className="relative w-full">
            {/* Left Button */}
            <button 
              onClick={prevSlide}
              className="absolute -left-4 sm:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors z-20"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            
            {/* Carousel Container */}
            <div className="overflow-hidden w-full relative">
              <div 
                className="flex transition-transform duration-500 ease-out py-8"
                style={{ transform: `translateX(-${currentIndex * (100/3)}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="min-w-[100%] sm:min-w-[50%] md:min-w-[33.333%] px-3">
                    <div className="bg-gray-50 rounded-[12px] p-8 flex flex-col items-center text-center shadow-sm relative mt-8 h-full">
                      {/* Avatar */}
                      <div className="absolute -top-8 w-16 h-16 rounded-full border border-gray-100 shadow-sm overflow-hidden bg-white">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Google Badge on Avatar */}
                      <div className="absolute -top-1 right-[calc(50%-36px)]">
                        <GoogleIcon />
                      </div>

                      <div className="mt-8 mb-1 flex items-center justify-center flex-col">
                        <h4 className="font-semibold text-gray-900 text-[17px] leading-tight tracking-tight">{testimonial.name}</h4>
                        <span className="text-[13px] text-gray-500 mt-1">{testimonial.time}</span>
                      </div>
                      
                      <div className="flex justify-center items-center gap-1 my-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-[18px] h-[18px] fill-[#fbbc04] text-[#fbbc04]" />
                        ))}
                        <div className="ml-1">
                          <VerifiedIcon />
                        </div>
                      </div>
                      
                      <p className="text-[#3c4043] text-sm leading-relaxed font-normal mt-1">
                        {testimonial.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Button */}
            <button 
              onClick={nextSlide}
              className="absolute -right-4 sm:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors z-20"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

