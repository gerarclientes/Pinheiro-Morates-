/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Values } from './components/Values';
import { TeamHero } from './components/TeamHero';
import { TeamGrid } from './components/TeamGrid';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const servicesWrapperRef = useRef<HTMLDivElement>(null);
  const overlapWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);

    // Initialize GSAP Title Animations
    const titles = document.querySelectorAll('.section-title');
    titles.forEach((title) => {
      gsap.to(title.querySelectorAll('.title-line > span'), {
        y: '0%',
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 80%',
        }
      });
    });

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!appRef.current) return;
          
          const windowHeight = window.innerHeight;
          const scrollY = window.scrollY;
          
          // Interpolate background color
          let progress = scrollY / windowHeight;
          if (progress < 0) progress = 0;
          if (progress > 1) progress = 1;
          
          const r = Math.round(40 * (1 - progress));
          const g = Math.round(25 * (1 - progress));
          const b = Math.round(18 * (1 - progress));
          appRef.current.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

          // Overlap effect between Services and Values
          if (servicesWrapperRef.current && overlapWrapperRef.current) {
            const overlapRect = overlapWrapperRef.current.getBoundingClientRect();
            // Amount the overlap section has scrolled into the viewport
            const overlapAmount = windowHeight - overlapRect.top;
            
            if (overlapAmount > 0) {
              // Translate Services downward so it appears to scroll slower and gets covered
              const parallaxSpeed = 0.65;
              const pushDown = overlapAmount * parallaxSpeed;
              servicesWrapperRef.current.style.transform = `translate3d(0, ${pushDown}px, 0)`;
              servicesWrapperRef.current.style.opacity = `${1 - (overlapAmount / (windowHeight * 1.5))}`;
            } else {
              servicesWrapperRef.current.style.transform = `translate3d(0, 0, 0)`;
              servicesWrapperRef.current.style.opacity = `1`;
            }
            
            // Remove previous overlap transform
            overlapWrapperRef.current.style.transform = `translate3d(0, 0, 0)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={appRef} className="min-h-screen text-white font-sans selection:bg-adv-green selection:text-white transition-colors duration-75">
      <Navbar />
      <Hero />
      <About />
      <div ref={servicesWrapperRef} className="relative z-0">
        <Services />
      </div>
      <div 
        ref={overlapWrapperRef} 
        className="relative z-10 bg-adv-black shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
      >
        <TeamHero />
        <Values />
        <TeamGrid />
        <CTA />
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
