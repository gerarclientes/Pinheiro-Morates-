import React from 'react';
import { CrossIcon } from './Icons';

export function About() {
  return (
    <section id="sobre" className="w-full bg-transparent text-white min-h-screen flex flex-col justify-end relative border-b border-adv-border pt-24 pb-12 lg:pt-0 lg:pb-16">
      <div className="max-w-[1140px] w-full mx-auto px-[1.25em]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          
          {/* Left Side (Image) */}
          <div id="about-image-end" className="hidden lg:block lg:col-span-4 relative lg:h-[60vh] self-end">
            {/* The animated image from Hero.tsx will land perfectly here on desktop */}
          </div>
          
          {/* Mobile Image */}
          <div className="hidden w-full relative h-[400px] mb-8 overflow-hidden rounded-sm">
            <img 
              src="https://gerarclientes.com.br/wp-content/uploads/2026/06/Hero.png" 
              alt="Advogadas da Pinheiro e Morates" 
              className="w-full h-full object-cover object-[center_top]"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* Right Side (Text Content) */}
          <div className="flex flex-col justify-end lg:col-span-8 lg:pl-10 xl:pl-16">
            <div className="flex items-center gap-3 mb-8 lg:mb-10">
              <CrossIcon className="w-4 h-4 text-white" />
              <span className="uppercase tracking-widest text-xs font-medium text-white/70">Sobre nós</span>
            </div>
            
            <h2 className="section-title text-[2rem] md:text-5xl xl:text-5xl font-serif font-normal leading-[1.1] tracking-tight w-full max-w-2xl">
              <span className="title-line"><span>Na Pinheiro & Morates,</span></span>
              <span className="title-line"><span>cada defesa é conduzida</span></span>
              <span className="title-line"><span>com <span className="italic pr-1 text-adv-green">estratégia e firmeza.</span></span></span>
            </h2>
            
            {/* Horizontal Divider */}
            <div className="w-full border-t border-adv-border my-10" />
            
            <div className="flex flex-col sm:flex-row gap-8 sm:items-end justify-between">
              <div className="flex flex-col gap-4 max-w-sm xl:max-w-lg">
                <p className="text-white/80 font-light leading-relaxed text-pretty text-lg">
                  Somos um escritório de advocacia criminal dedicado a construir defesas técnicas, estratégicas e&nbsp;humanas.
                </p>
                <p className="text-white/60 font-light leading-relaxed text-pretty">
                  Atuamos em casos que exigem atenção imediata, análise cuidadosa e uma condução firme em cada etapa do processo. Nosso compromisso é oferecer orientação clara, acolhimento e segurança para quem confia em nossa&nbsp;atuação.
                </p>
              </div>
              <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors w-max shrink-0 mb-1">
                Falar com uma advogada
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
