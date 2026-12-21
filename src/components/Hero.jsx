import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToSection } from '../utils/scroll';

export default function Hero({ ready }) {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const animate = !reduce;

  const fadeUp = (delay) => ({
    initial: animate ? { opacity: 0, y: 28 } : false,
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] grid-cols-1 items-center gap-6 px-5 pb-10 pt-28 md:px-10 lg:min-h-screen lg:grid-cols-[1.02fr_0.98fr] lg:gap-4 lg:pb-0 lg:pt-24">
        <div className="relative z-10">
          <Motion.p {...fadeUp(0.05)} className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            {t.hero.eyebrow}
          </Motion.p>

          <h1 className="mt-4 font-display uppercase leading-[0.88] tracking-tight">
            <Motion.span
              {...fadeUp(0.12)}
              className="block text-[clamp(3.5rem,9.2vw,9rem)] text-ink"
            >
              {t.hero.line1}
            </Motion.span>
            <Motion.span
              {...fadeUp(0.2)}
              className="block text-[clamp(3.5rem,9.2vw,9rem)] text-accent"
            >
              {t.hero.line2}
            </Motion.span>
          </h1>

          <Motion.p {...fadeUp(0.28)} className="mt-6 max-w-md text-sm leading-relaxed text-mute md:text-base">
            {t.hero.intro}
          </Motion.p>

          <Motion.div {...fadeUp(0.36)} className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink shadow-red transition-transform hover:-translate-y-0.5"
            >
              {t.hero.explore}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={shared.cv}
              download="Aidul_Akbari_CV.pdf"
              className="inline-flex h-12 items-center rounded-full border border-ink/20 bg-paper/60 px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {t.ui.downloadCv}
            </a>
          </Motion.div>

          <Motion.div
            {...fadeUp(0.44)}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute md:text-[11px]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              {t.hero.availability}
            </span>
            <span className="hidden sm:inline">{t.hero.badges[0].value} {t.hero.badges[0].label.toLowerCase()}</span>
          </Motion.div>

          <Motion.div
            {...fadeUp(0.52)}
            className="mt-10 hidden items-center gap-5 border-t border-rule pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute lg:flex"
          >
            <span className="text-ink">{t.hero.index}</span>
            <span className="flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-accent" />
              {t.hero.scroll}
            </span>
          </Motion.div>
        </div>

        <div className="relative order-first h-[380px] sm:h-[460px] lg:order-none lg:h-[calc(100vh-6rem)] lg:min-h-[560px] lg:max-h-[840px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[2%] z-0 -translate-x-1/2 select-none lg:top-[9%]"
          >
            <Motion.span
              initial={animate ? { opacity: 0, y: 24 } : false}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block whitespace-nowrap font-display text-[clamp(5rem,19vw,16rem)] uppercase leading-none tracking-tight text-accent"
            >
              {t.hero.backName}
            </Motion.span>
          </div>

          <div
            className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[78%] w-[78%] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="absolute bottom-0 left-1/2 z-10 flex h-[96%] -translate-x-1/2 items-end justify-center">
            <Motion.img
              src={shared.photos.portrait}
              alt={t.hero.portraitAlt}
              fetchPriority="high"
              initial={animate ? { opacity: 0, y: 36 } : false}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-2xl"
            />
          </div>

          <Motion.span
            {...fadeUp(0.5)}
            className="absolute bottom-4 right-0 z-20 hidden rounded-full border border-rule bg-paper/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute shadow-soft backdrop-blur sm:block"
          >
            {t.hero.badges[1].value} · {t.hero.badges[1].label}
          </Motion.span>
        </div>
      </div>
    </section>
  );
}
