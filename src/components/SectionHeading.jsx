export default function SectionHeading({ index, label, title, description, aside }) {
  return (
    <div>
      <div className="flex items-center gap-4 label text-mute">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-rule" />
        <span>{label}</span>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-4xl font-wide text-[clamp(2.25rem,5.2vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          {title}
        </h2>
        {aside && <div className="pb-1">{aside}</div>}
      </div>

      {description && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute md:text-lg">{description}</p>
      )}
    </div>
  );
}
