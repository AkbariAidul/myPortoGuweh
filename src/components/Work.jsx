import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import { useSite } from '../context/site';
import { getLenis, setScrollTriggerRefresh } from '../utils/scroll';
import LangSwap from './LangSwap';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisual';

const pad = (value) => String(value).padStart(2, '0');

function WorkHeader({ activeIndex, total, pinned, t }) {
  const progress = pinned ? ((activeIndex + 1) / total) * 100 : 100;

  return (
    <div
      className={`mx-auto flex w-full max-w-[1400px] gap-5 px-5 md:px-10 ${
        pinned ? 'items-end justify-between' : 'flex-col items-center text-center'
      }`}
    >
      <div className={pinned ? 'min-w-0' : 'max-w-2xl'}>
        <p
          className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute ${
            pinned ? '' : 'justify-center'
          }`}
        >
          <span className="text-accent-deep">({t.work.index})</span>
          <span className="h-px w-8 bg-rule" />
          <LangSwap as="span">{t.work.label}</LangSwap>
        </p>

        <h2
          className={`font-display font-semibold leading-[0.95] tracking-tight text-ink ${
            pinned
              ? 'mt-2 text-[clamp(1.8rem,3.4vw,3rem)]'
              : 'mt-4 text-[clamp(2.2rem,4.8vw,4.4rem)]'
          }`}
        >
          <LangSwap as="span" className="inline">
            {t.work.titleTop}{' '}
          </LangSwap>
          <LangSwap
            as="span"
            delay={0.04}
            className="inline font-serif text-[1.12em] font-normal italic leading-[0.8] tracking-tight text-accent"
          >
            {t.work.titleAccent}
          </LangSwap>
        </h2>
      </div>

      <div className={`shrink-0 ${pinned ? 'text-right' : 'flex flex-col items-center'}`}>
        {pinned ? (
          <p className="font-display text-3xl font-semibold leading-none tracking-tight md:text-5xl">
            {pad(activeIndex + 1)}
            <span className="text-mute"> / {pad(total)}</span>
          </p>
        ) : (
          <p className="font-display text-2xl font-semibold leading-none tracking-tight md:text-3xl">
            {pad(total)}
            <span className="ml-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-mute">
              <LangSwap as="span" className="inline-block">
                {t.work.totalLabel}
              </LangSwap>
            </span>
          </p>
        )}
        <div
          className={`mt-3 h-[3px] overflow-hidden rounded-full bg-rule ${
            pinned ? 'w-28 md:w-44' : 'w-28'
          }`}
        >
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
        className="inline-flex h-11 items-center gap-2 rounded-full bg-accent-deep px-5 text-sm font-semibold text-accent-ink shadow-red transition-transform hover:-translate-y-0.5"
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
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/20 bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent-deep"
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
      <p className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-deep">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-deep font-semibold text-accent-ink">
          {project.number}
        </span>
        <span>
          {t.work.filters[project.category]} · {project.year}
        </span>
      </p>

      <h3 className="mt-4 font-display text-[clamp(2rem,4.2vw,4rem)] font-semibold uppercase leading-[0.9] tracking-tight">
        {project.title}
      </h3>
      <p className="mt-3 font-serif text-xl italic text-accent-deep md:text-2xl">{tx.subtitle}</p>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-mute md:text-base">
        {tx.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-rule bg-panel/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-mute"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6">
        <ProjectActions project={project} onOpen={onOpen} />
      </div>
    </LangSwap>
  );
}

function WorkCard({ project, index, onOpen }) {
  return (
    <article className="overflow-hidden rounded-[2.25rem] border border-rule/80 bg-white p-4 shadow-soft md:p-6 lg:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
          <ProjectVisual project={project} />
        </div>
        <div className={`min-w-0 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
          <ProjectDetails project={project} onOpen={onOpen} />
        </div>
      </div>
    </article>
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
  const closeModal = useCallback(() => setSelected(null), []);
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

    let cancelled = false;
    let trigger;
    let frame;
    let lenis;
    let onLenisScroll;

    const setup = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      trigger = ScrollTrigger.create({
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

      lenis = getLenis();
      onLenisScroll = () => ScrollTrigger.update();
      lenis?.on('scroll', onLenisScroll);
      setScrollTriggerRefresh(() => ScrollTrigger.refresh());
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    setup();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      trigger?.kill();
      lenis?.off('scroll', onLenisScroll);
      setScrollTriggerRefresh(null);
    };
  }, [pinned]);

  const current = projects[active] ?? projects[0];

  return (
    <section id="work" className="relative bg-panel/45">
      {pinned ? (
        <div ref={pinRef} className="relative flex h-screen flex-col overflow-hidden pb-6 pt-24">
          <div className="glow-warm pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

          <div className="relative">
            <WorkHeader activeIndex={active} total={projects.length} pinned t={t} />
          </div>

          <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 items-center overflow-hidden px-5 py-4 md:px-10">
            <AnimatePresence mode="wait">
              <Motion.div
                key={current.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <WorkCard project={current} index={active} onOpen={setSelected} />
              </Motion.div>
            </AnimatePresence>
          </div>

          <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute md:px-10">
            <span className="inline-flex items-center gap-2">
              <ArrowDown className="h-3.5 w-3.5 text-accent" />
              <LangSwap as="span">{t.work.scrollHint}</LangSwap>
            </span>
            <a
              href="https://github.com/AkbariAidul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent-deep"
            >
              <LangSwap as="span">{t.work.more}</LangSwap>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1400px] py-24 md:py-28">
          <WorkHeader activeIndex={projects.length - 1} total={projects.length} pinned={false} t={t} />

          <div className="mt-10 grid gap-6 px-5 md:px-10">
            {projects.map((project, index) => (
              <Motion.div
                key={project.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              >
                <WorkCard project={project} index={index} onOpen={setSelected} />
              </Motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center px-5 md:px-10">
            <a
              href="https://github.com/AkbariAidul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent-deep"
            >
              <LangSwap as="span">{t.work.more}</LangSwap>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
