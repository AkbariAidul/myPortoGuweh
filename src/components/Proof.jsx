import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

export default function Proof() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const { credentials } = t.proof;
  const certCount = credentials.filter((item) => item.type === 'cert').length;
  const awardCount = credentials.filter((item) => item.type === 'award').length;

  return (
    <section id="proof" className="relative overflow-hidden bg-panel/45 py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          align="center"
          index={t.proof.index}
          label={t.proof.label}
          titleTop={t.proof.titleTop}
          titleAccent={t.proof.titleAccent}
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <LangSwap
            as="span"
            className="rounded-full border border-rule bg-white px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-mute"
          >
            {t.proof.credentialsLabel}
          </LangSwap>
          <LangSwap
            as="span"
            className="rounded-full bg-ink px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-paper"
          >
            {certCount} {t.proof.credentialPlurals.cert} · {awardCount}{' '}
            {t.proof.credentialPlurals.award}
          </LangSwap>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {credentials.map((item, index) => {
            const isAward = item.type === 'award';
            const Icon = isAward ? Award : BadgeCheck;

            return (
              <Motion.article
                key={`${item.type}-${item.year}-${index}`}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex overflow-hidden rounded-[2rem] border border-rule/70 bg-white p-5 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1 select-none font-display text-[5.5rem] font-semibold leading-none text-ink/[0.05]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <LangSwap className="relative flex h-full w-full flex-col items-center">
                  <span
                    className={`mx-auto flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${
                      isAward
                        ? 'bg-accent text-accent-ink shadow-red'
                        : 'border-2 border-dashed border-accent/45 bg-accent/5 text-accent'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>

                  <p className="mt-4 rounded-full bg-panel/60 px-2.5 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-mute">
                    {t.proof.credentialTypes[item.type]}
                  </p>

                  <h3 className="mt-3 font-display text-lg font-semibold leading-tight tracking-tight md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-mute">{item.issuer}</p>

                  <p className="mt-auto pt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                    {item.year}
                  </p>
                </LangSwap>
              </Motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
