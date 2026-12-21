import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { useSite } from '../context/site';

export default function Preloader({ onDone }) {
  const { t } = useSite();
  const [count, setCount] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 900;
    let raf;
    let timeout;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        timeout = setTimeout(onDone, 140);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      document.body.style.overflow = prevOverflow;
    };
  }, [onDone]);

  return (
    <Motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-accent p-6 text-accent-ink md:p-10"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between label text-accent-ink/80">
        <span>{t.preloader.top}</span>
        <span className="hidden sm:block">Barito Kuala, ID</span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <Motion.span
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(9rem,34vw,26rem)] leading-none tracking-tight"
        >
          {String(count).padStart(3, '0')}
        </Motion.span>
      </div>

      <div>
        <div className="mb-4 h-[3px] w-full rounded-full bg-accent-ink/25">
          <div
            className="h-full rounded-full bg-accent-ink transition-[width] duration-100 ease-linear"
            style={{ width: `${count}%` }}
          />
        </div>
        <div className="flex items-end justify-between gap-4">
          <span className="label text-accent-ink/85">{t.preloader.status}</span>
          <span className="font-display text-2xl uppercase tracking-wide md:text-4xl">Aidul Akbari</span>
        </div>
      </div>
    </Motion.div>
  );
}
