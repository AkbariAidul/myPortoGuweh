import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToSection, scrollToTop } from '../utils/scroll';
import LangSwap from './LangSwap';
import Marquee from './Marquee';
import SectionHeading from './SectionHeading';
import SocialIcon from './SocialIcon';

export default function Contact() {
  const { t } = useSite();
  const year = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const channel = event.nativeEvent.submitter?.value || 'email';
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `${t.contact.formSubject} ${name}`;

    if (channel === 'whatsapp') {
      const text = `${subject}\n\n${message}\n\n${t.contact.emailCardLabel}: ${email}`;
      window.open(
        `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }

    const body = `${message}\n\n${email}`;
    window.location.href = `mailto:${shared.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-paper">
      <Marquee items={t.marquee.contact} />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="glow-warm pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="relative">
          <SectionHeading
            align="center"
            index={t.contact.index}
            label={t.contact.label}
            titleTop={t.contact.titleBack}
            titleAccent={t.contact.titleAccent}
            description={t.contact.kicker}
          />
        </div>

        <div className="relative mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2.25rem] border border-rule/70 bg-white p-6 shadow-soft md:p-9"
          >
            <LangSwap as="h3" className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {t.contact.formTitle}
            </LangSwap>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <LangSwap as="span" className="mb-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
                  {t.contact.formName}
                </LangSwap>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={t.contact.formNamePlaceholder}
                  className="h-12 w-full rounded-2xl border border-rule bg-paper/60 px-4 text-sm text-ink placeholder:text-mute/70 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <LangSwap as="span" className="mb-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
                  {t.contact.formEmail}
                </LangSwap>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={t.contact.formEmailPlaceholder}
                  className="h-12 w-full rounded-2xl border border-rule bg-paper/60 px-4 text-sm text-ink placeholder:text-mute/70 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <LangSwap as="span" className="mb-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
                {t.contact.formMessage}
              </LangSwap>
              <textarea
                name="message"
                required
                rows={5}
                placeholder={t.contact.formMessagePlaceholder}
                className="w-full resize-none rounded-2xl border border-rule bg-paper/60 px-4 py-3 text-sm text-ink placeholder:text-mute/70 focus:border-accent focus:outline-none"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                name="channel"
                value="email"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-deep px-6 text-sm font-semibold text-accent-ink shadow-red transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                <LangSwap as="span" className="inline-block">
                  {t.contact.formSendEmail}
                </LangSwap>
              </button>
              <button
                type="submit"
                name="channel"
                value="whatsapp"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-paper transition-all hover:-translate-y-0.5 hover:bg-accent-deep hover:text-accent-ink"
              >
                <Phone className="h-4 w-4" />
                <LangSwap as="span" className="inline-block">
                  {t.contact.formSendWhatsapp}
                </LangSwap>
              </button>
            </div>
            <LangSwap as="p" className="mt-3 max-w-sm text-xs leading-relaxed text-mute">
              {t.contact.formHint}
            </LangSwap>
          </form>

          <div className="flex flex-col justify-between overflow-hidden rounded-[2.25rem] bg-ink p-6 text-paper shadow-card md:p-9">
            <div>
              <LangSwap as="p" className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60">
                {t.contact.label}
              </LangSwap>
              <LangSwap as="p" className="mt-4 max-w-md text-lg leading-relaxed text-paper/85 md:text-xl">
                {t.contact.note}
              </LangSwap>

              <ul className="mt-8 space-y-3">
                <li>
                  <a
                    href={`mailto:${shared.email}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 pr-4 transition-colors hover:border-accent"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <LangSwap as="span" className="block font-mono text-[8px] uppercase tracking-[0.14em] text-paper/55">
                        {t.contact.emailCardLabel}
                      </LangSwap>
                      <span className="block truncate text-sm font-semibold">{shared.email}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-paper/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 pr-4 transition-colors hover:border-accent"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <LangSwap as="span" className="block font-mono text-[8px] uppercase tracking-[0.14em] text-paper/55">
                        {t.contact.whatsappCardLabel}
                      </LangSwap>
                      <span className="block text-sm font-semibold">{shared.whatsappDisplay}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-paper/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
                <li>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 pr-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <LangSwap as="span" className="block font-mono text-[8px] uppercase tracking-[0.14em] text-paper/55">
                        {t.contact.locationLabel}
                      </LangSwap>
                      <LangSwap as="span" className="block text-sm font-semibold">
                        {t.about.locationBadge}
                      </LangSwap>
                    </span>
                    <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-paper/70">
                      <Clock className="h-3 w-3 text-accent" />
                      {t.contact.timezone}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <LangSwap as="p" className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">
                {t.contact.elsewhere}
              </LangSwap>
              <div className="mt-3 flex flex-wrap gap-2">
                {shared.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-paper transition-colors hover:border-accent hover:bg-accent-deep hover:text-accent-ink"
                  >
                    <SocialIcon
                      label={social.label}
                      className="h-4 w-4 text-accent transition-colors group-hover:text-accent-ink"
                    />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer className="relative mt-16 rounded-[2.25rem] border border-rule/70 bg-white p-6 shadow-soft md:p-9">
          <div className="grid gap-8 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2.5"
                title={t.ui.backToTop}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-deep font-display text-xs font-bold uppercase tracking-tight text-accent-ink">
                  AA
                </span>
                <span className="font-display text-2xl font-semibold leading-none tracking-tight text-ink">
                  Aidul Akbari
                </span>
              </button>
              <LangSwap as="p" className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
                {t.footer.note}
              </LangSwap>
            </div>

            <div>
              <LangSwap as="p" className="font-mono text-[9px] uppercase tracking-[0.16em] text-mute">
                {t.footer.exploreLabel}
              </LangSwap>
              <ul className="mt-3 space-y-2">
                {t.nav.slice(0, 4).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="text-sm font-semibold text-ink transition-colors hover:text-accent-deep"
                    >
                      <LangSwap as="span" className="inline-block">
                        {item.label}
                      </LangSwap>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <LangSwap as="p" className="font-mono text-[9px] uppercase tracking-[0.16em] text-mute">
                {t.footer.contactLabel}
              </LangSwap>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${shared.email}`}
                    className="text-sm font-semibold text-ink transition-colors hover:text-accent-deep"
                  >
                    {shared.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-ink transition-colors hover:text-accent-deep"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <LangSwap as="span" className="block text-sm text-mute">
                    {t.hero.location}
                  </LangSwap>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-mute md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {shared.name} ·{' '}
              <LangSwap as="span" className="inline-block">
                {t.footer.rights}
              </LangSwap>
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 self-start font-semibold text-ink transition-colors hover:text-accent-deep md:self-auto"
            >
              <LangSwap as="span">{t.ui.backToTop}</LangSwap>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
