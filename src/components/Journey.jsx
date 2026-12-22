import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experience, shared } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';

function TimelineItem({ children, delay = 0, reduce }) {
  return (
    <Motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-7"
    >
      <span
        className="absolute left-[-9px] top-1.5 h-4 w-4 rounded-full border-[3px] border-panel bg-accent shadow-red"
        aria-hidden="true"
      />
      {children}
    </Motion.li>
  );
}

export default function Journey() {
  const { lang, t } = useSite();
  const reduce = useReducedMotion();
  const ev = experience.find((item) => item.id === 'ev-lentera');
  const shift = experience.find((item) => item.id === 'shift-digital');

  return (
    <section id="journey" className="relative overflow-hidden bg-panel/40 py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
        <div className="relative order-2 mx-auto h-[470px] w-full max-w-lg sm:h-[580px] lg:order-none lg:h-[720px] lg:max-w-none">
          <span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute left-1/2 top-[4%] -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(8rem,23vw,18rem)] leading-none"
          >
            2026
          </span>

          <Motion.div
            initial={reduce ? false : { opacity: 0, y: 26, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 z-10 w-[63%] overflow-hidden rounded-[2rem] border-[6px] border-paper bg-panel shadow-card"
          >
            <img
              src={shared.photos.ev}
              alt={`${ev.text[lang].company} — ${ev.text[lang].role}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
              {ev.text[lang].company}
            </span>
          </Motion.div>

          <Motion.div
            initial={reduce ? false : { opacity: 0, y: 26, rotate: 7 }}
            whileInView={{ opacity: 1, y: 0, rotate: 4 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[24%] z-20 w-[53%] overflow-hidden rounded-[2rem] border-[6px] border-paper bg-panel shadow-card"
          >
            <img
              src={shared.photos.shift}
              alt={`${shift.text[lang].company} — ${shift.text[lang].role}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
              {shift.text[lang].company}
            </span>
          </Motion.div>

          <span className="absolute bottom-7 right-2 z-30 -rotate-2 rounded-full bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink shadow-red">
            <LangSwap as="span" className="inline-block">
              {t.journey.since}
            </LangSwap>
          </span>
        </div>

        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            <span className="text-accent">({t.journey.index})</span>
            <span className="h-px w-8 bg-rule" />
            <LangSwap as="span">{t.journey.label}</LangSwap>
          </div>

          <h2 className="mt-4 font-display text-[clamp(2.8rem,6.6vw,5.6rem)] uppercase leading-[0.88] tracking-tight">
            <LangSwap as="span" className="block text-ink">
              {t.journey.titleTop}
            </LangSwap>
            <LangSwap
              as="span"
              delay={0.04}
              className="block font-serif text-[1.08em] font-normal italic normal-case leading-[0.85] tracking-tight text-accent"
            >
              {t.journey.titleAccent}
            </LangSwap>
          </h2>

          <LangSwap as="p" className="mt-5 max-w-xl text-sm leading-relaxed text-mute md:text-base">
            {t.journey.description}
          </LangSwap>

          <LangSwap
            as="p"
            className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-mute"
          >
            {t.journey.timelineLabel}
          </LangSwap>

          <ol className="mt-5 space-y-8 border-l-2 border-accent/25 pl-0">
            {experience.map((item, index) => {
              const tx = item.text[lang];
              const period = typeof item.period === 'string' ? item.period : item.period[lang];
              const type = typeof item.type === 'string' ? item.type : item.type[lang];

              return (
                <TimelineItem key={item.id} delay={index * 0.04} reduce={reduce}>
                  <LangSwap>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-accent">{period}</span>
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-accent">{type}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl uppercase leading-tight tracking-wide md:text-3xl">
                      {tx.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-ink/85">{tx.company}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
                      {tx.location}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-mute">{tx.description}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {tx.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-rule bg-paper/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-mute"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
                      >
                        {tx.company}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </LangSwap>
                </TimelineItem>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
