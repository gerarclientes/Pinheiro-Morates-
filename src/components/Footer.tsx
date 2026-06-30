import React from 'react';
import { Logo } from './Icons';

export function Footer() {
  return (
    <footer className="bg-adv-black pt-24 pb-8 lg:h-screen flex flex-col lg:justify-between">
      <div className="max-w-[1140px] w-full mx-auto px-[1.25em] flex flex-col lg:justify-center h-full">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24 cursor-default">
          
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Logo />
            <p className="text-sm text-white/50 max-w-xs mt-2">
              Escritório de advocacia criminal especializada, atuando com técnica, estratégia e firmeza na defesa dos seus direitos.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="https://www.instagram.com/pinheiroemorates/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-adv-border flex items-center justify-center hover:bg-white/10 transition-colors">
                 <span className="text-xs">ig</span>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-4 flex w-full relative min-h-[250px] border border-adv-border overflow-hidden p-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.7997972828556!2d-52.77532352341537!3d-28.293444052344715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94fd5421c97a5db3%3A0x6b63c62137996f01!2sR.%20Bento%20Gon%C3%A7alves%2C%20120%20-%20Centro%2C%20Carazinho%20-%20RS%2C%2099500-000%2C%20Brazil!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              style={{ border: 0, width: "100%", height: "100%" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>

          {/* Column 4: Address & Contact */}
          <div className="lg:col-span-4 flex flex-col gap-8 lg:pl-12 border-l-0 lg:border-l border-adv-border">
            <address className="not-italic text-lg text-white/90 font-light text-pretty">
              R. Bento Gonçalves, 120 - sala 303<br />
              Centro, Carazinho - RS<br />
              99500-000, Brasil
            </address>
            <div className="flex flex-col gap-2 relative z-10">
              <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="text-lg font-normal hover:text-white/80 transition-colors border-b border-transparent hover:border-white w-max">+55 54 99979-7761</a>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-adv-border pt-8 flex items-center justify-center text-xs text-white/40">
          <p>© Pinheiro & Morates. Todos os direitos reservados. Produzido por Luis de Meira.</p>
        </div>

      </div>
    </footer>
  );
}
