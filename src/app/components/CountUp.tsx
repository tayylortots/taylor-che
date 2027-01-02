import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

// Counts up to a number like "800,000+" once, the first time it's on screen.
// The real number is always in the page: it holds the width so nothing shifts, and it's what screen readers say.
export function CountUp({ value }: { value: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const shown = useRef<HTMLSpanElement>(null);
  const inView = useInView(box, { once: true, amount: 1 });
  const reduce = useReducedMotion();
  const end = Number(value.replace(/\D/g, ''));
  const suffix = value.replace(/[\d,]/g, '');

  useEffect(() => {
    if (reduce || !inView) return;
    const run = animate(0, end, {
      duration: 1.6,
      delay: 0.3, // lets the card finish most of its fade first
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (shown.current) shown.current.textContent = Math.round(v).toLocaleString('en-US') + suffix; },
    });
    return () => run.stop();
  }, [inView, reduce, end, suffix]);

  if (reduce) return <>{value}</>;
  return (
    <span ref={box} className="inline-grid tabular-nums">
      <span className="[grid-area:1/1] opacity-0">{value}</span>
      <span ref={shown} aria-hidden="true" className="[grid-area:1/1]">{`0${suffix}`}</span>
    </span>
  );
}
