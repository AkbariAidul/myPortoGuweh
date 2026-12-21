import { useMemo, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { archive, projects } from '../data/content';
import { useSite } from '../context/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ProjectCover from './ProjectCover';
import ProjectModal from './ProjectModal';

const filterKeys = ['all', 'web', 'platform', 'civic', 'ai'];

export default function Work() {
  const { lang, t } = useSite();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => {
    const base = { all: projects.length };
    projects.forEach((project) => {
      base[project.category] = (base[project.category] || 0) + 1;
    });
    return base;
  }, []);

  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="work" className="relative border-t border-rule py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            index={t.work.index}
            label={t.work.label}
            title={t.work.title}
            description={t.work.description}
            aside={
              <span className="inline-flex items-center gap-2 border border-rule px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                <span className="h-1.5 w-1.5 bg-accent" />
                {t.work.shipped}
              </span>
            }
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-rule pt-6" role="group" aria-label={t.work.label}>
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`inline-flex h-9 items-center gap-2 px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  filter === key
                    ? 'bg-ink text-paper'
                    : 'border border-rule text-mute hover:border-ink hover:text-ink'
                }`}
              >
                {t.work.filters[key]}
                <span className={filter === key ? 'text-accent' : 'text-mute/70'}>
                  {String(counts[key] || 0).padStart(2, '0')}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Motion.div layout className="mt-8 grid border-l border-t border-rule md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => {
              const tx = project.text[lang];
              return (
                <Motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
                  className="group flex flex-col border-b border-r border-rule bg-paper"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="relative block w-full overflow-hidden text-left"
                    aria-label={`${t.ui.openCaseStudy}: ${project.title}`}
                  >
                    <div className="overflow-hidden">
                      <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                        <ProjectCover project={project} />
                      </div>
                    </div>
                    <span className="absolute left-4 top-4 border border-rule bg-paper px-2 py-1 font-mono text-[10px] font-semibold tracking-wider">
                      {project.number}
                    </span>
                    <span className="absolute right-4 top-4 bg-paper/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                      {t.work.filters[project.category]} · {project.year}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="font-wide text-2xl font-bold tracking-tight md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {tx.subtitle}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-mute md:text-base">
                      {tx.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {project.tech.map((item) => (
                          <span key={item} className="font-mono text-[10px] uppercase tracking-wider text-mute">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-4">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-mute transition-colors hover:text-accent"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="inline-flex h-9 items-center gap-1.5 border border-ink px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                        >
                          {t.ui.caseStudy}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Motion.article>
              );
            })}
          </AnimatePresence>
        </Motion.div>

        <div className="mt-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-rule pt-10">
              <div>
                <p className="label text-mute">{t.work.archiveLabel}</p>
                <h3 className="mt-3 font-wide text-3xl font-bold tracking-tight md:text-5xl">
                  {t.work.archiveTitle}
                </h3>
              </div>
              <a
                href="https://github.com/AkbariAidul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-rule px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-mute transition-colors hover:border-accent hover:text-accent"
              >
                {t.ui.allRepos}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 max-w-xl text-sm text-mute md:text-base">{t.work.archiveNote}</p>
          </Reveal>

          <div className="mt-8 border-t border-rule">
            {archive.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.025}>
                <div className="group grid gap-3 border-b border-rule py-6 transition-colors hover:bg-panel md:-mx-3 md:grid-cols-12 md:items-center md:gap-6 md:px-3">
                  <span className="font-mono text-[11px] text-mute md:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="md:col-span-4">
                    <h4 className="font-wide text-xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-2xl">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-mute md:col-span-4">{item.text[lang]}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 md:col-span-2">
                    {item.tech.map((tech) => (
                      <span key={tech} className="font-mono text-[10px] uppercase tracking-wider text-mute">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-4 md:col-span-1 md:justify-end">
                    <span className="font-mono text-[11px] text-mute">{item.year}</span>
                    <div className="flex gap-3">
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label}: ${item.title}`}
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent transition-colors hover:text-ink"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
