import { motion as Motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';

export default function Education() {
  const { lang, t } = useSite();
  const reduce = useReducedMotion();

  return (
    <section id="education" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(45% 48% at 82% 18%, rgb(var(--c-accent) / 0.28), transparent 72%), radial-gradient(40% 42% at 12% 78%, rgb(255 170 120 / 0.12), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
              <span className="text-accent-ink">({t.education.index})</span>
              <span className="h-px w-8 bg-paper/25" />
              <LangSwap as="span">{t.education.label}</LangSwap>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.8rem,6.6vw,5.6rem)] uppercase leading-[0.88] tracking-tight">
              <LangSwap as="span" className="block text-paper">
                {t.education.titleTop}
              </LangSwap>
              <LangSwap
                as="span"
                delay={0.04}
                className="block font-serif text-[1.08em] font-normal italic normal-case leading-[0.85] tracking-tight text-accent"
              >
                {t.education.titleAccent}
              </LangSwap>
            </h2>
          </div>

          <LangSwap
            as="p"
            className="max-w-xl text-sm leading-relaxed text-paper/65 md:text-base lg:justify-self-end"
          >
            {t.education.description}
          </LangSwap>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {education.map((item, index) => {
            const tx = item.text[lang];
            const period = item.period[lang];
            const badge = item.badge[lang];
            const red = index === 1;

            return (
              <Motion.article
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col overflow-hidden rounded-[2.25rem] p-6 shadow-card md:p-8 ${
                  red
                    ? 'bg-accent text-accent-ink'
                    : 'bg-paper text-ink ring-1 ring-paper/20'
                }`}
              >
                {!red ? (
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 right-3 select-none font-display text-[8.5rem] leading-none tracking-tight text-accent-ink/15 md:text-[10rem]"
                  >
                    2024
                  </span>
                )}

                <div className="relative flex flex-wrap items-start justify-between gap-4">
                  <div
                    className={`flex items-center justify-center rounded-2xl bg-paper p-2.5 shadow-soft ${
                      item.id === 'polihasnur'
                        ? 'h-16 w-36 md:h-20 md:w-48'
                        : 'h-16 w-16 md:h-20 md:w-20'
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
                      <GraduationCap className="h-8 w-8 text-accent" />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${
                        red ? 'bg-accent-ink text-accent' : 'bg-ink text-paper'
                      }`}
                    >
                      <LangSwap as="span" className="inline-block">
                        {badge}
                      </LangSwap>
                    </span>
                    <LangSwap
                      as="span"
                      className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-65"
                    >
                      {period}
                    </LangSwap>
                  </div>
                </div>

                <div className="relative mt-6 flex flex-1 flex-col">
                  <LangSwap
                    as="p"
                    className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                      red ? 'text-accent-ink/80' : 'text-accent'
                    }`}
                  >
                    {tx.school}
                  </LangSwap>
                  <LangSwap
                    as="h3"
                    delay={0.03}
                    className="mt-2 font-display text-[clamp(1.8rem,3vw,2.8rem)] uppercase leading-[0.95] tracking-wide"
                  >
                    {tx.degree}
                  </LangSwap>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
                    {tx.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className={`h-3 w-3 ${red ? 'text-accent-ink' : 'text-accent'}`} />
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
                        <span className={`font-semibold ${red ? 'text-accent-ink' : 'text-accent'}`}>
                          {tx.gpa}
                        </span>
                      </span>
                    )}
                  </div>

                  <LangSwap as="p" className="mt-5 max-w-xl text-sm leading-relaxed opacity-80">
                    {tx.description}
                  </LangSwap>

                  {tx.points?.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-current/15 pt-4">
                      {tx.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2.5 text-xs leading-relaxed opacity-85 md:text-sm"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              red ? 'bg-accent-ink' : 'bg-accent'
                            }`}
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
    </section>
  );
}
