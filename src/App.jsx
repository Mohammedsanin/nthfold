import React, { useCallback, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { HeroFold } from './components/HeroFold';
import { IdeaSection } from './components/IdeaSection';
import { WorkSection } from './components/WorkSection';
import { VenturesSection } from './components/VenturesSection';
import { ProcessSection } from './components/ProcessSection';
import { NextFoldSection } from './components/NextFoldSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.__nthfoldLenisActive = false;

    if (prefersReduced) {
      return undefined;
    }

    // Single smooth-scroll engine: Lenis driven from gsap.ticker
    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;
    window.__nthfoldLenisActive = true;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      window.__nthfoldLenisActive = false;
    };
  }, []);

  const handleNavigate = useCallback((e, href) => {
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -70 });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header onNavigate={handleNavigate} />

      <main id="main-content">
        <HeroFold onNavigate={handleNavigate} />
        <IdeaSection onNavigate={handleNavigate} />
        <WorkSection onNavigate={handleNavigate} />
        <VenturesSection onNavigate={handleNavigate} />
        <ProcessSection onNavigate={handleNavigate} />

        <div className="surface-dark">
          <div className="fold-spectrum-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <NextFoldSection />
          <Footer onNavigate={handleNavigate} />
        </div>
      </main>
    </MotionConfig>
  );
}

export default App;
