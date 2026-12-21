import { useEffect, useRef } from 'react';

export default function CursorDot() {
  const dotRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dot = dotRef.current;
    if (!fine || reduce || !dot) return undefined;

    const move = (event) => {
      const interactive = event.target.closest?.('a, button');
      dot.style.transform = `translate3d(${event.clientX - 6}px, ${event.clientY - 6}px, 0) scale(${interactive ? 1.9 : 1})`;
      dot.style.opacity = '1';
    };
    const hide = () => {
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-3 w-3 rounded-full bg-accent opacity-0 ring-2 ring-paper/70 will-change-transform lg:block"
    />
  );
}
