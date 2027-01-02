import { useEffect, useRef, useState } from 'react';
import { RotateCcw, ArrowUp } from 'lucide-react';

const FONT = "font-['Work_Sans'] tracking-[0.42px]";
const PANEL = "bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView<T extends Element>(once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen] as const;
}

/** Looping product clip. Plays only while on screen; shows controls under reduced motion. */
export function ClipPlayer({ src, webm, caption, label }: { src: string; webm: string; caption: string; label: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const rm = reduced();
  useEffect(() => {
    const el = v.current;
    if (!el || rm) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [rm]);
  return (
    <figure className={`${PANEL} bg-[#f6f6f6] p-[10px] sm:p-[14px] md:p-[18px] flex flex-col gap-[10px] m-0`}>
      <video ref={v} muted loop playsInline preload="metadata" controls={rm} aria-label={label}
        className="block w-full h-auto rounded-[10px] sm:rounded-[14px] bg-[#f2ebdb]">
        <source src={webm} type="video/webm" /><source src={src} type="video/mp4" />
      </video>
      <figcaption className={`${FONT} text-[#767676] text-[11px] sm:text-[12px] md:text-[13px] px-[4px]`}>{caption}</figcaption>
    </figure>
  );
}

export interface PromptCase {
  area: string;
  prompt: string;
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
  alt: string;
}

type Phase = 'idle' | 'typing' | 'sending' | 'working' | 'done';

/** Types the prompt, sends it, then reveals a before/after slider. Final state under reduced motion. */
export function PromptDemo({ c }: { c: PromptCase }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [phase, setPhase] = useState<Phase>('idle');
  const [n, setN] = useState(0);
  const [pos, setPos] = useState(100); // % of the image showing "before"
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; cancelAnimationFrame(raf.current); };
  const raf = useRef(0);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const sweep = () => {
    const t0 = performance.now(), D = 1100;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3);
      setPos(100 - 50 * e);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const finish = () => { clear(); setN(c.prompt.length); setPhase('done'); setPos(50); };

  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setN(c.prompt.length); setPhase('done'); setPos(50); return; }
    clear(); setN(0); setPos(100); setPhase('typing');
    let i = 0;
    const tick = () => {
      i = Math.min(c.prompt.length, i + 2);
      setN(i);
      if (i < c.prompt.length) timers.current.push(window.setTimeout(tick, 18));
      else {
        later(() => setPhase('sending'), 350);
        later(() => setPhase('working'), 900);
        later(() => { setPhase('done'); sweep(); }, 2100);
      }
    };
    tick();
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, run]);

  const typing = phase === 'typing';
  const shown = c.prompt.slice(0, n);
  const done = phase === 'done';

  return (
    <div ref={ref} className={`${PANEL} p-[12px] sm:p-[16px] md:p-[20px] flex flex-col gap-[12px] sm:gap-[16px] ${FONT}`}>
      <p className="text-[#6f6f6f] text-[11px] sm:text-[12px] uppercase tracking-[0.08em] leading-[normal]">{c.area}</p>

      {/* composer */}
      <div className="rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e6e6] p-[12px] sm:p-[14px] flex flex-col gap-[10px]" onClick={() => { if (!done && phase !== 'idle') finish(); }}>
        <p className="text-[#555] text-[13px] sm:text-[14px] md:text-[15px] leading-[20px] sm:leading-[22px] md:leading-[24px] min-h-[96px] sm:min-h-[72px] m-0">
          <span className="sr-only">{`Prompt: ${c.prompt}`}</span>
          <span aria-hidden>{shown}</span>
          {typing && <span aria-hidden className="inline-block w-[2px] h-[1.1em] align-[-0.15em] bg-[#3b82f6] ml-[1px] animate-pulse" />}
        </p>
        <div className="flex items-center justify-between gap-[8px]">
          <span className="text-[#6f6f6f] text-[11px] sm:text-[12px]">
            {phase === 'working' ? 'Claude is working…' : phase === 'sending' ? 'Sending…' : done ? 'Shipped' : typing ? 'Typing…' : 'Prompt'}
          </span>
          <span aria-hidden className={`inline-flex size-[28px] items-center justify-center rounded-full text-white transition-all duration-300 ${phase === 'sending' ? 'bg-[#3b82f6] scale-110' : n > 0 ? 'bg-[#3b82f6]' : 'bg-[#d4d4d4]'} ${phase === 'working' || done ? 'opacity-40' : ''}`}>
            <ArrowUp className="size-[15px]" strokeWidth={2.2} />
          </span>
        </div>
      </div>

      {/* result */}
      <div className="relative w-full" style={{ aspectRatio: '1600 / 1000' }}>
        <div className={`absolute inset-0 rounded-[10px] sm:rounded-[14px] overflow-hidden bg-[#ececec] transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`} aria-hidden={!done} {...(done ? {} : { inert: '' })}>
          <img src={c.after} alt={done ? c.alt : ''} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <img src={c.before} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} loading="lazy" />
          <span className="absolute top-[8px] left-[8px] rounded-full bg-black/65 text-white text-[10px] sm:text-[11px] px-[8px] py-[3px] leading-none">{c.beforeLabel}</span>
          <span className="absolute top-[8px] right-[8px] rounded-full bg-black/65 text-white text-[10px] sm:text-[11px] px-[8px] py-[3px] leading-none">{c.afterLabel}</span>
          <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,.25)] pointer-events-none" style={{ left: `${pos}%`, transform: 'translateX(-1px)' }}>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[30px] rounded-full bg-white shadow-[0_1px_6px_rgba(0,0,0,.35)] flex items-center justify-center text-[#555] text-[12px]">⇆</span>
          </div>
          <input type="range" min={0} max={100} step={0.5} value={pos} onChange={(e) => { cancelAnimationFrame(raf.current); setPos(Number(e.target.value)); }}
            aria-label={`Compare before and after: ${c.area}`} className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" style={{ touchAction: 'pan-y' }} />
        </div>
        {!done && (
          <div className="absolute inset-0 rounded-[10px] sm:rounded-[14px] border border-dashed border-[#d6d6d6] flex items-center justify-center text-[#6f6f6f] text-[12px] sm:text-[13px]">
            {phase === 'working' ? <span className="animate-pulse">Building the change…</span> : 'Before and after appears here'}
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-[12px]">
        <p className={`text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[21px] m-0 transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>{c.caption}</p>
        <button type="button" onClick={() => { clear(); setRun((r) => r + 1); setPhase('idle'); setN(0); setPos(100); }}
          aria-label="Replay this prompt" className={`shrink-0 inline-flex items-center gap-[6px] text-[#6f6f6f] hover:text-[#555] text-[11px] sm:text-[12px] transition-opacity ${done ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <RotateCcw className="size-[13px]" strokeWidth={1.8} />Replay
        </button>
      </div>
    </div>
  );
}

export interface Post { src?: string; source: string; caption: string; alt?: string }

/** Slots for the user's own screenshots of people asking how to play. Placeholder until `src` is set. */
export function SocialProof({ posts, cols = 3 }: { posts: Post[]; cols?: 2 | 3 }) {
  return (
    <div className={`grid grid-cols-1 ${cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-[12px] w-full`}>
      {posts.map((p, i) => (
        <figure key={i} className={`${PANEL} bg-[#f6f6f6] p-[10px] sm:p-[12px] flex flex-col gap-[8px] m-0 ${FONT}`}>
          {p.src ? (
            <img src={p.src} alt={p.alt ?? p.caption} className="block w-full h-auto rounded-[10px]" loading="lazy" />
          ) : (
            <div className="rounded-[10px] border border-dashed border-[#cfcfcf] aspect-[4/5] flex flex-col items-center justify-center gap-[4px] text-[#a8a8a8] text-[12px] text-center p-[12px]">
              <span>Screenshot slot {i + 1}</span><span className="text-[11px]">Blur usernames before adding</span>
            </div>
          )}
          <figcaption className="text-[#767676] text-[11px] sm:text-[12px] px-[2px]"><span className="text-[#6f6f6f] uppercase tracking-[0.08em] text-[10px] sm:text-[11px]">{p.source}</span><br />{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
