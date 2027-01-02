import { useEffect, useRef, useState } from 'react';
import { TileArt } from './MahjongTileFace';

/*
 * Index-card toy for the Mahjong coach: a pile of tiles from the app's own tile set (faces and
 * green backs) that drops to the bottom of the card. Pick any tile up, drag it around and let go:
 * gravity takes over, and it lands, stacks and slides against the others.
 * Tiles are axis-aligned boxes in a small fixed-step simulation; the loop sleeps once things settle.
 */
// null = a green back; numbers are tile kinds (dots 9-17, bamboo 18-26, white dragon 33, flowers 34+)
const FACES: (number | null)[] = [18, null, 13, 25, null, 33, 15, 20, null, 10, 22, null, 36, 34, null];
const TILT = [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3, -4, 2, -3, 5, -2]; // resting tilt (visual only)
const VARS = {
  '--hk-green': '#1f6e4a',
  '--hk-red': '#c62a2f',
  '--suit-dots': '#23457a',
  '--tile-face': '#fffaf0',
} as React.CSSProperties;
const EDGE = '#cdbf9f';

// Quarter-turns: some tiles stand, some lie on their side, some are upside down.
const ORI = [0, 90, 0, 180, 270, 0, 90, 0, 180, 0, 270, 0, 90, 180, 0];
type Body = { x: number; y: number; vx: number; vy: number; w: number; h: number };

