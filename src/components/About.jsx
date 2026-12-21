import { motion as Motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';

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
          <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[2.5rem] border border-rule/70 bg-panel/60 shadow-card">
            <div
              className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-orange-200/20"
              aria-hidden="true"
            />
            <img
              src={shared.photos.portrait}
              alt={t.about.portraitAlt}
              loading="lazy"
              className="relative z-10 h-[102%] w-auto max-w-none object-contain object-bottom"
            />
            <span className="absolute left-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mute backdrop-blur">
              <MapPin className="h-3 w-3 text-accent" />
              {t.about.locationBadge}
            </span>
          </div>
        </Motion.div>

        <div className="min-w-0">
          <Motion.div {...rise} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            <span className="text-accent">({t.about.index})</span>
            <span className="h-px w-8 bg-rule" />
            <span>{t.about.label}</span>
          </Motion.div>

          <Motion.p
            {...rise}
            className="mt-6 max-w-3xl text-[clamp(1.45rem,2.9vw,2.5rem)] font-semibold leading-[1.2] tracking-tight"
          >
            {t.about.lead.map((part, index) =>
              part.accent ? (
                <span key={index} className="text-accent">
                  {part.text}
                </span>
              ) : (
                <span key={index}>{part.text}</span>
              )
            )}
          </Motion.p>

          <Motion.p {...rise} className="mt-6 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
            {t.about.body}
          </Motion.p>

          <Motion.div {...rise} className="mt-6 flex flex-wrap gap-2">
            {t.about.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-rule bg-paper/70 px-3.5 py-1.5 text-xs font-medium text-ink/80"
              >
                {badge}
              </span>
            ))}
          </Motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.proof.stats.map((stat, index) => (
              <Motion.div
                key={stat.label}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-rule/80 bg-paper/75 p-4 shadow-soft backdrop-blur md:p-5"
              >
                <p className={`font-display text-3xl leading-none md:text-4xl ${index === 0 ? 'text-accent' : 'text-ink'}`}>
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-mute">
                  {stat.label}
                </p>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
