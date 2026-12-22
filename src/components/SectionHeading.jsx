import LangSwap from './LangSwap';

export default function SectionHeading({
  index,
  label,
  titleTop,
  titleAccent,
  description,
  align = 'left',
  className = '',
}) {
  const center = align === 'center';

  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}>
      <div
        className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute ${
          center ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-accent-deep">({index})</span>}
        <span className="h-px w-8 bg-rule" />
        <LangSwap as="span">{label}</LangSwap>
      </div>

      <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,4.4rem)] font-semibold leading-[0.95] tracking-tight text-ink">
        <LangSwap as="span" className="inline">
          {titleTop}{' '}
        </LangSwap>
        <LangSwap
          as="span"
          delay={0.04}
          className="inline font-serif text-[1.12em] font-normal italic leading-[0.8] tracking-tight text-accent"
        >
          {titleAccent}
        </LangSwap>
      </h2>

      {description && (
        <LangSwap
          as="p"
          className={`mt-5 max-w-2xl text-sm leading-relaxed text-mute md:text-base ${
            center ? 'mx-auto text-center' : ''
          }`}
        >
          {description}
        </LangSwap>
      )}
    </div>
  );
}
