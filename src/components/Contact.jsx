import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToTop } from '../utils/scroll';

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
          <span>{t.contact.label}</span>
        </div>

        <div className="relative mt-2 flex h-[380px] items-end justify-center sm:h-[460px] md:h-[520px]">
          <span
            aria-hidden="true"
            className="text-outline-light pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(7rem,22vw,18rem)] uppercase leading-none"
          >
            {t.contact.titleBack}
          </span>
          <img
            src={shared.photos.portrait}
            alt={t.contact.portraitAlt}
            loading="lazy"
            className="relative z-10 h-[98%] w-auto max-w-none object-contain object-bottom drop-shadow-2xl"
          />
        </div>

        <div className="relative mt-6 grid grid-cols-1 items-end gap-10 border-t border-accent-ink/25 pt-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/75">
              {t.contact.kicker}
            </p>
            <a
              href={`mailto:${shared.email}`}
              className="mt-3 block break-all font-display text-[clamp(2rem,5.6vw,5rem)] uppercase leading-[0.95] tracking-tight underline decoration-2 underline-offset-[6px] transition-opacity hover:opacity-80"
            >
              {shared.email}
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-accent-ink/80">{t.contact.note}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-ink px-6 text-sm font-semibold text-accent transition-transform hover:-translate-y-0.5"
              >
                {t.contact.whatsapp}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="rounded-full border border-accent-ink/35 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink/85">
                {t.contact.timezone}
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink/75">
              {t.contact.elsewhere}
            </p>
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

        <div className="mt-14 flex flex-col gap-3 border-t border-accent-ink/25 py-6 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-ink/80 md:flex-row md:items-center md:justify-between">
          <p>© {year} {shared.name} — {t.footer.rights}</p>
          <p className="hidden lg:block">{t.footer.builtWith}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start font-semibold text-accent-ink transition-opacity hover:opacity-75 md:self-auto"
          >
            {t.ui.backToTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
