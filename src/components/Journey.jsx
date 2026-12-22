import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { experience, shared } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

function TimelineItem({ children, delay = 0, reduce }) {
  return (
    <Motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 border-b border-rule/70 py-5 first:pt-0 last:border-b-0 last:pb-0"
    >
      {children}
    </Motion.li>
  );
}

export default function Journey() {
  const { lang, t } = useSite();
  const reduce = useReducedMotion();
  const ev = experience.find((item) => item.id === 'ev-lentera');
  const shift = experience.find((item) => item.id === 'shift-digital');
  const author = experience.find((item) => item.id === 'arsitekdiri');

  return (
    <section id="journey" className="relative overflow-x-clip bg-paper py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          align="center"
          index={t.journey.index}
          label={t.journey.label}
          titleTop={t.journey.titleTop}
          titleAccent={t.journey.titleAccent}
          description={t.journey.description}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
          <Motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[430px] lg:sticky lg:top-24"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] border border-rule/70 bg-accent p-1.5 shadow-red">
                <img
                  src={shared.photos.ev}
                  width={1254}
                  height={1254}
                  alt={`${ev.text[lang].company}, ${ev.text[lang].role}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-t-full rounded-b-[1.7rem] object-cover object-top"
                />
                <span className="absolute bottom-3 left-1/2 w-max max-w-[86%] -translate-x-1/2 truncate rounded-full bg-white/95 px-3 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-ink shadow-soft backdrop-blur">
                  {ev.text[lang].company}
                </span>
              </div>

              <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-rule/70 bg-white p-1.5 shadow-soft">
                <img
                  src={shared.photos.shift}
                  srcSet={`${shared.photos.shift480} 480w, ${shared.photos.shift600} 600w, ${shared.photos.shift} 800w`}
                  sizes="(min-width: 1024px) 210px, 42vw"
                  width={800}
                  height={1065}
                  alt={`${shift.text[lang].company}, ${shift.text[lang].role}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-top"
                />
                <span className="absolute bottom-3 left-1/2 w-max max-w-[86%] -translate-x-1/2 truncate rounded-full bg-white/95 px-3 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-ink shadow-soft backdrop-blur">
                  {shift.text[lang].company}
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <LangSwap
                as="span"
                className="inline-flex items-center gap-2 rounded-full bg-accent-deep px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-ink shadow-red"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" aria-hidden="true" />
                {t.journey.since}
              </LangSwap>
            </div>

            {author && (
              <a
                href={author.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex items-center gap-4 rounded-[2rem] border border-rule/70 bg-white p-3 pr-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="w-20 shrink-0 overflow-hidden rounded-xl border border-rule bg-panel shadow-card">
                  <img
                    src={author.cover}
                    width={744}
                    height={1063}
                    alt={author.text[lang].bookTitle}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <img
                      src={author.logo}
                      width={200}
                      height={200}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-8 w-8 shrink-0 object-contain"
                    />
                    <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-mute">
                      arsitekdiri.id
                    </span>
                  </div>
                  <LangSwap
                    as="p"
                    className="mt-2 font-display text-xl font-semibold leading-tight tracking-tight text-ink"
                  >
                    {author.text[lang].bookTitle}
                  </LangSwap>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <LangSwap
                      as="span"
                      className="font-mono text-[8px] uppercase tracking-[0.12em] text-accent-deep"
                    >
                      {t.journey.bookLabel}
                    </LangSwap>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            )}
          </Motion.div>

          <div className="rounded-[2.25rem] border border-rule/70 bg-white p-5 shadow-soft md:p-8">
            <div className="flex items-center gap-3 border-b border-rule pb-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <LangSwap as="p" className="font-display text-2xl font-semibold leading-none">
                  {t.journey.timelineLabel}
                </LangSwap>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
                  {t.journey.label}
                </p>
              </div>
            </div>

            <ol>
              {experience.map((item, index) => {
                const tx = item.text[lang];
                const period = typeof item.period === 'string' ? item.period : item.period[lang];
                const type = typeof item.type === 'string' ? item.type : item.type[lang];

                return (
                  <TimelineItem key={item.id} delay={index * 0.04} reduce={reduce}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-deep font-display text-sm font-semibold text-accent-ink shadow-red">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <LangSwap className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                        <div>
                          <h3 className="font-display text-xl font-semibold leading-tight tracking-tight md:text-2xl">
                            {tx.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-ink/85">{tx.company}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-accent-deep">
                            {type}
                          </span>
                          <span className="rounded-full bg-ink px-3 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-paper">
                            {period}
                          </span>
                        </div>
                      </div>

                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-mute">
                        {tx.location}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-mute">{tx.description}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {tx.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-rule bg-panel/50 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-mute"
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
                          className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-deep hover:underline"
                        >
                          {item.linkLabel ? item.linkLabel[lang] : tx.company}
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
      </div>
    </section>
  );
}
