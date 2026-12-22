import LangSwap from './LangSwap';

export default function Marquee({ items = [] }) {
  return (
    <div
      className="relative overflow-hidden border-y border-ink bg-ink py-3.5 text-paper md:py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <LangSwap key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((item, index) => (
              <span
                key={`${copy}-${index}`}
                className="flex shrink-0 items-center gap-5 pr-5 font-display text-xl font-semibold uppercase tracking-wide md:gap-7 md:pr-7 md:text-2xl"
              >
                {item}
                <span className="text-accent" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </LangSwap>
        ))}
      </div>
    </div>
  );
}
