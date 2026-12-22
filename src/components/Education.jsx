import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, MapPin, Users } from 'lucide-react';
import { education } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

const pointIcons = [BookOpen, Users];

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

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          {education.map((item, index) => {
            const tx = item.text[lang];
            const period = item.period[lang];
            const badge = item.badge[lang];
            const [gpaValue, gpaScale] = tx.gpa
              ? tx.gpa.split('/').map((part) => part.trim())
              : [];

            if (index === 0) {
              return (
                <Motion.article
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[2.25rem] border border-rule/70 bg-white p-5 shadow-soft md:p-8"
                >
                  <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_210px]">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <LangSwap
                          as="span"
                          className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-accent-deep"
                        >
                          {badge}
                        </LangSwap>
                        <LangSwap
                          as="span"
                          className="inline-flex rounded-full bg-ink px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-paper"
                        >
                          {period}
                        </LangSwap>
                      </div>

                      <div className="mt-5 flex items-center gap-4">
                        <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl border border-rule bg-paper p-2 shadow-soft">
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
                          <LangSwap
                            as="h3"
                            className="font-display text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[0.95] tracking-tight text-ink"
                          >
                            {tx.school}
                          </LangSwap>
                          <LangSwap as="p" className="mt-2 text-sm font-semibold text-accent-deep">
                            {tx.degree}
                          </LangSwap>
                        </div>
                      </div>

                      {tx.location && (
                        <div className="mt-4 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-mute">
                          <MapPin className="h-3 w-3 shrink-0 text-accent" />
                          <LangSwap as="span" className="inline-block">
                            {tx.location}
                          </LangSwap>
                        </div>
                      )}

                      <LangSwap as="p" className="mt-3 max-w-xl text-sm leading-relaxed text-mute">
                        {tx.description}
                      </LangSwap>
                    </div>

                    <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink p-5 text-paper shadow-card">
                      <span
                        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/25 blur-2xl"
                        aria-hidden="true"
                      />
                      <div className="relative flex items-center justify-between">
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/50">
                          01 / 02
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                      </div>

                      {tx.gpa && (
                        <div className="relative mt-8">
                          <LangSwap
                            as="p"
                            className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/55"
                          >
                            {tx.gpaLabel}
                          </LangSwap>
                          <p className="mt-2 font-display text-5xl font-semibold leading-none tracking-tight text-accent">
                            {gpaValue}
                            {gpaScale && (
                              <span className="ml-1.5 font-sans text-sm font-medium text-paper/50">
                                / {gpaScale}
                              </span>
                            )}
                          </p>
                        </div>
                      )}

                      <div className="relative mt-6 flex items-center gap-2 border-t border-paper/10 pt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/45">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <LangSwap as="span" className="truncate">
                          {tx.school}
                        </LangSwap>
                      </div>
                    </div>
                  </div>

                  {tx.points?.length > 0 && (
                    <div className="mt-6 grid gap-3 border-t border-rule pt-5 md:grid-cols-2">
                      {tx.points.map((point, pointIndex) => {
                        const PointIcon = pointIcons[pointIndex] ?? BookOpen;

                        return (
                          <div
                            key={point}
                            className="flex items-start gap-3 rounded-[1.25rem] border border-rule/70 bg-panel/45 p-3.5"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-accent shadow-soft">
                              <PointIcon className="h-4 w-4" />
                            </span>
                            <LangSwap
                              as="span"
                              className="min-w-0 text-xs leading-relaxed text-mute md:text-sm"
                            >
                              {point}
                            </LangSwap>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Motion.article>
              );
            }

            return (
              <Motion.article
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col overflow-hidden rounded-[2.25rem] bg-ink p-6 text-paper shadow-card md:p-8"
              >
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full border border-paper/10"
                  aria-hidden="true"
                />

                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <LangSwap
                    as="span"
                    className="rounded-full border border-paper/20 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-paper/70"
                  >
                    {badge}
                  </LangSwap>
                  <LangSwap
                    as="span"
                    className="inline-flex rounded-full bg-accent-deep px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-accent-ink"
                  >
                    {period}
                  </LangSwap>
                </div>

                <div className="relative mt-8 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-paper p-2 shadow-card">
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
                  <span className="font-display text-6xl font-semibold leading-none text-paper/10">
                    02
                  </span>
                </div>

                <LangSwap
                  as="h3"
                  className="relative mt-6 font-display text-3xl font-semibold leading-[0.95] tracking-tight md:text-4xl"
                >
                  {tx.school}
                </LangSwap>
                <LangSwap as="p" className="relative mt-2 text-sm font-semibold text-accent">
                  {tx.degree}
                </LangSwap>
                <LangSwap as="p" className="relative mt-4 text-sm leading-relaxed text-paper/65">
                  {tx.description}
                </LangSwap>

                {tx.points?.length > 0 && (
                  <div className="relative mt-5 space-y-2.5">
                    {tx.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 rounded-[1.25rem] border border-paper/10 bg-paper/[0.05] p-3.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                          <Award className="h-4 w-4" />
                        </span>
                        <LangSwap
                          as="span"
                          className="min-w-0 text-xs leading-relaxed text-paper/80 md:text-sm"
                        >
                          {point}
                        </LangSwap>
                      </div>
                    ))}
                  </div>
                )}

                <div className="relative mt-auto flex items-end justify-between gap-4 pt-8">
                  <span className="h-px flex-1 bg-paper/10" aria-hidden="true" />
                  <GraduationCap className="h-10 w-10 text-paper/10" aria-hidden="true" />
                </div>
              </Motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
