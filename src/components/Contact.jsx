import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const { t } = useSite();
  const section = t.contact;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const value = new Intl.DateTimeFormat('en-GB', {
        timeZone: shared.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setTime(value);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = `*Pesan dari Portfolio Website*%0A%0A*Nama:* ${encodeURIComponent(form.name)}%0A*Email:* ${encodeURIComponent(form.email)}%0A*Pesan:*%0A${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${shared.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
    setForm({ name: '', email: '', message: '' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(shared.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${shared.email}`;
    }
  };

  return (
    <section id="contact" className="relative border-t border-rule py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            index={section.index}
            label={section.label}
            title={section.title}
            description={section.description}
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-9">
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="label text-mute">{section.form.name}</span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField('name')}
                    placeholder={section.form.namePlaceholder}
                    className="mt-2 w-full border-b border-rule bg-transparent pb-3 text-lg text-ink placeholder:text-mute/50 transition-colors focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="label text-mute">{section.form.email}</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={updateField('email')}
                    placeholder={section.form.emailPlaceholder}
                    className="mt-2 w-full border-b border-rule bg-transparent pb-3 text-lg text-ink placeholder:text-mute/50 transition-colors focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="label text-mute">{section.form.message}</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={updateField('message')}
                  placeholder={section.form.messagePlaceholder}
                  className="mt-2 w-full resize-none border-b border-rule bg-transparent pb-3 text-lg text-ink placeholder:text-mute/50 transition-colors focus:border-accent focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center gap-2.5 bg-ink px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  {section.form.submit}
                  <Send className="h-4 w-4" />
                </button>
                <p className="max-w-[240px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-mute">
                  {section.form.note}
                </p>
              </div>
            </form>
          </Reveal>

          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="border border-rule bg-panel p-6">
                <div className="flex items-center gap-2.5 label text-mute">
                  <Mail className="h-4 w-4 text-accent" />
                  {section.email}
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${shared.email}`}
                    className="break-all text-lg font-medium transition-colors hover:text-accent"
                  >
                    {shared.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t.ui.copyEmail}
                    title={copied ? t.ui.copied : t.ui.copyEmail}
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-rule text-mute transition-colors hover:border-accent hover:text-accent"
                  >
                    {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border border-rule bg-panel p-6">
                <div className="flex items-center gap-2.5 label text-mute">
                  <Phone className="h-4 w-4 text-accent" />
                  {section.whatsapp}
                </div>
                <a
                  href={`https://wa.me/${shared.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-accent"
                >
                  {shared.whatsappDisplay}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border border-rule bg-panel p-6">
                <div className="flex items-center gap-2.5 label text-mute">
                  <MapPin className="h-4 w-4 text-accent" />
                  {section.basedIn}
                </div>
                <p className="mt-3 text-lg font-medium">{section.location}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mute">
                  {t.ui.localTime} {time} {section.timezone}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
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
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
