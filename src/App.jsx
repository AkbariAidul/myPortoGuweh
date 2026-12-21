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
import Ticker from './components/Ticker';
import About from './components/About';
import Experience from './components/Experience';
import Work from './components/Work';
import Stack from './components/Stack';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function Site() {
  const { t } = useSite();
  const [introDone, setIntroDone] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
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
  }, [introDone]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <AnimatePresence>
        {!introDone && <Preloader key="preloader" onDone={handleIntroDone} />}
      </AnimatePresence>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.ui.skip}
      </a>

      <Header ready={introDone} />

      <main>
        <Hero ready={introDone} />
        <Ticker />
        <About />
        <Experience />
        <Work />
        <Stack />
        <Contact />
      </main>

      <Footer />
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
