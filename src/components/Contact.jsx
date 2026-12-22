import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToTop } from '../utils/scroll';
import LangSwap from './LangSwap';

export default function Contact() {
  const { t } = useSite();
  const year = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;

  return (
    <section id="contact" className="relative overflow-hidden bg-accent text-accent-ink">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-28">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink/80">
          <span>({t.contact.index})</span>
          <span className="h-px w-8 bg-accent-ink/40" />
          <LangSwap as="span">{t.contact.label}</LangSwap>
        </div>

        <div className="relative mt-6 border-b border-accent-ink/25 pb-10 md:pb-14">
          <h2 className="font-display uppercase leading-[0.8] tracking-tight">
            <LangSwap
              as="span"
              className="text-outline-light block text-[clamp(4.2rem,14vw,12rem)]"
            >
              {t.contact.titleBack}
            </LangSwap>
            <LangSwap
              as="span"
              delay={0.04}
              className="block pl-[7vw] font-serif text-[clamp(4.8rem,17vw,14.5rem)] font-normal italic normal-case leading-[0.78]"
            >
              {t.contact.titleAccent}
            </LangSwap>
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <LangSwap
              as="p"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/80 md:text-[11px]"
            >
              {t.contact.kicker}
            </LangSwap>
            <span
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-accent-ink/40 sm:inline-flex"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-1 items-start gap-10 pb-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <LangSwap
              as="p"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/75"
            >
              {t.contact.emailLabel}
            </LangSwap>
            <a
              href={`mailto:${shared.email}`}
              className="mt-3 block break-all font-display text-[clamp(1.9rem,5.4vw,4.8rem)] uppercase leading-[0.95] tracking-tight underline decoration-2 underline-offset-[6px] transition-opacity hover:opacity-80"
            >
              {shared.email}
            </a>
            <LangSwap as="p" className="mt-4 max-w-md text-sm leading-relaxed text-accent-ink/80">
              {t.contact.note}
            </LangSwap>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-ink px-6 text-sm font-semibold text-accent transition-transform hover:-translate-y-0.5"
              >
                <LangSwap as="span" className="inline-block">
                  {t.contact.whatsapp}
                </LangSwap>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="rounded-full border border-accent-ink/35 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink/85">
                {t.contact.timezone}
              </span>
            </div>
          </div>

          <div>
            <LangSwap
              as="p"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/75"
            >
              {t.contact.elsewhere}
            </LangSwap>
            <ul className="mt-3 border-t border-accent-ink/25">
              {shared.socials.map((social) => (
                <li key={social.label} className="border-b border-accent-ink/25">
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between py-3.5 text-base font-semibold transition-transform hover:translate-x-1"
                  >
                    {social.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-accent-ink/25 py-6 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {shared.name} ·{' '}
            <LangSwap as="span" className="inline-block">
              {t.footer.rights}
            </LangSwap>
          </p>
          <LangSwap as="p" className="hidden lg:block">
            {t.footer.builtWith}
          </LangSwap>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start font-semibold text-accent-ink transition-opacity hover:opacity-75 md:self-auto"
          >
            <LangSwap as="span">{t.ui.backToTop}</LangSwap>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
