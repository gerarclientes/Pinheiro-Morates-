import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Logo } from './Icons';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 border-b ${
      isScrolled ? 'bg-adv-black border-adv-border' : 'bg-transparent border-transparent lg:border-adv-border'
    }`}>
      <div className="w-full max-w-[1140px] mx-auto px-[1.25em] flex items-center justify-between py-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Logo />
        </div>
        
        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="text-white lg:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6 text-[11px] font-medium tracking-wider uppercase text-white/90">
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#avaliacoes" className="hover:text-white transition-colors">Avaliações</a>
          </div>
          <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="bg-white text-adv-black rounded-full px-6 py-2.5 text-[11px] font-medium tracking-wider uppercase hover:bg-gray-200 transition-colors">
            Falar com uma advogada
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`absolute top-full left-0 w-full bg-adv-black border-b border-white/5 overflow-hidden transition-all duration-300 ease-in-out lg:hidden shadow-xl ${
          isOpen ? 'max-h-[400px] opacity-100 pointer-events-auto' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-6 flex flex-col gap-6">
          <a href="#sobre" onClick={() => setIsOpen(false)} className="text-xl font-serif text-white/90 hover:text-white transition-colors">Sobre</a>
          <a href="#servicos" onClick={() => setIsOpen(false)} className="text-xl font-serif text-white/90 hover:text-white transition-colors">Serviços</a>
          <a href="#avaliacoes" onClick={() => setIsOpen(false)} className="text-xl font-serif text-white/90 hover:text-white transition-colors">Avaliações</a>
          <a href="https://api.whatsapp.com/send/?phone=5554999797761" target="_blank" rel="noopener noreferrer" className="bg-white text-adv-black rounded-full px-6 py-3 text-xs font-medium tracking-wider uppercase w-max mt-2 text-center">
            Falar com uma advogada
          </a>
        </div>
      </div>
    </nav>
  );
}
