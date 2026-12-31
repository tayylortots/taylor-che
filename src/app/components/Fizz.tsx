import { useEffect, useRef } from 'react';
import { pudding } from './PuddingCursor';

// The little row of bubbles after the sentence. Every second or two one of them swells, pops and comes back as a different one.
// Hand-drawn feel: it steps from frame to frame, with no smoothing. Only the characters of the row itself are used.

const ROW = ['₊', '°', '🫧', '•', '˚', '‧'];
const FRAME = 85; // ms per frame
type Look = [text: string, scale: number, opacity?: number];

export function Fizz() {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slots = Array.from(root.current!.children).map((n) => n.firstElementChild as HTMLElement), now = [...ROW];
    const rest = (g: string, i: number) => (g === '🫧' && i !== 2 ? 0.62 : g !== '🫧' && i === 2 ? 1.35 : 1); // small bubbles in the small places, and the other way round
    const show = (i: number, [text, scale, opacity = 1]: Look) => { const n = slots[i]; n.textContent = text; n.style.transform = `scale(${scale})`; n.style.opacity = `${opacity}`; pudding.fizz(); };
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    let timer = 0, seen = true, busy = false, last = -1;
    const later = () => { window.clearTimeout(timer); if (seen && !busy) timer = window.setTimeout(pop, 700 + Math.random() * 1300); };
    const pop = () => {
      let i = last; while (i === last) i = Math.floor(Math.random() * ROW.length); last = i;
      if (now[i] === '🫧' && now.filter((g) => g === '🫧').length === 1 && Math.random() < 0.7) { const o = ROW.map((_, j) => j).filter((j) => j !== i); i = last = pick(o); } // keep a real bubble around most of the time
      const old = now[i], s = rest(old, i), others = now.filter((_, j) => j !== i);
      const next = others.includes('🫧') ? pick(ROW.filter((g) => g !== old)) : pick(ROW.filter((g) => g !== old && (old === '🫧' || g === '🫧'))), z = rest(next, i);
      const frames: Look[] = [
        [old, s * 1.14], [old, s * 1.3], [old, s * 1.42, 0.75],          // swells
        ['‧˚‧', 0.95], ['‧ ‧', 1.25, 0.6], ['', 1], ['', 1], ['', 1],     // pops, and is gone for a moment
        ['‧', 0.8, 0.7], ['•', 0.75], [next, z * 0.72], [next, z * 1.12], [next, z], // a new one grows in
      ];
      busy = true; let k = 0;
      const step = () => { show(i, frames[k++]); if (k < frames.length) timer = window.setTimeout(step, FRAME); else { now[i] = next; busy = false; later(); } };
      step();
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; later(); }); io.observe(root.current!);
    return () => { window.clearTimeout(timer); io.disconnect(); busy = true; };
  }, []);
  return <span ref={root} className="fizz" aria-hidden="true">{ROW.map((g, i) => <span key={i} style={{ width: i === 2 ? '1.3em' : '.5em' }}><i style={{ transform: 'scale(1)' }}>{g}</i></span>)}</span>;
}
