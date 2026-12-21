import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experience, shared } from '../data/content';
import { useSite } from '../context/site';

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
        className="absolute left-[-9px] top-1.5 h-4 w-4 rounded-full border-[3px] border-paper bg-accent shadow-red"
        aria-hidden="true"
      />
      {children}
    </Motion.li>
  );
}

export default function Journey() {
  const { lang, t } = useSite();
  const reduce = useReducedMotion();
  const education = t.journey.education;

  return (
    <section id="journey" className="relative overflow-hidden bg-panel/40 py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
        <div className="relative order-2 mx-auto flex h-[460px] w-full max-w-lg items-end justify-center sm:h-[540px] lg:order-none lg:h-[680px] lg:max-w-none">
          <span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(8.5rem,24vw,19rem)] leading-none"
          >
            2026
          </span>
          <img
            src={shared.photos.portrait}
            alt={t.journey.portraitAlt}
            loading="lazy"
            className="relative z-10 h-[96%] w-auto max-w-none object-contain object-bottom drop-shadow-2xl"
          />
          <span className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-rule bg-paper/85 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute shadow-soft backdrop-blur">
            {t.journey.since}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            <span className="text-accent">({t.journey.index})</span>
            <span className="h-px w-8 bg-rule" />
            <span>{t.journey.label}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] uppercase leading-[0.88] tracking-tight">
            <span className="block text-ink">{t.journey.titleTop}</span>
            <span className="block text-accent">{t.journey.titleAccent}</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-mute md:text-base">
            {t.journey.description}
          </p>

          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            {t.journey.timelineLabel}
          </p>

          <ol className="mt-5 space-y-8 border-l-2 border-accent/25 pl-0">
            {experience.map((item, index) => {
              const tx = item.text[lang];
              const period = typeof item.period === 'string' ? item.period : item.period[lang];
              const type = typeof item.type === 'string' ? item.type : item.type[lang];

              return (
                <TimelineItem key={item.id} delay={index * 0.04} reduce={reduce}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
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
                    </div>

                    {item.photo && (
                      <img
                        src={item.photo}
                        alt={`${tx.company} — ${tx.role}`}
                        loading="lazy"
                        className={`h-24 w-28 shrink-0 rotate-2 rounded-2xl border-4 border-paper object-cover shadow-card sm:h-28 sm:w-36 ${
                          index % 2 === 0 ? '-rotate-2' : 'rotate-2'
                        }`}
                      />
                    )}
                  </div>
                </TimelineItem>
              );
            })}

            <TimelineItem delay={0.08} reduce={reduce}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-accent">{education.period}</span>
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-paper">
                      {t.journey.educationLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl uppercase leading-tight tracking-wide md:text-3xl">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-ink/85">{education.school}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
                    {education.location} · GPA {education.gpa}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-mute">{education.note}</p>
                </div>

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-rule bg-paper p-2.5 shadow-soft sm:h-24 sm:w-24">
                  <img
                    src={shared.educationImage}
                    alt={education.school}
                    loading="lazy"
                    className="max-h-full w-auto object-contain"
                  />
                </div>
              </div>
            </TimelineItem>
          </ol>
        </div>
      </div>
    </section>
  );
}
