import { useSite } from '../context/site';
import LangSwap from './LangSwap';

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
          <LangSwap as="span">{t.toolkit.label}</LangSwap>
        </div>

        <h2 className="mt-4 font-display text-[clamp(2.8rem,6.6vw,5.6rem)] uppercase leading-[0.88] tracking-tight">
          <LangSwap as="span" className="block text-ink">
            {t.toolkit.titleTop}
          </LangSwap>
          <LangSwap
            as="span"
            delay={0.04}
            className="block font-serif text-[1.08em] font-normal italic normal-case leading-[0.85] tracking-tight text-accent"
          >
            {t.toolkit.titleAccent}
          </LangSwap>
        </h2>
      </div>

      <div className="relative mx-auto mt-8 max-w-[1400px] px-5 md:px-10">
        <div className="relative mx-auto flex h-[320px] items-center justify-center sm:h-[400px] lg:h-[580px]">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/30 lg:block"
            aria-hidden="true"
          />

          <div className="relative z-10 flex aspect-square w-[230px] flex-col items-center justify-center rounded-full bg-accent px-6 text-center text-accent-ink shadow-red sm:w-[270px] lg:w-[320px]">
            <LangSwap
              as="span"
              className="font-display text-4xl uppercase leading-[0.85] tracking-tight sm:text-5xl"
            >
              {t.toolkit.centerTop}
            </LangSwap>
            <LangSwap
              as="span"
              delay={0.04}
              className="font-serif text-2xl italic leading-none sm:text-3xl"
            >
              {t.toolkit.centerBottom}
            </LangSwap>
            <span className="mt-3 rounded-full border border-accent-ink/30 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-ink/85">
              <LangSwap as="span" className="inline-block">
                {t.toolkit.centerNote}
              </LangSwap>
            </span>
          </div>

          <LangSwap className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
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
          </LangSwap>
        </div>

        <LangSwap className="mt-6 flex flex-wrap justify-center gap-2 lg:hidden">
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
        </LangSwap>
      </div>

      <div className="relative mt-12 -rotate-1 scale-[1.02] overflow-hidden bg-accent py-4 text-accent-ink md:mt-16 md:py-5">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <LangSwap
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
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
            </LangSwap>
          ))}
        </div>
      </div>
    </section>
  );
}
