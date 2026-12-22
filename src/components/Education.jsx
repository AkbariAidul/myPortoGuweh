import { motion as Motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { lang, t } = useSite();
  const reduce = useReducedMotion();

  return (
    <section id="education" className="relative overflow-hidden bg-panel/45 py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          align="center"
          index={t.education.index}
          label={t.education.label}
          titleTop={t.education.titleTop}
          titleAccent={t.education.titleAccent}
          description={t.education.description}
        />

        <div className="mx-auto mt-12 max-w-5xl rounded-[2.25rem] border border-rule/70 bg-white p-5 shadow-soft md:p-8">
          <div className="flex items-center gap-3 border-b border-rule pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
              <GraduationCap className="h-5 w-5" />
            </span>
            <LangSwap as="p" className="font-display text-2xl font-semibold leading-none">
              {t.education.label}
            </LangSwap>
          </div>

          <div>
            {education.map((item, index) => {
              const tx = item.text[lang];
              const period = item.period[lang];
              const badge = item.badge[lang];

              return (
                <Motion.article
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4 border-b border-rule/70 py-6 last:border-b-0 last:pb-0 md:grid-cols-[auto_minmax(0,1fr)] md:gap-6"
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-rule bg-paper p-2 ${
                      item.id === 'polihasnur' ? 'md:h-16 md:w-24' : ''
                    }`}
                  >
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={tx.school}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-7 w-7 text-accent" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <LangSwap
                        as="span"
                        className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-accent"
                      >
                        {badge}
                      </LangSwap>
                      <LangSwap
                        as="span"
                        className="inline-flex whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-paper"
                      >
                        {period}
                      </LangSwap>
                    </div>

                    <LangSwap
                      as="h3"
                      className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl"
                    >
                      {tx.school}
                    </LangSwap>
                    <LangSwap as="p" className="mt-1 text-sm font-semibold text-accent">
                      {tx.degree}
                    </LangSwap>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.12em] text-mute">
                      {tx.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-accent" />
                          <LangSwap as="span" className="inline-block">
                            {tx.location}
                          </LangSwap>
                        </span>
                      )}
                      {tx.gpa && (
                        <span className="inline-flex items-center gap-1.5">
                          <LangSwap as="span" className="inline-block">
                            {tx.gpaLabel}
                          </LangSwap>
                          <span className="font-semibold text-ink">{tx.gpa}</span>
                        </span>
                      )}
                    </div>

                    <LangSwap as="p" className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">
                      {tx.description}
                    </LangSwap>

                    {tx.points?.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {tx.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2.5 text-xs leading-relaxed text-mute md:text-sm"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <LangSwap as="span" className="min-w-0 flex-1">
                              {point}
                            </LangSwap>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                </Motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
