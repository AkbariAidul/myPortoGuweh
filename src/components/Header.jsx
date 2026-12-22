import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { lockScroll, scrollToSection, scrollToTop } from '../utils/scroll';
import LangSwap from './LangSwap';

const sectionIds = ['home', 'about', 'work', 'journey', 'education', 'toolkit', 'proof', 'contact'];

function LangToggle({ compact = false }) {
  const { lang, toggleLang, t } = useSite();
  const activeTone = 'text-paper';
  const idleTone = 'text-mute';
  const seg = compact ? 'w-8' : 'w-9';

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.ui.switchLang}
      className={`relative flex items-center rounded-full border border-rule bg-paper p-0.5 font-mono text-[11px] font-semibold tracking-wider transition-all duration-300 ${
        compact ? 'h-8' : 'h-9'
      }`}
    >
      <Motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: lang === 'en' ? 0 : compact ? 32 : 36 }}
        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
        className={`absolute inset-y-0.5 left-0.5 rounded-full bg-ink transition-all duration-300 ${seg}`}
      />
      <span
        className={`relative z-10 flex h-full items-center justify-center rounded-full transition-colors duration-300 ${seg} ${
          lang === 'en' ? activeTone : idleTone
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 flex h-full items-center justify-center rounded-full transition-colors duration-300 ${seg} ${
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
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-300 md:px-5 ${
          scrolled ? 'pt-2 md:pt-2.5' : 'pt-3 md:pt-4'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-3 rounded-full border bg-paper/95 backdrop-blur-md transition-all duration-300 ease-out ${
            scrolled
              ? 'h-[50px] max-w-[980px] border-rule/80 px-2.5 shadow-card md:px-3'
              : 'h-[60px] max-w-[1360px] border-rule/70 px-3 shadow-soft md:px-4'
          }`}
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Aidul Akbari, back to top"
          >
            <span
              className={`flex items-center justify-center rounded-full bg-accent font-display font-bold uppercase tracking-tight text-accent-ink transition-all duration-300 group-hover:scale-105 ${
                scrolled ? 'h-8 w-8 text-[11px]' : 'h-9 w-9 text-xs'
              }`}
            >
              AA
            </span>
            <span
              className={`font-display font-semibold leading-none tracking-tight text-ink transition-all duration-300 ${
                scrolled ? 'text-base' : 'text-lg'
              }`}
            >
              Aidul
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {t.nav.map((item) => {
              const isActive = active === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative isolate rounded-full text-xs font-medium transition-colors duration-300 ${
                    scrolled ? 'px-3 py-1.5 xl:text-xs' : 'px-3 py-2 xl:px-3.5 xl:text-[13px]'
                  } ${isActive ? 'text-paper' : 'text-mute hover:text-ink'}`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="nav-active-ticket"
                      aria-hidden="true"
                      className="nav-ticket absolute inset-0 -z-10 rounded-full"
                      style={{ borderRadius: 999 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }
                      }
                    />
                  )}
                  <LangSwap as="span" className="relative z-10 inline-block">
                    {item.label}
                  </LangSwap>
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LangToggle compact={scrolled} />
            <a
              href={shared.cv}
              download="Aidul_Akbari_CV.pdf"
              className={`hidden items-center gap-1.5 rounded-full bg-ink font-semibold text-paper transition-all duration-300 hover:bg-accent hover:text-accent-ink md:inline-flex ${
                scrolled ? 'h-8 px-3 text-[11px]' : 'h-9 px-4 text-xs'
              }`}
            >
              <LangSwap as="span" className="inline-block">
                {t.ui.downloadCv}
              </LangSwap>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={`flex items-center justify-center rounded-full border border-rule bg-paper text-ink transition-all duration-300 lg:hidden ${
                scrolled ? 'h-8 w-8' : 'h-9 w-9'
              }`}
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
