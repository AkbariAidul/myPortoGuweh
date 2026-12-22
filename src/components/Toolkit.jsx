import { motion as Motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  ClipboardList,
  Code2,
  Compass,
  Container,
  Database,
  ListChecks,
  MessagesSquare,
  Puzzle,
  RefreshCw,
  Sparkles,
  Timer,
  Workflow,
  Zap,
} from 'lucide-react';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import SectionHeading from './SectionHeading';

const softIcons = [ClipboardList, Puzzle, MessagesSquare, RefreshCw, Timer];
const hardIcons = [ListChecks, Code2, Braces, Zap, Database, Workflow, Container];

export default function Toolkit() {
  const { t } = useSite();
  const reduce = useReducedMotion();

  const groups = [
    {
      key: 'soft',
      label: t.toolkit.softLabel,
      note: t.toolkit.softNote,
      skills: t.toolkit.softSkills,
      icons: softIcons,
      dark: false,
    },
    {
      key: 'hard',
      label: t.toolkit.hardLabel,
      note: t.toolkit.hardNote,
      skills: t.toolkit.hardSkills,
      icons: hardIcons,
      dark: true,
    },
  ];

  return (
    <section id="toolkit" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="glow-warm pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          align="center"
          index={t.toolkit.index}
          label={t.toolkit.label}
          titleTop={t.toolkit.titleTop}
          titleAccent={t.toolkit.titleAccent}
          description={t.toolkit.description}
        />

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          {groups.map((group, groupIndex) => (
            <Motion.div
              key={group.key}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: groupIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-[2.25rem] p-5 md:p-8 ${
                group.dark
                  ? 'bg-ink text-paper shadow-card'
                  : 'border border-rule/70 bg-white shadow-soft'
              }`}
            >
              {group.dark && (
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
                  aria-hidden="true"
                />
              )}

              <div
                className={`relative flex items-center justify-between gap-3 border-b pb-5 ${
                  group.dark ? 'border-paper/10' : 'border-rule'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                      group.dark ? 'bg-accent text-accent-ink' : 'bg-ink text-paper'
                    }`}
                  >
                    {group.dark ? <Code2 className="h-5 w-5" /> : <Compass className="h-5 w-5" />}
                  </span>
                  <div>
                    <LangSwap
                      as="h3"
                      className={`font-display text-2xl font-semibold leading-none ${
                        group.dark ? 'text-paper' : 'text-ink'
                      }`}
                    >
                      {group.label}
                    </LangSwap>
                    <LangSwap
                      as="p"
                      className={`mt-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                        group.dark ? 'text-paper/45' : 'text-mute'
                      }`}
                    >
                      {group.note}
                    </LangSwap>
                  </div>
                </div>
                <span
                  className={`font-display text-3xl font-semibold leading-none ${
                    group.dark ? 'text-paper/25' : 'text-ink/15'
                  }`}
                >
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </div>

              <ul
                className={`relative mt-5 grid gap-2.5 ${
                  group.dark ? 'sm:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {group.skills.map((skill, index) => {
                  const Icon = group.icons[index] ?? Sparkles;
                  const wideTile =
                    group.dark &&
                    group.skills.length % 2 === 1 &&
                    index === group.skills.length - 1;

                  return (
                    <li
                      key={skill}
                      className={`group flex items-center gap-3 rounded-[1.25rem] border px-3.5 py-3 transition-all duration-300 md:px-4 ${
                        group.dark
                          ? 'border-paper/10 bg-paper/[0.04] hover:border-accent/60 hover:bg-paper/[0.07]'
                          : 'border-rule/70 bg-paper/55 hover:border-accent/40 hover:bg-white'
                      } ${wideTile ? 'sm:col-span-2' : ''}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          group.dark
                            ? 'bg-accent/15 text-accent'
                            : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-ink'
                        } transition-colors duration-300`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <LangSwap
                        as="span"
                        className={`min-w-0 flex-1 text-sm font-semibold ${
                          group.dark ? 'text-paper' : 'text-ink'
                        }`}
                      >
                        {skill}
                      </LangSwap>
                      <span
                        className={`font-mono text-[9px] ${
                          group.dark ? 'text-paper/30' : 'text-mute/60'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
