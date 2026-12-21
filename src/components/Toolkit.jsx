import { shared } from '../data/content';
import { useSite } from '../context/site';

const positions = [
  { top: '4%', left: '8%' },
  { top: '16%', left: '22%' },
  { top: '32%', left: '5%' },
  { top: '46%', left: '17%' },
  { top: '64%', left: '4%' },
  { top: '79%', left: '20%' },
  { top: '2%', right: '10%' },
  { top: '14%', right: '25%' },
  { top: '31%', right: '6%' },
  { top: '47%', right: '16%' },
  { top: '63%', right: '5%' },
  { top: '78%', right: '22%' },
  { top: '90%', left: '40%' },
  { top: '56%', left: '34%' },
];

export default function Toolkit() {
  const { t } = useSite();
  const chips = t.toolkit.chips.slice(0, positions.length);

  return (
    <section id="toolkit" className="relative overflow-hidden py-24 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          <span className="text-accent">({t.toolkit.index})</span>
          <span className="h-px w-8 bg-rule" />
          <span>{t.toolkit.label}</span>
        </div>

        <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] uppercase leading-[0.88] tracking-tight">
          <span className="block text-ink">{t.toolkit.titleTop}</span>
          <span className="block text-accent">{t.toolkit.titleAccent}</span>
        </h2>
      </div>

      <div className="relative mx-auto mt-6 max-w-[1400px] px-5 md:px-10">
        <div className="relative mx-auto flex h-[360px] items-end justify-center sm:h-[460px] lg:h-[600px]">
          <div
            className="pointer-events-none absolute bottom-[10%] left-1/2 h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-accent/12 blur-3xl"
            aria-hidden="true"
          />
          <img
            src={shared.photos.portrait}
            alt={t.toolkit.portraitAlt}
            loading="lazy"
            className="relative z-10 h-[98%] w-auto max-w-none object-contain object-bottom drop-shadow-2xl"
          />

          <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            {chips.map((chip, index) => {
              const style = positions[index];
              const dark = index % 5 === 3;
              return (
                <span
                  key={chip}
                  style={{ ...style, animationDelay: `${(index % 6) * 0.55}s` }}
                  className={`animate-float absolute rounded-full px-4 py-2 text-xs font-semibold shadow-red xl:text-sm ${
                    dark ? 'bg-ink text-paper shadow-soft' : 'bg-accent text-accent-ink'
                  }`}
                >
                  {chip}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2 lg:hidden">
          {t.toolkit.chips.map((chip, index) => (
            <span
              key={chip}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                index % 5 === 3 ? 'bg-ink text-paper' : 'bg-accent text-accent-ink'
              }`}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-12 -rotate-1 scale-[1.02] overflow-hidden bg-accent py-4 text-accent-ink md:mt-16 md:py-5">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {t.toolkit.ticker.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex shrink-0 items-center gap-5 pr-5 font-display text-2xl uppercase tracking-wide md:gap-7 md:pr-7 md:text-4xl"
                >
                  {item}
                  <span className="text-lg md:text-2xl" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
