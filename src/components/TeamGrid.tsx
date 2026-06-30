import React from 'react';
import { TeamMember } from './TeamMember';
import { CrossIcon } from './Icons';

export function TeamGrid() {
  const team = [
    { 
      name: 'Gabriele Pinheiro', 
      role: 'Advogada Criminalista',
      description: 'CEO @pinheiroemorates\nCarreira com propósito.\nTrabalho, rotina e vida real.',
      imageUrl: 'https://gerarclientes.com.br/wp-content/uploads/2026/06/Frame-1.png' 
    },
    { 
      name: 'Diovana Morates', 
      role: 'Advogada Criminalista',
      description: 'Atuação estratégica, combativa e personalizada, sempre comprometida com seus direitos.\nTribunal do Júri.',
      imageUrl: 'https://gerarclientes.com.br/wp-content/uploads/2026/06/Frame-2.png' 
    }
  ];

  return (
    <section className="w-full bg-adv-black py-24 pb-0 text-white">
      <div className="max-w-[1140px] w-full mx-auto px-[1.25em] border-t border-adv-border pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-24">
          
          {/* Text Area */}
          <div className="lg:col-span-4 flex flex-col items-start pt-4 lg:sticky lg:top-32 h-fit mb-4 lg:mb-0">
            <div className="flex items-center gap-3 mb-8">
              <CrossIcon className="w-4 h-4 text-white" />
              <span className="uppercase tracking-widest text-xs font-medium text-white/70">Nossa Equipe</span>
            </div>
            <h2 className="section-title text-5xl lg:text-6xl font-serif font-normal tracking-tight text-white leading-[1.05] mb-12">
              <span className="title-line"><span>Conheça as mentes</span></span>
              <span className="title-line"><span>por trás da</span></span>
              <span className="title-line"><span><span className="italic pr-1 text-adv-green">Pinheiro &</span></span></span>
              <span className="title-line"><span><span className="italic pr-1 text-adv-green">Morates</span></span></span>
            </h2>
            <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors hidden lg:inline-block w-max">
              Falar com uma advogada
            </a>
          </div>

          {/* Members Area */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {team.map((member, index) => (
              <TeamMember key={index} {...member} />
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="col-span-1 flex justify-center mt-4 lg:hidden">
            <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors w-max">
              Falar com uma advogada
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
