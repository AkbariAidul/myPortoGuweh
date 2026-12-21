import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import { SiteProvider } from './context/SiteContext';
import { useSite } from './context/site';
import { setLenis } from './utils/scroll';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Journey from './components/Journey';
import Toolkit from './components/Toolkit';
import Proof from './components/Proof';
import Contact from './components/Contact';
import CursorDot from './components/CursorDot';

gsap.registerPlugin(ScrollTrigger);

function Site() {
  const { lang, t } = useSite();
  const [introDone, setIntroDone] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    setLenis(lenis);

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    if (!introDone) return undefined;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [introDone, lang]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <AnimatePresence>
        {!introDone && <Preloader key="preloader" onDone={handleIntroDone} />}
      </AnimatePresence>

      <CursorDot />

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.ui.skip}
      </a>

      <Header ready={introDone} />

      <main>
        <Hero ready={introDone} />
        <About />
        <Work />
        <Journey />
        <Toolkit />
        <Proof />
        <Contact />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Site />
    </SiteProvider>
  );
}
