import React, { useEffect, useRef } from 'react';
import { CrossIcon, Logo } from './Icons';

export function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let ticking = false;
    let cachedMetrics: {
      deltaX: number;
      deltaY: number;
      finalScale: number;
    } | null = null;

    let targetPlaceholder: HTMLElement | null = null;

    const calculateMetrics = () => {
      if (!wrapperRef.current) return;
      if (!targetPlaceholder) {
        targetPlaceholder = document.getElementById('about-image-end');
      }

      const isMobile = window.innerWidth < 1024;
      const wrapperRect = wrapperRef.current.getBoundingClientRect();

      if (isMobile) {
        cachedMetrics = {
          deltaX: 0,
          deltaY: 50,
          finalScale: 0.85
        };
        return;
      }

      if (targetPlaceholder && targetPlaceholder.offsetParent !== null) {
        const targetRect = targetPlaceholder.getBoundingClientRect();
        
        const wrapperDocLeft = wrapperRect.left + window.scrollX;
        const wrapperDocTop = wrapperRect.top + window.scrollY;
        
        const targetDocLeft = targetRect.left + window.scrollX;
        const targetDocTop = targetRect.top + window.scrollY;

        const finalScale = targetRect.width / wrapperRect.width;

        const wrapperCenterX = wrapperDocLeft + wrapperRect.width / 2;
        const targetCenterX = targetDocLeft + targetRect.width / 2;
        const deltaX = targetCenterX - wrapperCenterX;

        const wrapperCenterY = wrapperDocTop + wrapperRect.height / 2;
        const targetBottom = targetDocTop + targetRect.height;
        const expectedScaledBottom = wrapperCenterY + (wrapperRect.height * finalScale) / 2;
        const deltaY = targetBottom - expectedScaledBottom;

        cachedMetrics = {
          deltaX,
          deltaY,
          finalScale
        };
      }
    };

    const updateTransforms = () => {
      if (!imageRef.current || !wrapperRef.current) return;
      
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      let progress = scrollY / windowHeight;
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      let translateX = 0;
      let translateY = 0;
      let scale = 1;

      if (cachedMetrics) {
        translateX = cachedMetrics.deltaX * progress;
        translateY = cachedMetrics.deltaY * progress;
        scale = 1 - ((1 - cachedMetrics.finalScale) * progress);
      } else {
        translateX = -(window.innerWidth * 0.4) * progress;
        translateY = (window.innerHeight * 0.3) * progress; 
        scale = 1 - (0.4 * progress);
      }

      imageRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
      imageRef.current.style.transformOrigin = 'center';
      
      // Add a small transition to ease out discrete scroll wheel ticks
      imageRef.current.style.transition = 'transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

      imageRef.current.style.zIndex = '50';
      wrapperRef.current.style.zIndex = '50';
      
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(updateTransforms);
        ticking = true;
      }
    };

    const handleResize = () => {
      calculateMetrics();
      // Force an update
      if (!ticking) {
        rafId = requestAnimationFrame(updateTransforms);
        ticking = true;
      }
    };

    // Calculate initial metrics with a slight delay to ensure layout is done
    setTimeout(() => {
      calculateMetrics();
      handleScroll();
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="inicio" className="relative w-full min-h-screen flex flex-col lg:flex-row bg-transparent">
      
      {/* Left Column (Content) */}
      <div 
        className="relative w-full lg:w-1/2 flex flex-col justify-center min-h-[60vh] lg:min-h-screen z-10 overflow-hidden pr-8 lg:pr-16 pt-28 pb-16 lg:pt-24 lg:pb-0"
        style={{ paddingLeft: 'max(1.25em, calc((100vw - 1140px) / 2 + 1.25em))' }}
      >
        <div className="max-w-2xl lg:mx-0 mt-8 lg:mt-16">
          <h1 className="section-title text-[2.75rem] md:text-6xl lg:text-7xl font-serif font-normal leading-[1.15] tracking-tight text-white mb-8 max-w-[90%] lg:max-w-full">
            <span className="title-line"><span>Defesa criminal</span></span>
            <span className="title-line"><span>estratégica, combativa e</span></span>
            <span className="title-line"><span><span className="italic pr-2 text-adv-green">personalizada</span></span></span>
          </h1>
          <p className="text-lg lg:text-xl text-white/80 font-light max-w-md leading-relaxed mb-12 text-pretty">
            Do inquérito ao Tribunal do Júri, atuamos com técnica, firmeza e dedicação em cada defesa, sempre comprometidas com a proteção dos seus&nbsp;direitos.
          </p>
          <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors">
            Falar com uma advogada
          </a>
        </div>
      </div>

      {/* Right Column (Image) */}
      <div id="hero-image-start" ref={wrapperRef} className="relative w-full lg:w-1/2 h-[50vh] lg:h-auto min-h-[400px] lg:min-h-[500px]">
        <div ref={imageRef} className="w-full h-full relative overflow-hidden" style={{ willChange: 'transform' }}>
          <img 
            src="https://gerarclientes.com.br/wp-content/uploads/2026/06/Hero.png" 
            alt="Advogadas criminalistas" 
            className="absolute inset-0 w-full h-full object-cover object-[center_top]"
          />
          <div className="absolute inset-0 bg-black/10" />
          
          {/* Floating Pills */}
          <div className="absolute bottom-16 left-8 lg:left-16 hidden lg:flex flex-col gap-3">
            {['Estratégia', 'Defesa técnica', 'Tribunal do Júri'].map((value, i) => (
              <div key={i} className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-5 py-2.5 w-max text-sm text-white/90 font-medium">
                <span className="w-1.5 h-1.5 bg-adv-green" />
                {value}
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </section>
  );
}
