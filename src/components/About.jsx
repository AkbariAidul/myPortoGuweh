import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { getExperienceYears, shared } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

export default function About() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const stats = [
    { value: t.hero.badges[0].value, label: t.hero.badges[0].label },
    { value: `${getExperienceYears()}+`, label: t.hero.experienceLabel },
    ...t.proof.stats.slice(1),
  ];

  const rise = {
    initial: reduce ? false : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section id="about" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
        <Motion.div {...rise} className="relative mx-auto w-full min-w-0 max-w-[430px]">
          <div className="relative mx-auto aspect-[4/5] w-[86%] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-accent p-2 shadow-red">
            <img
              src={shared.photos.shift}
              srcSet={`${shared.photos.shift480} 480w, ${shared.photos.shift600} 600w, ${shared.photos.shift} 800w`}
              sizes="(min-width: 1024px) 370px, 86vw"
              width={800}
              height={1065}
              alt={t.about.portraitAlt}
              loading="lazy"
              className="h-full w-full rounded-t-full rounded-b-[2rem] bg-paper object-cover object-top"
            />
            <span className="absolute bottom-5 left-1/2 inline-flex max-w-[88%] -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-[9px] font-semibold text-ink shadow-card sm:text-[10px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <LangSwap as="span" className="inline-block truncate">
                {t.hero.role}
              </LangSwap>
            </span>
          </div>

          <div className="absolute left-0 top-10 z-20 inline-flex items-center gap-2.5 rounded-[1.25rem] border border-rule bg-white p-2.5 pr-4 shadow-card sm:left-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-display text-2xl font-semibold leading-none text-ink">
                {t.hero.badges[0].value}
              </span>
              <LangSwap
                as="span"
                className="mt-1 block text-left font-mono text-[8px] uppercase tracking-[0.1em] text-mute"
              >
                {t.hero.badges[0].label}
              </LangSwap>
            </span>
          </div>

          <LangSwap
            as="p"
            className="mt-4 text-right font-serif text-2xl italic leading-none text-accent"
          >
            {t.about.posterLine}
          </LangSwap>
        </Motion.div>

        <div className="min-w-0">
          <Motion.div {...rise}>
            <SectionHeading
              index={t.about.index}
              label={t.about.label}
              titleTop={t.about.titleTop}
              titleAccent={t.about.titleAccent}
            />
          </Motion.div>

          <LangSwap
            as="p"
            className="mt-6 max-w-3xl text-lg font-semibold leading-relaxed tracking-tight text-ink md:text-xl"
          >
            {t.about.lead.map((part, index) =>
              part.accent ? (
                <span
                  key={index}
                  className="font-serif text-[1.2em] font-normal italic leading-[0.9] text-accent-deep"
                >
                  {part.text}
                </span>
              ) : (
                <span key={index}>{part.text}</span>
              )
            )}
          </LangSwap>

          {t.about.body.map((paragraph, index) => (
            <LangSwap
              key={index}
              as="p"
              className={`${index === 0 ? 'mt-4' : 'mt-3'} max-w-2xl text-sm leading-relaxed text-mute md:text-base`}
            >
              {paragraph}
            </LangSwap>
          ))}

          <Motion.div {...rise} className="mt-5 flex flex-wrap gap-2">
            {t.about.badges.map((badge, index) => (
              <span
                key={badge}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  index === 0
                    ? 'bg-ink text-paper'
                    : 'border border-rule bg-white text-ink'
                }`}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <LangSwap as="span" className="inline-block">
                  {badge}
                </LangSwap>
              </span>
            ))}
          </Motion.div>

          <Motion.div {...rise} className="mt-7">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-rule py-6 sm:grid-cols-5 sm:gap-x-4 lg:gap-x-6">
              {stats.map((stat, index) => (
                <div
                  key={`${stat.label}-${index}`}
                  className="sm:border-l sm:border-rule sm:pl-4 sm:first:border-l-0 sm:first:pl-0 lg:pl-5"
                >
                  <p
                    className={`font-display text-3xl font-semibold leading-none tracking-tight md:text-4xl ${
                      index < 2 ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {stat.value}
                  </p>
                  <LangSwap
                    as="p"
                    className="mt-2 font-mono text-[9px] uppercase leading-snug tracking-[0.12em] text-mute"
                  >
                    {stat.label}
                  </LangSwap>
                </div>
              ))}
            </div>
          </Motion.div>

          <Motion.div {...rise} className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-white py-2 pl-2 pr-4 text-xs font-semibold text-ink shadow-soft">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <LangSwap as="span" className="inline-block">
                {t.about.locationBadge}
              </LangSwap>
            </span>
            <a
              href={`mailto:${shared.email}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-white py-2 pl-2 pr-4 text-xs font-semibold text-ink shadow-soft transition-colors hover:border-accent hover:text-accent-deep"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Mail className="h-3.5 w-3.5" />
              </span>
              {shared.email}
            </a>
            <a
              href={`https://wa.me/${shared.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-white py-2 pl-2 pr-4 text-xs font-semibold text-ink shadow-soft transition-colors hover:border-accent hover:text-accent-deep"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Phone className="h-3.5 w-3.5" />
              </span>
              {shared.whatsappDisplay}
            </a>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
