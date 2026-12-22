import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import { useSite } from '../context/site';
import LangSwap from './LangSwap';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisual';

gsap.registerPlugin(ScrollTrigger);

const pad = (value) => String(value).padStart(2, '0');

function WorkHeader({ activeIndex, total, pinned, label, hint, totalLabel }) {
  const progress = pinned ? ((activeIndex + 1) / total) * 100 : 100;

  return (
    <div className="flex items-end justify-between gap-6 px-5 md:px-10 lg:mx-auto lg:w-full lg:max-w-[1400px]">
      <div>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          <span className="text-accent">(02)</span>
          <span className="h-px w-8 bg-rule" />
          <LangSwap as="span">{label}</LangSwap>
        </p>
        {!pinned && (
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6.6vw,5rem)] uppercase leading-[0.9] tracking-tight">
            <LangSwap as="span" className="block">
              {hint}
            </LangSwap>
          </h2>
        )}
      </div>

      <div className="shrink-0 text-right">
        {pinned ? (
          <p className="font-display text-3xl leading-none tracking-wide md:text-5xl">
            {pad(activeIndex + 1)}
            <span className="text-mute"> / {pad(total)}</span>
          </p>
        ) : (
          <p className="font-display text-3xl leading-none tracking-wide md:text-5xl">
            {pad(total)}
            <span className="ml-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-mute">
              <LangSwap as="span" className="inline-block">
                {totalLabel}
              </LangSwap>
            </span>
          </p>
        )}
        <div className="mt-3 h-[3px] w-28 overflow-hidden rounded-full bg-rule md:w-44">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function ProjectActions({ project, onOpen }) {
  const { t } = useSite();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink shadow-red transition-transform hover:-translate-y-0.5"
      >
        {t.ui.openCaseStudy}
        <ArrowUpRight className="h-4 w-4" />
      </button>
      {project.links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/20 px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {link.label}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function ProjectDetails({ project, onOpen }) {
  const { lang, t } = useSite();
  const tx = project.text[lang];

  return (
    <LangSwap>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        ({project.number}) · {t.work.filters[project.category]} · {project.year}
      </p>
      <h3 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,5rem)] uppercase leading-[0.9] tracking-tight">
        {project.title}
      </h3>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{tx.subtitle}</p>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mute md:text-base">{tx.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-rule bg-paper/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-mute"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-7">
        <ProjectActions project={project} onOpen={onOpen} />
      </div>
    </LangSwap>
  );
}

export default function Work() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia('(min-width: 1024px)').matches
  );
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);
  const pinRef = useRef(null);
  const pinned = isDesktop && !reduce;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => setIsDesktop(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!pinned) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: pinRef.current,
      start: 'top top',
      end: () => `+=${(projects.length - 1) * window.innerHeight}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setActive(Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1))));
      },
    });

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(frame);
      trigger.kill();
    };
  }, [pinned]);

  const current = projects[active] ?? projects[0];

  return (
    <section id="work" className="relative bg-paper">
      {pinned ? (
        <div ref={pinRef} className="relative flex h-screen flex-col overflow-hidden pb-6 pt-24">
          <div className="glow-warm pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

          <div className="relative">
            <WorkHeader
              activeIndex={active}
              total={projects.length}
              pinned
              label={t.work.label}
              hint={t.work.label}
              totalLabel={t.work.totalLabel}
            />
          </div>

          <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-[0.95fr_1.15fr_0.68fr] items-center gap-4 overflow-hidden px-10 py-4">
            <div className="min-w-0">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectDetails project={current} onOpen={setSelected} />
                </Motion.div>
              </AnimatePresence>
            </div>

            <div className="relative min-w-0">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 28, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: -4 }}
                  exit={{ opacity: 0, y: -18, rotate: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectVisual project={current} />
                </Motion.div>
              </AnimatePresence>
            </div>

            <div className="relative hidden h-full min-w-0 overflow-hidden lg:block" aria-hidden="true">
              <div
                className="absolute inset-0 bg-accent"
                style={{ clipPath: 'polygon(24% 0, 100% 0, 100% 100%, 0 100%)' }}
              />
              <div className="relative z-10 flex h-full flex-col items-end justify-center pr-4 text-right text-accent-ink">
                <LangSwap
                  as="p"
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/80"
                >
                  {t.work.filters[current.category]}
                </LangSwap>
                <div className="flex min-h-[clamp(4.5rem,7vw,7rem)] items-center justify-end">
                  <AnimatePresence mode="wait" initial={false}>
                    <Motion.span
                      key={current.id}
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="block font-display text-[clamp(4.5rem,7.6vw,7.6rem)] leading-[0.78] tracking-tight"
                    >
                      {pad(active + 1)}
                    </Motion.span>
                  </AnimatePresence>
                </div>
                <LangSwap
                  as="p"
                  className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink/80"
                >
                  {pad(projects.length)} · {t.work.totalLabel}
                </LangSwap>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-4 px-10 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
            <span className="inline-flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-accent" />
              <LangSwap as="span">{t.work.scrollHint}</LangSwap>
            </span>
            <a
              href="https://github.com/AkbariAidul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
            >
              <LangSwap as="span">{t.work.more}</LangSwap>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1400px] py-24 md:py-28">
          <WorkHeader
            activeIndex={projects.length - 1}
            total={projects.length}
            pinned={false}
            label={t.work.label}
            hint={t.work.shipped}
            totalLabel={t.work.totalLabel}
          />

          <div className="mt-12 grid gap-8 px-5 md:grid-cols-2 md:px-10">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="flex flex-col rounded-[2rem] border border-rule/80 bg-paper/70 p-4 shadow-soft backdrop-blur md:p-5"
              >
                <ProjectVisual project={project} />
                <div className="mt-6 flex flex-1 flex-col">
                  <ProjectDetails project={project} onOpen={setSelected} />
                </div>
                <span className="sr-only">Project {index + 1}</span>
              </article>
            ))}
          </div>

          <div className="mt-10 px-5 md:px-10">
            <a
              href="https://github.com/AkbariAidul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <LangSwap as="span">{t.work.more}</LangSwap>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
