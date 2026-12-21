import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { lockScroll, scrollToSection, scrollToTop } from '../utils/scroll';

const sectionIds = ['home', 'about', 'experience', 'work', 'stack', 'contact'];

function LangToggle() {
  const { lang, toggleLang, t } = useSite();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.ui.switchLang}
      className="flex h-9 items-center border border-rule font-mono text-[11px] font-semibold tracking-wider"
    >
      <span className={`flex h-full items-center px-2 ${lang === 'en' ? 'bg-ink text-paper' : 'text-mute'}`}>
        EN
      </span>
      <span className={`flex h-full items-center px-2 ${lang === 'id' ? 'bg-ink text-paper' : 'text-mute'}`}>
        ID
      </span>
    </button>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme, t } = useSite();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.ui.themeToLight : t.ui.themeToDark}
      className="flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-accent hover:text-accent"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function Header({ ready }) {
  const { t } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open ? 'border-rule bg-paper' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[72px] md:px-10">
          <button type="button" onClick={scrollToTop} className="group flex items-center gap-3" aria-label="Aidul Akbari — back to top">
            <span className="flex h-9 w-9 items-center justify-center bg-ink font-mono text-[11px] font-semibold text-paper transition-colors group-hover:bg-accent group-hover:text-accent-ink">
              {shared.initials}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-bold leading-tight tracking-tight">{shared.name}</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-mute">
                {t.hero.role}
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {t.nav.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(item.id)}
                className={`group flex items-baseline gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active === item.id ? 'text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                <span className={active === item.id ? 'text-accent' : 'text-mute/70'}>
                  0{index + 1}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <a
              href={shared.cv}
              download="Aidul_Akbari_CV.pdf"
              className="hidden h-9 items-center bg-ink px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent hover:text-accent-ink sm:inline-flex"
            >
              {t.ui.downloadCv}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center border border-rule text-ink lg:hidden"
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
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-10 pt-24 md:px-10 lg:hidden"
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
                  <span className="font-wide text-3xl font-bold tracking-tight md:text-4xl">{item.label}</span>
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                </Motion.button>
              ))}
            </div>

            <div className="mt-10 space-y-6">
              <a
                href={shared.cv}
                download="Aidul_Akbari_CV.pdf"
                className="flex h-12 items-center justify-center bg-ink font-mono text-xs font-semibold uppercase tracking-[0.16em] text-paper"
              >
                {t.ui.downloadCv}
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
