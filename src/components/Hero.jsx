import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Briefcase, Quote, Sparkles } from 'lucide-react';
import { getExperienceYears, shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToSection } from '../utils/scroll';
import LangSwap from './LangSwap';
import SocialIcon from './SocialIcon';

export default function Hero({ ready }) {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const animate = !reduce;
  const badges = [
    { ...t.hero.badges[0], Icon: Sparkles },
    { value: `${getExperienceYears()}+`, label: t.hero.experienceLabel, Icon: Briefcase },
  ];

  const fadeUp = (delay) => ({
    initial: animate ? { opacity: 0, y: 28 } : false,
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative overflow-hidden bg-paper">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%]"
        style={{
          background:
            'radial-gradient(56% 58% at 50% 28%, rgb(var(--c-accent) / 0.16), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-5 pb-4 pt-28 md:px-10 md:pt-24">
        <Motion.div {...fadeUp(0.05)} className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            <span className="hidden h-px w-8 bg-accent sm:block" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <LangSwap as="span" className="inline-block">
              {t.hero.eyebrow}
            </LangSwap>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="hidden h-px w-8 bg-accent sm:block" />
          </p>

          <h1
            className="mt-2 leading-[0.86] tracking-tight"
            aria-label={`${t.hero.line1} ${t.hero.line2}`}
          >
            <LangSwap
              as="span"
              className="block font-display text-[clamp(1.65rem,6.8vw,2.8rem)] font-semibold uppercase leading-[0.95] tracking-[0.01em] text-ink"
            >
              {t.hero.line1}
            </LangSwap>
            <LangSwap
              as="span"
              delay={0.04}
              className="mt-1 block font-serif text-[clamp(3.9rem,11.5vw,7.4rem)] font-normal italic leading-[0.78] text-accent"
            >
              {t.hero.line2}
            </LangSwap>
          </h1>

          <LangSwap
            as="p"
            className="mt-3 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-rule bg-white px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-mute shadow-soft sm:text-[10px]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>
              <span className="text-ink">{t.hero.basedIn}</span>{' '}
              <span>{t.hero.location}</span>
            </span>
          </LangSwap>
        </Motion.div>

        <div className="mt-2 grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,auto)_minmax(0,1fr)] lg:gap-4 xl:gap-8">
          <Motion.div
            {...fadeUp(0.2)}
            className="relative order-first mx-auto flex w-full max-w-[430px] flex-col items-center lg:order-none lg:col-start-2 lg:row-start-1 lg:w-[clamp(360px,40vw,600px)] lg:max-w-none"
          >
            <div className="relative flex h-[48vh] min-h-[360px] w-full items-end justify-center sm:h-[52vh] lg:h-[clamp(360px,calc(100vh-23.5rem),540px)]">
              <div
                className="hero-arch pointer-events-none absolute bottom-[14%] left-1/2 z-0 h-[70%] w-[82%] max-w-[440px] -translate-x-1/2 rounded-t-full"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-[8%] left-1/2 z-0 h-[64%] w-[90%] -translate-x-1/2 rounded-full bg-accent/12 blur-3xl"
                aria-hidden="true"
              />
              <Motion.img
                src={shared.photos.portrait}
                alt={t.hero.portraitAlt}
                fetchPriority="high"
                initial={animate ? { opacity: 0, y: 36 } : false}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="hero-blend relative z-10 h-[98%] w-full object-contain object-bottom"
              />
            </div>

            <div className="relative z-20 -mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:-mt-8">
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
                className="inline-flex h-12 shrink-0 items-center whitespace-nowrap rounded-full border border-ink bg-paper px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <LangSwap as="span" className="inline-block">
                  {t.ui.downloadCv}
                </LangSwap>
              </a>
            </div>
          </Motion.div>

          <Motion.div
            {...fadeUp(0.3)}
            className="mx-auto w-full max-w-[430px] lg:mx-0 lg:col-start-1 lg:row-start-1 lg:max-w-[310px] xl:max-w-[340px]"
          >
            <LangSwap as="p" className="text-left text-sm leading-relaxed text-mute md:text-base">
              <Quote
                aria-hidden="true"
                strokeWidth={2}
                className="float-right ml-2 mt-0.5 h-5 w-5 text-accent md:h-6 md:w-6"
              />
              {t.hero.intro.map((part, index) => {
                if (part.accent) {
                  return (
                    <span
                      key={index}
                      className="font-serif text-[1.15em] font-normal italic leading-[0.9] text-accent"
                    >
                      {part.text}
                    </span>
                  );
                }

                if (part.href) {
                  return (
                    <a
                      key={index}
                      href={part.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-[3px] transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {part.text}
                    </a>
                  );
                }

                return <span key={index}>{part.text}</span>;
              })}
            </LangSwap>

            <div className="mt-6 flex flex-wrap gap-3">
              {badges.map((badge, index) => {
                const BadgeIcon = badge.Icon;

                return (
                  <div
                    key={index}
                    className="inline-flex items-center gap-3 rounded-[1.5rem] border border-rule bg-white p-3 pr-5 shadow-soft"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                        index === 0 ? 'bg-accent text-accent-ink' : 'bg-ink text-paper'
                      }`}
                    >
                      <BadgeIcon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-3xl font-semibold leading-none text-ink">
                        {badge.value}
                      </span>
                      <LangSwap
                        as="span"
                        className="mt-1 block text-left font-mono text-[9px] uppercase tracking-[0.12em] text-mute"
                      >
                        {badge.label}
                      </LangSwap>
                    </span>
                  </div>
                );
              })}
            </div>
          </Motion.div>

          <Motion.div
            {...fadeUp(0.38)}
            className="mx-auto flex w-full max-w-[430px] flex-col items-center gap-4 lg:mx-0 lg:col-start-3 lg:row-start-1 lg:items-end lg:text-right"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink shadow-soft sm:text-[10px]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <LangSwap as="span" className="inline-block">
                {t.hero.availability}
              </LangSwap>
            </span>

            <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {t.hero.chips.map((chip, index) => (
                <span
                  key={chip}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-left text-xs font-semibold ${
                    index === 1
                      ? 'bg-accent text-accent-ink shadow-red'
                      : index === 0 || index === 3
                        ? 'bg-ink text-paper'
                        : 'border border-ink/15 bg-white text-ink'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      index === 1 ? 'bg-accent-ink' : 'bg-accent'
                    }`}
                    aria-hidden="true"
                  />
                  <LangSwap as="span" className="inline-block">
                    {chip}
                  </LangSwap>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {shared.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-white text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
                >
                  <SocialIcon label={social.label} className="h-[17px] w-[17px]" />
                </a>
              ))}
            </div>
          </Motion.div>
        </div>

        <Motion.div
          {...fadeUp(0.52)}
          className="relative z-10 mt-2 flex items-center justify-between gap-5 border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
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
