import React from 'react';

export function CTA() {
  return (
    <section className="relative w-full h-full lg:h-screen py-32 lg:py-0 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img 
        src="https://gerarclientes.com.br/wp-content/uploads/2026/06/ChatGPT-Image-30-de-jun.-de-2026-18_58_27.png" 
        alt="Escritório Jurídico" 
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#281912]/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#281912] to-transparent opacity-80" />

      {/* Content */}
      <div className="relative z-10 max-w-[1140px] w-full mx-auto px-[1.25em] flex flex-col items-center text-center">
        <h2 className="section-title text-5xl md:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-white mb-6 max-w-3xl leading-[1.05]">
          <span className="title-line"><span>Pronta para defender</span></span>
          <span className="title-line"><span><span className="italic pr-2 text-adv-green">seus direitos?</span></span></span>
        </h2>
        <p className="text-white/80 font-light leading-relaxed mb-10 max-w-xl text-lg text-pretty">
          Fale com a Pinheiro & Morates e conte com uma atuação criminal estratégica, combativa e personalizada para o seu caso.
        </p>
        <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-adv-black rounded-full px-8 py-3.5 text-xs font-medium tracking-wide uppercase hover:bg-gray-200 transition-colors w-max">
          Falar com uma advogada
        </a>
      </div>
    </section>
  );
}
