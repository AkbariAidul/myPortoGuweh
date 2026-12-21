import { useSite } from '../context/site';

export default function Ticker() {
  const { t } = useSite();

  const group = (
    <div className="flex shrink-0 items-center">
      {t.ticker.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] md:px-7 md:text-xs">
            {item}
          </span>
          <span className="h-1.5 w-1.5 shrink-0 bg-accent-ink" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-rule bg-accent py-3.5 text-accent-ink md:py-4">
      <div className="flex w-max animate-marquee">
        {group}
        {group}
      </div>
    </div>
  );
}
