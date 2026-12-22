import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';

export default function Proof() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const { credentials } = t.proof;
  const certCount = credentials.filter((item) => item.type === 'cert').length;
  const awardCount = credentials.filter((item) => item.type === 'award').length;

  return (
    <section id="proof" className="relative overflow-hidden bg-panel/40 py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          <span className="text-accent">({t.proof.index})</span>
          <span className="h-px w-8 bg-rule" />
          <LangSwap as="span">{t.proof.label}</LangSwap>
        </div>

        <h2 className="mt-4 font-display text-[clamp(2.8rem,6.6vw,5.6rem)] uppercase leading-[0.88] tracking-tight">
          <LangSwap as="span" className="block text-ink">
            {t.proof.titleTop}
          </LangSwap>
          <LangSwap
            as="span"
            delay={0.04}
            className="block font-serif text-[1.08em] font-normal italic normal-case leading-[0.85] tracking-tight text-accent"
          >
            {t.proof.titleAccent}
          </LangSwap>
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.proof.stats.map((stat, index) => (
            <Motion.div
              key={stat.value}
              initial={reduce ? false : { opacity: 0, y: 24, rotate: index % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-[1.75rem] p-5 md:p-7 ${
                index % 2 === 0
                  ? 'bg-accent text-accent-ink shadow-red'
                  : 'bg-ink text-paper shadow-card'
              }`}
            >
              <p className="font-display text-5xl leading-none tracking-tight md:text-6xl">
                {stat.value}
              </p>
              <LangSwap
                as="p"
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] opacity-80"
              >
                {stat.label}
              </LangSwap>
            </Motion.div>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <LangSwap
              as="p"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute"
            >
              {t.proof.credentialsLabel}
            </LangSwap>
            <LangSwap
              as="p"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
            >
              {certCount} {t.proof.credentialPlurals.cert} · {awardCount}{' '}
              {t.proof.credentialPlurals.award}
            </LangSwap>
          </div>

          <LangSwap className="hide-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-8 pt-4">
            {credentials.map((item, index) => {
              const isAward = item.type === 'award';
              const dark = index % 3 === 1;
              const Icon = isAward ? Award : BadgeCheck;
              const tone = isAward
                ? 'bg-accent text-accent-ink shadow-red'
                : dark
                  ? 'bg-ink text-paper shadow-card'
                  : 'border border-rule bg-paper text-ink shadow-soft';
              const tilt = index % 2 === 0 ? '-rotate-2' : 'rotate-2';

              return (
                <Motion.article
                  key={`${item.type}-${item.year}-${index}`}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex min-h-[240px] w-[260px] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] p-5 transition-transform duration-300 hover:rotate-0 sm:w-[300px] md:p-6 ${tone} ${tilt}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] opacity-85">
                        <Icon className="h-3.5 w-3.5" />
                        {t.proof.credentialTypes[item.type]}
                      </span>
                      <span className="font-mono text-[10px] opacity-60">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl uppercase leading-[1.02] tracking-wide">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-5 border-t border-current/15 pt-4">
                    <p className="text-xs font-medium opacity-85">{item.issuer}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-65">
                      {item.year}
                    </p>
                  </div>
                </Motion.article>
              );
            })}
          </LangSwap>
        </div>
      </div>
    </section>
  );
}
