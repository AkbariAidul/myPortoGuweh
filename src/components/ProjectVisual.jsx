import { useSite } from '../context/site';
import LangSwap from './LangSwap';

const bars = [34, 58, 26, 72, 46, 88, 62, 40, 76, 54, 30, 68, 48, 84, 56, 38];

function BrowserFrame({ project }) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-rule/70 bg-white shadow-soft">
      <div className="flex items-center gap-1.5 border-b border-rule/70 bg-panel/40 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
          {project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
        </span>
      </div>
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className={`aspect-[16/10] w-full ${
          project.id === 'simbala' ? 'bg-panel object-contain' : 'object-cover object-top'
        }`}
      />
    </div>
  );
}

function CriscapMock() {
  return (
    <div className="rounded-[1.25rem] bg-ink p-5 text-white shadow-soft md:p-6">
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl font-semibold uppercase tracking-wide">Criscap</span>
        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
          AI Audio
        </span>
      </div>
      <div className="mt-5 flex h-24 items-center gap-[5px] rounded-xl bg-white/5 px-4 md:h-28">
        {bars.map((height, index) => (
          <span
            key={index}
            className={`flex-1 rounded-full ${index > 4 && index < 12 ? 'bg-accent' : 'bg-white/35'}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-accent px-3.5 py-1.5 text-[11px] font-semibold">Denoise audio</span>
        <span className="rounded-full border border-white/20 px-3.5 py-1.5 text-[11px] text-white/70">
          Generate subtitles
        </span>
      </div>
      <div className="mt-4 space-y-2 rounded-xl border border-white/10 p-4">
        <div className="h-2 w-4/5 rounded-full bg-white/25" />
        <div className="h-2 w-3/5 rounded-full bg-white/15" />
        <div className="h-2 w-2/3 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

function CareerBridgeMock() {
  const rows = [
    { label: 'Frontend roadmap', value: '72%' },
    { label: 'Portfolio score', value: '84%' },
    { label: 'Internship matches', value: '12' },
  ];

  return (
    <div className="rounded-[1.25rem] border border-rule/70 bg-white p-5 text-ink shadow-soft md:p-6">
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl font-semibold uppercase leading-none tracking-wide">
          Career<span className="text-accent">Bridge</span>
        </span>
        <span className="rounded-full bg-ink px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-paper">
          Polhas
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="rounded-xl border border-rule/70 bg-panel/40 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span>{row.label}</span>
              <span className="text-accent">{row.value}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-accent" style={{ width: row.value }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <span className="rounded-full bg-accent px-3.5 py-1.5 text-[11px] font-semibold text-accent-ink">
          Roadmap
        </span>
        <span className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[11px]">Internships</span>
      </div>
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
      {project.image ? (
        <BrowserFrame project={project} />
      ) : project.id === 'criscap' ? (
        <CriscapMock />
      ) : (
        <CareerBridgeMock />
      )}
    </div>
  );
}
