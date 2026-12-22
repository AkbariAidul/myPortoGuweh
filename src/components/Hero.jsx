import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToSection } from '../utils/scroll';
import LangSwap from './LangSwap';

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
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-5 pb-5 pt-24 md:px-10 lg:pb-7">
        <div className="flex items-center justify-between gap-4">
          <Motion.p
            {...fadeUp(0.05)}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute md:text-[11px]"
          >
            <LangSwap as="span" className="inline-block">
              {t.hero.eyebrow}
            </LangSwap>
          </Motion.p>

          <Motion.span
            {...fadeUp(0.05)}
            className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute sm:inline-flex md:text-[11px]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <LangSwap as="span" className="inline-block">
              {t.hero.availability}
            </LangSwap>
          </Motion.span>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex select-none justify-center lg:top-[3%]"
          >
            <Motion.span
              initial={animate ? { opacity: 0, scale: 0.96 } : false}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-outline block whitespace-nowrap font-display text-[clamp(5rem,25vw,19.5rem)] uppercase leading-none tracking-tight"
            >
              {t.hero.backName}
            </Motion.span>
          </div>

          <div className="relative z-10 grid w-full grid-cols-1 items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,auto)_minmax(0,1fr)] lg:gap-6 xl:gap-10">
            <div className="min-w-0 lg:pb-10">
              <h1 className="leading-[0.84] tracking-tight">
                <LangSwap
                  as="span"
                  className="block font-display text-[clamp(2.1rem,3.6vw,3.15rem)] uppercase leading-[0.9] tracking-tight text-ink"
                >
                  {t.hero.line1}
                </LangSwap>
                <LangSwap
                  as="span"
                  delay={0.04}
                  className="mt-1 block font-serif text-[clamp(3.6rem,6.9vw,6.4rem)] italic leading-[0.8] text-accent"
                >
                  {t.hero.line2}
                </LangSwap>
              </h1>

              <LangSwap
                as="p"
                className="mt-6 max-w-md text-sm leading-relaxed text-mute md:text-base"
              >
                {t.hero.intro}
              </LangSwap>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] pb-3 sm:max-w-[340px] lg:w-[clamp(290px,27vw,410px)] lg:max-w-none">
              <div
                className="pointer-events-none absolute inset-x-4 bottom-0 top-10 z-0 rounded-[3rem] bg-accent/15 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-3 bottom-0 top-5 translate-x-3 translate-y-2 rounded-[2.5rem] rounded-t-full bg-ink"
                aria-hidden="true"
              />
              <Motion.div
                initial={animate ? { opacity: 0, y: 36 } : false}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[5px] border-paper bg-accent shadow-red"
              >
                <div className="relative aspect-[4/5]">
                  <img
                    src={shared.photos.portrait}
                    alt={t.hero.portraitAlt}
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_4%]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-0 bottom-5 mx-auto w-max rounded-full bg-ink/85 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper backdrop-blur">
                    <LangSwap as="span" className="inline-block">
                      {t.hero.role}
                    </LangSwap>
                  </span>
                </div>
              </Motion.div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 lg:items-end lg:pb-10 lg:text-right">
              <Motion.div
                {...fadeUp(0.36)}
                className="flex flex-wrap items-center gap-3 lg:justify-end"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink shadow-red transition-transform hover:-translate-y-0.5"
                >
                  <LangSwap as="span" className="inline-block">
                    {t.hero.explore}
                  </LangSwap>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={shared.cv}
                  download="Aidul_Akbari_CV.pdf"
                  className="inline-flex h-12 shrink-0 items-center whitespace-nowrap rounded-full border border-ink/20 bg-paper/60 px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <LangSwap as="span" className="inline-block">
                    {t.ui.downloadCv}
                  </LangSwap>
                </a>
              </Motion.div>

              <Motion.div {...fadeUp(0.44)} className="flex flex-wrap gap-2 lg:justify-end">
                {t.hero.badges.map((badge, index) => (
                  <span
                    key={`${badge.value}-${index}`}
                    className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-3 ${
                      index === 0
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule bg-paper/80 text-ink shadow-soft backdrop-blur'
                    }`}
                  >
                    <span
                      className={`font-display text-3xl leading-none ${
                        index === 0 ? 'text-accent-ink' : 'text-accent'
                      }`}
                    >
                      {badge.value}
                    </span>
                    <LangSwap
                      as="span"
                      className="max-w-[150px] text-left font-mono text-[9px] uppercase leading-tight tracking-[0.12em] opacity-80"
                    >
                      {badge.label}
                    </LangSwap>
                  </span>
                ))}
              </Motion.div>
            </div>
          </div>
        </div>

        <Motion.div
          {...fadeUp(0.52)}
          className="relative z-10 mt-6 flex items-center justify-between gap-5 border-t border-rule pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
        >
          <LangSwap as="span" className="text-ink">
            {t.hero.index}
          </LangSwap>
          <span className="inline-flex items-center gap-2">
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
            <LangSwap as="span">{t.hero.scroll}</LangSwap>
          </span>
        </Motion.div>
      </div>
    </section>
  );
}
