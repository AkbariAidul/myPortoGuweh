import { useSite } from '../context/site';

export default function ProjectCover({ project, tall = false }) {
  const { t } = useSite();
  const ratio = tall ? 'aspect-[16/9]' : 'aspect-[16/10]';

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading={tall ? 'eager' : 'lazy'}
        className={`${ratio} w-full object-cover object-top`}
      />
    );
  }

  const words = project.title.split(/\s+/);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : project.title.slice(0, 2)).toUpperCase();

  return (
    <div className={`${ratio} relative w-full overflow-hidden bg-panel`}>
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
      <span className="absolute right-0 top-0 h-14 w-14 bg-accent md:h-20 md:w-20" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        <span className="label text-mute">{t.work.filters[project.category]}</span>
        <div className="flex items-end justify-between gap-4">
          <span className="font-wider text-6xl font-extrabold leading-none tracking-[-0.05em] text-ink/15 md:text-8xl">
            {initials}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">{project.year}</span>
        </div>
      </div>
    </div>
  );
}
