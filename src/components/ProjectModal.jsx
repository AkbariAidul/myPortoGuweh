import { useEffect, useRef } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useSite } from '../context/site';
import { lockScroll } from '../utils/scroll';
import LangSwap from './LangSwap';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  const { lang, t } = useSite();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    lockScroll(true);
    dialogRef.current?.focus({ preventScroll: true });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lockScroll(false);
    };
  }, [project, onClose]);

  const tx = project ? project.text[lang] : null;

  return (
    <AnimatePresence>
      {project && (
        <Motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            type="button"
            aria-label={t.ui.close}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/70 backdrop-blur-sm"
          />

          <Motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title}, ${t.ui.caseStudy}`}
            data-lenis-prevent
            tabIndex={-1}
            className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[2rem] border border-rule bg-paper outline-none md:rounded-[2rem]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="p-4 pb-0 md:p-6 md:pb-0">
              <ProjectVisual project={project} />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.ui.close}
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-paper text-ink transition-colors hover:border-accent hover:text-accent md:right-8 md:top-8"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <LangSwap className="p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-3 label text-mute">
                <span className="text-accent">{project.number}</span>
                <span className="h-px w-6 bg-rule" />
                <span>{t.work.filters[project.category]}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <h3 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-wide md:text-6xl">
                {project.title}
              </h3>
              <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {tx.subtitle}
              </p>

              <p className="mt-6 leading-relaxed text-ink/80">{tx.longDescription}</p>

              <div className="mt-8">
                <p className="label text-mute">{t.ui.whatBuilt}</p>
                <ul className="mt-4 space-y-3">
                  {tx.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink/80 md:text-base">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-rule px-3 py-1.5 font-mono text-[11px] text-mute"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-rule pt-6">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent hover:text-accent-ink"
                    >
                      {t.ui.viewOn} {link.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </LangSwap>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
