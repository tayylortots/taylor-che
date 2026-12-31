import { useEffect, useRef } from 'react';
import { pudding } from './PuddingCursor';

// The little row of bubbles after the sentence, animated like a flip book: every second it cuts straight to the next frame,
// where a few of the bubbles have become different ones. No fading, no growing. Only the characters of the row itself are used.

const ROW = ['₊', '°', '🫧', '•', '˚', '‧'];
const FRAME = 1000;   // ms each frame is held
const MOST = 2;       // the same bubble never shows more often than this at once
const CHANGES = 3;    // how many bubbles are different in the next frame

export function Fizz() {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slots = Array.from(root.current!.children).map((n) => n.firstElementChild as HTMLElement), now = [...ROW];
    const scale = (g: string, i: number) => (g === '🫧' && i !== 2 ? 0.62 : g !== '🫧' && i === 2 ? 1.35 : 1); // small bubbles in the small places, and the other way round
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    let timer = 0;
    const next = () => {
      const left = ROW.map((_, i) => i), turn: number[] = [];
      while (turn.length < CHANGES) turn.push(left.splice(Math.floor(Math.random() * left.length), 1)[0]);
      turn.forEach((i) => { now[i] = pick(ROW.filter((g) => g !== now[i] && now.filter((x) => x === g).length < MOST)); });
      if (!now.includes('🫧')) now[pick(turn)] = '🫧'; // always at least one real bubble
      turn.forEach((i) => { slots[i].textContent = now[i]; slots[i].style.transform = `scale(${scale(now[i], i)})`; });
      pudding.fizz();
    };
    const io = new IntersectionObserver(([e]) => { window.clearInterval(timer); if (e.isIntersecting) timer = window.setInterval(next, FRAME); }); io.observe(root.current!);
    return () => { window.clearInterval(timer); io.disconnect(); };
  }, []);
  return <span ref={root} className="fizz" aria-hidden="true">{ROW.map((g, i) => <span key={i} style={{ width: i === 2 ? '1.3em' : '.5em' }}><i style={{ transform: 'scale(1)' }}>{g}</i></span>)}</span>;
}
