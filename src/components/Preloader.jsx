import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 950;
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
        timeout = setTimeout(onDone, 120);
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
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-paper p-6 text-ink md:p-10"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between label text-mute">
        <span>Aidul Akbari — Portfolio 2026</span>
        <span className="hidden sm:block">Barito Kuala, ID</span>
      </div>

      <div className="overflow-hidden">
        <Motion.p
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-wider text-[clamp(2.6rem,9.5vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.04em]"
        >
          Aidul Akbari<span className="text-accent">.</span>
        </Motion.p>
      </div>

      <div>
        <div className="mb-4 h-[3px] w-full bg-rule">
          <div className="h-full bg-accent transition-[width] duration-100 ease-linear" style={{ width: `${count}%` }} />
        </div>
        <div className="flex items-end justify-between">
          <span className="label text-mute">Portfolio 2026</span>
          <span className="font-mono text-5xl font-semibold leading-none tracking-tighter md:text-7xl">
            {String(count).padStart(3, '0')}
          </span>
        </div>
      </div>
    </Motion.div>
  );
}
