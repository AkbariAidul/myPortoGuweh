import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready }) {
  const { t } = useSite();
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  useEffect(() => {
    if (!ready) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo('[data-hero-line]', { yPercent: 112 }, { yPercent: 0, duration: 1.05, stagger: 0.09 })
        .fromTo(
          '[data-hero-fade]',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 },
          '-=0.7'
        )
        .fromTo(
          '[data-hero-media]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut' },
          '-=0.95'
        );

      gsap.to(mediaRef.current, {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28 md:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <div data-hero-fade className="flex items-center justify-between label text-mute">
          <span>{t.hero.eyebrow}</span>
          <span className="hidden sm:block">Barito Kuala, ID · WITA (UTC+8)</span>
        </div>

        <div className="mt-8 grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <h1 className="font-wider text-[clamp(3.4rem,10.2vw,9.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.045em]">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {t.hero.nameFirst}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {t.hero.nameLast}
                  <span className="text-accent">.</span>
                </span>
              </span>
            </h1>

            <div
              data-hero-fade
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
            >
              <span className="flex items-center gap-2 text-ink">
                <span className="h-2 w-2 bg-accent" />
                {t.hero.role}
              </span>
              <span className="hidden text-rule sm:inline">/</span>
              <span className="text-mute">{t.hero.availability}</span>
            </div>

            <p data-hero-fade className="mt-6 max-w-xl text-lg leading-snug text-ink/80 md:text-xl">
              {t.hero.intro}
            </p>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="group inline-flex h-12 items-center gap-2.5 bg-ink px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent hover:text-accent-ink"
              >
                {t.hero.explore}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </button>
              <a
                href={shared.cv}
                download="Aidul_Akbari_CV.pdf"
                className="inline-flex h-12 items-center gap-2.5 border border-rule px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" />
                {t.ui.downloadCv}
              </a>
            </div>

            <div data-hero-fade className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
              {shared.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div ref={mediaRef} className="relative mx-auto w-full max-w-[360px] pb-10 sm:max-w-[400px] lg:mr-0">
              <div className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full border border-accent sm:block" aria-hidden="true" />

              <figure data-hero-media className="relative border border-rule bg-panel p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden bg-rule">
                  <img
                    src={shared.photos.portrait}
                    alt="Aidul Akbari"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-paper px-2 py-1 label text-ink">
                    {t.hero.figure}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-paper px-2 py-1 label text-accent">
                    {t.hero.figureTag}
                  </span>
                </div>
              </figure>

              <figure className="absolute -bottom-1 -left-4 w-28 border border-rule bg-paper p-1.5 sm:-left-8 sm:w-36">
                <div className="aspect-[4/5] overflow-hidden bg-rule">
                  <img
                    src={shared.photos.shift}
                    alt={t.hero.captionShift}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-0.5 pt-1.5 font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-mute">
                  {t.hero.captionShift}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div
          data-hero-fade
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-rule pt-7 md:mt-14 md:grid-cols-4"
        >
          {t.hero.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-wide text-3xl font-bold tracking-tight md:text-5xl">{stat.value}</p>
              <p className="mt-2 label text-mute">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
