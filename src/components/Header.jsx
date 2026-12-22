import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { lockScroll, scrollToSection, scrollToTop } from '../utils/scroll';
import LangSwap from './LangSwap';

const sectionIds = ['home', 'about', 'work', 'journey', 'education', 'toolkit', 'proof', 'contact'];

function LangToggle() {
  const { lang, toggleLang, t } = useSite();
  const activeTone = 'text-paper';
  const idleTone = 'text-mute';

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.ui.switchLang}
      className="relative flex h-9 items-center rounded-full border border-rule bg-paper p-0.5 font-mono text-[11px] font-semibold tracking-wider transition-colors"
    >
      <Motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: lang === 'en' ? 0 : 36 }}
        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
        className="absolute inset-y-0.5 left-0.5 w-9 rounded-full bg-ink"
      />
      <span
        className={`relative z-10 flex h-full w-9 items-center justify-center rounded-full transition-colors duration-300 ${
          lang === 'en' ? activeTone : idleTone
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 flex h-full w-9 items-center justify-center rounded-full transition-colors duration-300 ${
          lang === 'id' ? activeTone : idleTone
        }`}
      >
        ID
      </span>
    </button>
  );
}

export default function Header({ ready }) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ready]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lockScroll(false);
    };
  }, [open]);

  const goTo = (id) => {
    lockScroll(false);
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <Motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <div className="mx-auto flex h-[60px] max-w-[1360px] items-center justify-between gap-3 rounded-full border border-rule/70 bg-paper/95 px-3 shadow-soft backdrop-blur-md md:px-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Aidul Akbari, back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-xs font-bold uppercase tracking-tight text-accent-ink transition-transform group-hover:scale-105">
              AA
            </span>
            <span className="font-display text-lg font-semibold leading-none tracking-tight text-ink">
              Aidul
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {t.nav.map((item) => {
              const isActive = active === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-2.5 py-2 text-xs font-medium transition-colors xl:px-3 xl:text-[13px] ${
                    isActive ? 'text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  <LangSwap as="span" className="inline-block">
                    {item.label}
                  </LangSwap>
                  {isActive && (
                    <span
                      className="absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LangToggle />
            <a
              href={shared.cv}
              download="Aidul_Akbari_CV.pdf"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-semibold text-paper transition-colors hover:bg-accent hover:text-accent-ink md:inline-flex"
            >
              <LangSwap as="span" className="inline-block">
                {t.ui.downloadCv}
              </LangSwap>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-paper text-ink lg:hidden"
              aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <Motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-10 pt-28 md:px-10 lg:hidden"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border-t border-rule">
              {t.nav.map((item, index) => (
                <Motion.button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index + 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full items-baseline justify-between border-b border-rule py-5 text-left"
                >
                  <span className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                    <LangSwap as="span" className="inline-block">
                      {item.label}
                    </LangSwap>
                  </span>
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                </Motion.button>
              ))}
            </div>

            <div className="mt-10 space-y-6">
              <a
                href={shared.cv}
                download="Aidul_Akbari_CV.pdf"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-xs font-semibold uppercase tracking-[0.16em] text-paper"
              >
                <LangSwap as="span" className="inline-block">
                  {t.ui.downloadCv}
                </LangSwap>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                {shared.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="hover:text-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
