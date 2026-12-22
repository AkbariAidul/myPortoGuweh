import { motion as Motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';

export default function About() {
  const { t } = useSite();
  const reduce = useReducedMotion();

  const rise = {
    initial: reduce ? false : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
        <Motion.div {...rise} className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-rule/70 bg-ink shadow-card">
            <img
              src={shared.photos.shift}
              alt={t.about.portraitAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-ink/30"
              aria-hidden="true"
            />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/25 bg-ink/35 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper backdrop-blur">
                <MapPin className="h-3 w-3 text-accent" />
                <LangSwap as="span" className="inline-block">
                  {t.about.locationBadge}
                </LangSwap>
              </span>
              <span className="font-serif text-3xl italic leading-none text-accent-ink">AA</span>
            </div>
            <div className="absolute inset-x-5 bottom-5">
              <LangSwap
                as="p"
                className="max-w-xs font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] italic leading-[0.92] text-accent-ink"
              >
                {t.about.posterLine}
              </LangSwap>
            </div>
          </div>

          <span className="absolute -bottom-4 right-4 hidden rotate-3 rounded-2xl bg-accent px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-ink shadow-red sm:block">
            {t.hero.badges[0].value}{' '}
            <LangSwap as="span" className="inline-block">
              {t.hero.badges[0].label}
            </LangSwap>
          </span>
        </Motion.div>

        <div className="min-w-0">
          <Motion.div
            {...rise}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute"
          >
            <span className="text-accent">({t.about.index})</span>
            <span className="h-px w-8 bg-rule" />
            <LangSwap as="span">{t.about.label}</LangSwap>
          </Motion.div>

          <LangSwap
            as="p"
            className="mt-6 max-w-3xl font-display text-[clamp(1.5rem,2.7vw,2.35rem)] font-semibold leading-[1.18] tracking-tight"
          >
            {t.about.lead.map((part, index) =>
              part.accent ? (
                <span
                  key={index}
                  className="font-serif text-[1.14em] font-normal italic leading-[0.9] text-accent"
                >
                  {part.text}
                </span>
              ) : (
                <span key={index}>{part.text}</span>
              )
            )}
          </LangSwap>

          <LangSwap as="p" className="mt-6 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
            {t.about.body}
          </LangSwap>

          <Motion.div {...rise} className="mt-6 flex flex-wrap gap-2">
            {t.about.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-rule bg-paper/70 px-3.5 py-1.5 text-xs font-medium text-ink/80"
              >
                <LangSwap as="span" className="inline-block">
                  {badge}
                </LangSwap>
              </span>
            ))}
          </Motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.proof.stats.map((stat, index) => (
              <Motion.div
                key={stat.value}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-rule/80 bg-paper/75 p-4 shadow-soft backdrop-blur md:p-5"
              >
                <p
                  className={`font-display text-3xl leading-none md:text-4xl ${
                    index === 0 ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {stat.value}
                </p>
                <LangSwap
                  as="p"
                  className="mt-2 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-mute"
                >
                  {stat.label}
                </LangSwap>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
