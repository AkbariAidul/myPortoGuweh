import { motion as Motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Compass,
  Cloud,
  Database,
  Globe,
  Layers,
  Palette,
  Smartphone,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

const toolIcons = [
  Code2,
  Layers,
  Zap,
  Code2,
  Database,
  Cloud,
  Database,
  Terminal,
  Globe,
  Layers,
  Code2,
  Palette,
  Compass,
  Workflow,
];

export default function Toolkit() {
  const { t } = useSite();
  const reduce = useReducedMotion();

  return (
    <section id="toolkit" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          align="center"
          index={t.toolkit.index}
          label={t.toolkit.label}
          titleTop={t.toolkit.titleTop}
          titleAccent={t.toolkit.titleAccent}
        />

        <div className="mt-5 flex justify-center">
          <LangSwap
            as="span"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-accent-ink shadow-red"
          >
            {t.toolkit.centerNote}
          </LangSwap>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {t.toolkit.chips.map((chip, index) => {
            const Icon = toolIcons[index] ?? Smartphone;

            return (
              <Motion.div
                key={chip}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (index % 7) * 0.035, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-center rounded-[1.75rem] border border-rule/70 bg-white px-3 py-5 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    index % 4 === 3
                      ? 'bg-ink text-paper'
                      : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-ink'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <LangSwap as="span" className="mt-3 text-sm font-semibold text-ink">
                  {chip}
                </LangSwap>
                <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-mute">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
