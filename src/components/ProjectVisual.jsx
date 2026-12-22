import { useSite } from '../context/site';
import LangSwap from './LangSwap';

function BrowserFrame({ project }) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-rule/70 bg-white shadow-soft">
      <div className="flex items-center gap-1.5 border-b border-rule/70 bg-panel/40 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
          {project.id}
        </span>
      </div>
      <img
        src={project.image.replace(/\.webp$/, '-960.webp')}
        srcSet={`${project.image.replace(/\.webp$/, '-960.webp')} 960w, ${project.image} 1440w`}
        sizes="(min-width: 1024px) 620px, 88vw"
        width={1440}
        height={900}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="aspect-[16/10] w-full bg-panel object-cover object-top"
      />
    </div>
  );
}

export default function ProjectVisual({ project, label = '' }) {
  const { t } = useSite();

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-rule/70 bg-panel/60 p-3 md:p-4">
      <div className="mb-3 flex items-center justify-between gap-2 px-1 font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
        <LangSwap as="span" className="inline-flex min-w-0 items-center gap-2 text-ink">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="truncate">
            {label || `${t.work.filters[project.category]} · ${project.year}`}
          </span>
        </LangSwap>
        <span className="shrink-0 rounded-full bg-white px-2 py-1">{project.number}</span>
      </div>
      <BrowserFrame project={project} />
    </div>
  );
}