export function MahjongTilesPlay() {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const dim = useRef({ w: 0, h: 0, tw: 28, th: 38 });
  const drag = useRef<{ i: number; dx: number; dy: number; last: { x: number; y: number; t: number }; vx: number; vy: number } | null>(null);
  const raf = useRef(0);
  const quiet = useRef(0);
  const started = useRef(false);
  const z = useRef(1);
  const [touched, setTouched] = useState(false);

  const draw = () => {
    bodies.current.forEach((b, i) => {
      const el = els.current[i];
      if (!el) return;
      const lift = drag.current?.i === i;
      const { tw, th } = dim.current;
      el.style.transform = `translate(${b.x + (b.w - tw) / 2}px, ${b.y + (b.h - th) / 2}px) rotate(${ORI[i] + (lift ? 0 : TILT[i])}deg) scale(${lift ? 1.1 : 1})`;
    });
  };

  const step = (dt: number) => {
    const { w, h, th } = dim.current;
    const B = bodies.current;
    const g = th * 42; // px/s²
    const held = drag.current?.i ?? -1;
    for (let i = 0; i < B.length; i++) {
      if (i === held) continue;
      const b = B[i];
      b.vy += g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    for (let pass = 0; pass < 4; pass++) {
      for (let a = 0; a < B.length; a++) for (let c = a + 1; c < B.length; c++) {
        const A = B[a], C = B[c];
        const ox = Math.min(A.x + A.w, C.x + C.w) - Math.max(A.x, C.x);
        const oy = Math.min(A.y + A.h, C.y + C.h) - Math.max(A.y, C.y);
        if (ox <= 0 || oy <= 0) continue;
        const aHeld = a === held, cHeld = c === held;
        const wa = aHeld ? 0 : cHeld ? 1 : 0.5, wc = cHeld ? 0 : aHeld ? 1 : 0.5;
        if (oy < ox) {
          // vertical contact: separate, kill the closing speed, and let an off-centre tile slide off
          const dir = A.y < C.y ? -1 : 1; // A above C => push A up (-)
          A.y += dir * oy * wa; C.y -= dir * oy * wc;
          const top = dir < 0 ? A : C, bot = dir < 0 ? C : A;
          if (top.vy > 0) top.vy *= -0.12;
          if (bot.vy < 0) bot.vy *= 0.5;
          const off = (top.x + top.w / 2) - (bot.x + bot.w / 2);
          top.vx += off * 0.9 * dt * 60 * 0.05;
          top.vx *= 0.94;
        } else {
          const dir = A.x < C.x ? -1 : 1;
          A.x += dir * ox * wa; C.x -= dir * ox * wc;
          const rel = A.vx - C.vx;
          if ((dir < 0 && rel > 0) || (dir > 0 && rel < 0)) { const m = rel * 0.5 * 0.9; A.vx -= m * (aHeld ? 0 : 1); C.vx += m * (cHeld ? 0 : 1); }
        }
      }
      for (let i = 0; i < B.length; i++) {
        const b = B[i];
        const pad = 4;
        if (b.x < pad) { b.x = pad; b.vx = Math.abs(b.vx) * 0.3; }
        if (b.x > w - b.w - pad) { b.x = w - b.w - pad; b.vx = -Math.abs(b.vx) * 0.3; }
        if (b.y > h - b.h - pad) { b.y = h - b.h - pad; if (b.vy > 0) b.vy *= -0.15; b.vx *= 0.82; }
        if (i === held && b.y < 0) b.y = 0;
      }
    }
    for (let i = 0; i < B.length; i++) {
      if (Math.abs(B[i].vy) < th * 0.35) B[i].vy = 0; // kill jitter
    }
  };

  const energy = () => bodies.current.reduce((s, b) => s + Math.abs(b.vx) + Math.abs(b.vy), 0);

  const loop = (() => {
    let last = 0, acc = 0;
    const tick = (t: number) => {
      if (!last) last = t;
      acc += Math.min(0.05, (t - last) / 1000);
      last = t;
      while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; }
      draw();
      if (drag.current || energy() > dim.current.th * 0.6) quiet.current = 0;
      else quiet.current++;
      if (quiet.current > 45) { raf.current = 0; last = 0; acc = 0; return; }
      raf.current = requestAnimationFrame(tick);
    };
    return () => { if (!raf.current) { quiet.current = 0; raf.current = requestAnimationFrame(tick); } };
  })();

  useEffect(() => {
    const el = box.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spawn = () => {
      const { w, tw, th } = dim.current;
      const n = FACES.length;
      bodies.current = FACES.map((_, i) => {
        const side = ORI[i] % 180 !== 0;
        const bw = side ? th : tw, bh = side ? tw : th;
        return { x: 6 + ((i * 0.618034) % 1) * (w - bw - 12), y: -th * (1.2 + i * 1.15), vx: 0, vy: 0, w: bw, h: bh };
      });
      if (reduce) { for (let k = 0; k < 900; k++) step(1 / 120); draw(); }
      else loop();
      return n;
    };
    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const tw = Math.round(Math.max(24, Math.min(36, w * 0.092)));
      const th = Math.round(tw * 1.34);
      const prev = dim.current;
      dim.current = { w, h, tw, th };
      els.current.forEach((t) => { if (t) { t.style.width = `${tw}px`; t.style.height = `${th}px`; } });
      if (started.current) {
        bodies.current.forEach((b, i) => {
          const side = ORI[i] % 180 !== 0;
          b.w = side ? th : tw; b.h = side ? tw : th;
          b.x = (b.x / prev.w) * w; b.y = Math.min(b.y, h - b.h);
        });
        if (reduce) { for (let k = 0; k < 600; k++) step(1 / 120); draw(); } else loop();
      }
    };
    layout();
    // Tiles stay off-screen until the card is on screen, then rain in.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) { started.current = true; spawn(); }
    }, { threshold: 0.45 });
    io.observe(el);
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; };
  }, []);

  const down = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const el = els.current[i]!;
    el.setPointerCapture(e.pointerId);
    const r = box.current!.getBoundingClientRect();
    const b = bodies.current[i];
    drag.current = { i, dx: e.clientX - r.left - b.x, dy: e.clientY - r.top - b.y, last: { x: e.clientX, y: e.clientY, t: performance.now() }, vx: 0, vy: 0 };
    b.vx = 0; b.vy = 0;
    el.style.zIndex = String(++z.current);
    el.style.boxShadow = `0 3px 0 ${EDGE}, 0 14px 22px rgba(60,40,20,.28)`;
    el.style.cursor = 'grabbing';
    setTouched(true);
    loop();
  };
  const move = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.i !== i) return;
    const r = box.current!.getBoundingClientRect();
    const { w, h } = dim.current;
    const b = bodies.current[i];
    b.x = Math.max(4, Math.min(w - b.w - 4, e.clientX - r.left - d.dx));
    b.y = Math.max(0, Math.min(h - b.h - 4, e.clientY - r.top - d.dy));
    const now = performance.now(), dt = Math.max(1, now - d.last.t) / 1000;
    d.vx = 0.6 * d.vx + 0.4 * ((e.clientX - d.last.x) / dt);
    d.vy = 0.6 * d.vy + 0.4 * ((e.clientY - d.last.y) / dt);
    d.last = { x: e.clientX, y: e.clientY, t: now };
    loop();
  };
  const up = (i: number) => () => {
    const d = drag.current;
    if (!d || d.i !== i) return;
    const { th } = dim.current;
    const b = bodies.current[i];
    const cap = th * 22;
    b.vx = Math.max(-cap, Math.min(cap, d.vx * 0.6));
    b.vy = Math.max(-cap, Math.min(cap, d.vy * 0.6));
    drag.current = null;
    const el = els.current[i]!;
    el.style.boxShadow = `0 3px 0 ${EDGE}, 0 6px 10px rgba(60,40,20,.16)`;
    el.style.cursor = 'grab';
    loop();
  };

  return (
    <div
      ref={box}
      className="relative w-full h-full overflow-hidden select-none"
      style={VARS}
      role="group"
      aria-label="Mahjong tiles you can pick up, drag and drop"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
    >
      {FACES.map((t, i) => (
        <div
          key={i}
          ref={(n) => { els.current[i] = n; }}
          onPointerDown={down(i)}
          onPointerMove={move(i)}
          onPointerUp={up(i)}
          onPointerCancel={up(i)}
          className={`absolute left-0 top-0 rounded-[5px] border ${t === null ? 'border-[#2f7d57] bg-[#2f7d57]' : 'border-[#cdbf9f] bg-[#fffaf0] p-[2px]'}`}
          style={{
            width: 28, height: 38, touchAction: 'none', cursor: 'grab', willChange: 'transform',
            transform: 'translate(0px,-200px)',
            boxShadow: `0 3px 0 ${EDGE}, 0 6px 10px rgba(60,40,20,.16)`,
          }}
        >
          {t === null
            ? <span className="absolute inset-[3px] rounded-[3px] border border-[#ffffff33] pointer-events-none" />
            : <TileArt tile={t} className="size-full pointer-events-none" />}
        </div>
      ))}
      <span
        className={`pointer-events-none absolute top-space-2 left-0 right-0 text-center font-['Work_Sans'] text-[11px] tracking-[0.04em] text-[#756b54] transition-opacity duration-500 ${touched ? 'opacity-0' : 'opacity-100'}`}
      >
        Pick up a tile
      </span>
    </div>
  );
}
