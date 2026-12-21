import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { lockScroll, scrollToSection, scrollToTop } from '../utils/scroll';

const sectionIds = ['home', 'about', 'work', 'journey', 'toolkit', 'proof', 'contact'];

function LangToggle({ inverted = false }) {
  const { lang, toggleLang, t } = useSite();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.ui.switchLang}
      className={`flex h-9 items-center rounded-full border p-0.5 font-mono text-[11px] font-semibold tracking-wider ${
        inverted ? 'border-accent-ink/30 bg-transparent' : 'border-rule bg-paper/80'
      }`}
    >
      <span
        className={`flex h-full items-center rounded-full px-2.5 transition-colors ${
          lang === 'en'
            ? inverted
              ? 'bg-accent-ink text-accent'
              : 'bg-ink text-paper'
            : inverted
              ? 'text-accent-ink/75'
              : 'text-mute'
        }`}
      >
        EN
      </span>
      <span
        className={`flex h-full items-center rounded-full px-2.5 transition-colors ${
          lang === 'id'
            ? inverted
              ? 'bg-accent-ink text-accent'
              : 'bg-ink text-paper'
            : inverted
              ? 'text-accent-ink/75'
              : 'text-mute'
        }`}
      >
        ID
      </span>
    </button>
  );
}

function ThemeToggle({ inverted = false }) {
  const { theme, toggleTheme, t } = useSite();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.ui.themeToLight : t.ui.themeToDark}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
        inverted
          ? 'border-accent-ink/30 bg-transparent text-accent-ink hover:border-accent-ink'
          : 'border-rule bg-paper/80 text-ink hover:border-accent hover:text-accent'
      }`}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function Header({ ready }) {
  const { t } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [onContact, setOnContact] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const inverted = onContact && !open;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const contact = document.getElementById('contact');
      setOnContact(Boolean(contact) && contact.getBoundingClientRect().top <= 72);
    };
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
        className={`fixed inset-x-0 top-0 z-[60] h-[3px] origin-left ${inverted ? 'bg-accent-ink' : 'bg-accent'}`}
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          inverted
            ? 'border-b border-transparent bg-transparent'
            : scrolled || open
              ? 'border-b border-rule/70 bg-paper/90 backdrop-blur-md'
              : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-3 px-5 md:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className={`group flex items-baseline gap-1 font-display text-2xl uppercase tracking-wide transition-colors md:text-[26px] ${
              inverted ? 'text-accent-ink' : 'text-ink'
            }`}
            aria-label="Aidul Akbari — back to top"
          >
            Aidul
            <span
              className={`inline-block h-2 w-2 rounded-full transition-transform group-hover:scale-150 ${
                inverted ? 'bg-accent-ink' : 'bg-accent'
              }`}
            />
          </button>

          <nav
            className={`hidden items-center gap-0.5 rounded-full border p-1.5 lg:flex ${
              inverted
                ? 'border-accent-ink/25 bg-transparent'
                : 'border-rule/80 bg-paper/80 shadow-soft'
            }`}
            aria-label="Primary"
          >
            {t.nav.map((item) => {
              const isActive = active === item.id;
              const tone = isActive
                ? inverted
                  ? 'bg-accent-ink text-accent'
                  : 'bg-accent text-accent-ink'
                : inverted
                  ? 'text-accent-ink/80 hover:bg-accent-ink/10 hover:text-accent-ink'
                  : 'text-ink/75 hover:bg-ink/5 hover:text-ink';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors xl:px-4 ${tone}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle inverted={inverted} />
            <ThemeToggle inverted={inverted} />
            <a
              href={shared.cv}
              download="Aidul_Akbari_CV.pdf"
              className={`hidden h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors md:inline-flex ${
                inverted
                  ? 'bg-accent-ink text-accent hover:bg-paper'
                  : 'bg-ink text-paper hover:bg-accent hover:text-accent-ink'
              }`}
            >
              {t.ui.downloadCv}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
                inverted
                  ? 'border-accent-ink/30 bg-transparent text-accent-ink'
                  : 'border-rule bg-paper/80 text-ink'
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
                  <span className="font-display text-4xl uppercase tracking-wide md:text-5xl">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                </Motion.button>
              ))}
            </div>

            <div className="mt-10 space-y-6">
              <a
                href={shared.cv}
                download="Aidul_Akbari_CV.pdf"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink"
              >
                {t.ui.downloadCv}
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
