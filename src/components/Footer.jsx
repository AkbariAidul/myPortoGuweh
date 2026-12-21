import { ArrowUp } from 'lucide-react';
import { shared } from '../data/content';
import { useSite } from '../context/site';
import { scrollToTop } from '../utils/scroll';

export default function Footer() {
  const { t } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="py-14 md:py-20">
          <p className="max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-mute">
            {t.footer.note}
          </p>
          <p className="mt-5 font-wider text-[clamp(2.15rem,11vw,10rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em]">
            Aidul Akbari<span className="text-accent">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-rule py-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
            © {year} {shared.name} — {t.footer.rights}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
            {t.footer.builtWith}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent md:self-auto"
          >
            {t.ui.backToTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
