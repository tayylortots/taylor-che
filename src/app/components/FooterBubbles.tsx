import { useEffect, useRef, useState } from 'react';
import { getWarpMap, canWarp, WARP_MAX } from './BubbleCursor';

// Slow, flat bubbles that drift in from the left and across the footer and pop one at a time.
// Drawn on a canvas in a flat style, thin white outlines only.
// Click or tap a bubble to pop it. It stays still for anyone who prefers reduced motion.

type Bubble = {
  x: number; y: number; vy: number; r: number; speed: number; sway: number; swayHz: number; phase: number; popX: number; cy: number;
  pop?: { px: number; py: number; off: number; dashes: { len: number; travel: number }[]; drops: { a: number; dist: number; size: number }[] };
  wy?: number;
  born: number; popAt: number; poppedAt: number; // seconds on the loop clock; poppedAt < 0 while alive
};

const SWELL = 0.09; // seconds the bubble swells before it bursts (same as the cursor bubble)
const BURST = 0.4; // seconds the burst takes
const BURST_START = SWELL;
const POP_SECONDS = SWELL + BURST;
const FADE_IN = 1.6;
const FOOTER_BEND = 1.8; // the footer is mostly flat color, so the lens is stronger here to read at all

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const burstEase = (t: number) => 1 - (1 - t) ** 3.2;

export function FooterBubbles({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const warpRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [warpUrl, setWarpUrl] = useState('');
  const [warpOk] = useState(() => canWarp());
  const activeRef = useRef(active);
  const kickRef = useRef<() => void>(() => {});
  activeRef.current = active;

  useEffect(() => {
    if (active) kickRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (warpOk) setWarpUrl(getWarpMap());

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const bubbles: Bubble[] = [];
    let clock = 0;
    let last = 0;
    let nextSpawn = 0;
    let raf = 0;
    let running = false;

    const maxCount = () => (W < 640 ? 2 : 3);
    const spawn = (seeded = false) => {
      const small = W < 640;
      const r = rand(small ? 9 : 11, small ? 34 : 46); // radius in px
      const bigSlow = 1 - (r / 46) * 0.35; // bigger bubbles drift a little slower
      const crossing = rand(30, 42); // seconds to cross the whole footer, left to right
      const lo = H * 0.1, hi = H * 0.9;
      const y0 = rand(lo, hi);
      const yEnd = rand(lo, hi); // a slow slant up or down, so the paths aren't all level
      bubbles.push({
        x: seeded ? rand(W * 0.04, W * 0.55) : -r - 6, // they float in from the left edge
        y: y0,
        vy: (yEnd - y0) / crossing,
        r,
        speed: ((W + r * 2) / crossing) * bigSlow,
        sway: rand(8, 20), // gentle up-and-down bob
        swayHz: rand(0.08, 0.18),
        phase: rand(0, Math.PI * 2),
        popX: rand(W * 0.45, W * 0.98), // each one pops at its own spot
        cy: y0,
        born: clock,
        popAt: clock + crossing * 1.2,
        poppedAt: -1,
      });
    };

    // The same pop as the cursor bubble: a quick swell, then a thin ring snaps outward, short dashes fly off the edge,
    // and small bubbles also scatter a few droplets. Everything is flat white, like the clouds.
    const startPop = (b: Bubble, px = b.x, py = b.cy) => {
      if (b.poppedAt >= 0) return;
      b.poppedAt = clock;
      const n = Math.min(18, Math.max(10, Math.round((Math.PI * 2 * b.r) / 17)));
      b.pop = {
        px, py,
        off: Math.random() * Math.PI,
        dashes: Array.from({ length: n }, () => ({ len: 8 + Math.random() * 5, travel: 12 + Math.random() * 12 })),
        drops: b.r <= 30 ? Array.from({ length: 7 }, () => ({ a: Math.random() * Math.PI * 2, dist: 30 + Math.random() * 24, size: 4 + Math.random() * 4 })) : [],
      };
    };

    // Flat, like the illustration: a plain circle in the cursor bubble's white-to-gray. No rim, no shine.
    const drawBubble = (b: Bubble) => {
      const age = clock - b.born;
      const x = b.x;
      const y = b.y + Math.sin(clock * b.swayHz * Math.PI * 2 + b.phase) * b.sway;
      b.cy = y; // where it is on screen right now, for clicks
      b.wy = y;
      const fade = Math.min(1, age / FADE_IN);
      const since = b.poppedAt < 0 ? -1 : clock - b.poppedAt;
      ctx.save();
      if (since < BURST_START) {
        // alive, or in the short swell just before the burst
        const sw = since < 0 ? 0 : easeOut(Math.min(1, since / SWELL));
        const r = b.r * (1 + sw * 0.1);
        if (fade > 0.002) {
          ctx.globalAlpha = fade;
          // just a thin white outline, like the rings in the pop
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (b.pop) {
        const bt = Math.min(1, (since - SWELL) / BURST);
        const e = burstEase(bt);
        const a = 1 - bt;
        const cx = x;
        const r0 = b.r * 1.1;
        const white = (al: number) => `rgba(255, 255, 255, ${al})`;
        // ring snaps outward and fades
        const g = Math.min(20, Math.max(10, b.r * 0.6));
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = white(0.9 * a);
        ctx.beginPath();
        ctx.arc(cx, y, r0 + g * e, 0, Math.PI * 2);
        ctx.stroke();
        // dashes flying off the edge
        ctx.lineCap = 'round';
        ctx.lineWidth = 2.5;
        const n = b.pop.dashes.length;
        b.pop.dashes.forEach((d, i) => {
          const ang = b.pop!.off + (i / n) * Math.PI * 2;
          const cs = Math.cos(ang), sn = Math.sin(ang);
          const start = r0 + d.travel * e;
          const len = d.len * (1 - 0.75 * e);
          ctx.strokeStyle = white(0.85 * a);
          ctx.beginPath();
          ctx.moveTo(x + cs * start, y + sn * start);
          ctx.lineTo(x + cs * (start + len), y + sn * (start + len));
          ctx.stroke();
        });
        // droplets from the pointer (small bubbles only)
        b.pop.drops.forEach((d) => {
          const dx = x + (b.pop!.px - b.x) + Math.cos(d.a) * d.dist * e;
          const dy = y + (b.pop!.py - b.cy) + Math.sin(d.a) * d.dist * e;
          ctx.fillStyle = white(0.8 * a);
          ctx.beginPath();
          ctx.arc(dx, dy, (d.size / 2) * (1 - 0.8 * e), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;

      if (activeRef.current && clock >= nextSpawn && bubbles.filter(b => b.poppedAt < 0).length < maxCount()) {
        spawn();
        nextSpawn = clock + rand(6, 10);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        if (b.poppedAt < 0) {
          b.x += b.speed * dt;
          b.y += b.vy * dt;
          // pop at its own height (or when its time is up)
          if (clock >= b.popAt || b.x >= b.popX) startPop(b);
          // when the visitor leaves the footer, let whatever is left pop gently
          if (!activeRef.current && b.poppedAt < 0 && Math.random() < dt * 0.9) startPop(b);
        } else if (clock - b.poppedAt > POP_SECONDS) {
          bubbles.splice(i, 1);
          continue;
        }
        drawBubble(b);
      }

      // each live bubble bends what is behind it, in proportion to its own size
      const pool = warpRefs.current;
      let slot = 0;
      for (const b of bubbles) {
        const el = pool[slot];
        if (!el || b.wy === undefined) continue;
        slot++;
        const since = b.poppedAt < 0 ? -1 : clock - b.poppedAt;
        const fade = Math.min(1, (clock - b.born) / FADE_IN);
        const out = since < 0 ? 1 : Math.max(0, 1 - since / SWELL);
        const D = b.r * 2 * 1.15;
        el.style.visibility = fade * out > 0.02 ? 'visible' : 'hidden';
        el.style.width = el.style.height = `${D}px`;
        el.style.opacity = `${fade * out}`;
        el.style.transform = `translate3d(${b.x - D / 2}px, ${b.wy - D / 2}px, 0)`;
      }
      for (; slot < pool.length; slot++) if (pool[slot]) pool[slot]!.style.visibility = 'hidden';

      if (bubbles.length === 0 && !activeRef.current) {
        running = false; // nothing left to draw, so stop the loop until the footer is calm again
        ctx.clearRect(0, 0, W, H);
        warpRefs.current.forEach((el) => { if (el) el.style.visibility = 'hidden'; });
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      if (bubbles.length === 0) {
        // a few bubbles already on their way, so the screen doesn't start empty
        spawn(true);
        nextSpawn = clock + rand(3, 5);
      }
      raf = requestAnimationFrame(frame);
    };
    // Click or tap a bubble to pop it. Links and buttons keep their own clicks.
    const onClick = (e: MouseEvent) => {
      if (!activeRef.current || bubbles.length === 0) return;
      if ((e.target as Element | null)?.closest?.('a, button, [role="button"], summary')) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        if (b.poppedAt >= 0 || clock - b.born < 0.4) continue;
        if (Math.hypot(px - b.x, py - b.cy) <= b.r + 6) { startPop(b, px, py); break; }
      }
    };
    window.addEventListener('click', onClick);
    kickRef.current = start;
    if (activeRef.current) start();

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      ro.disconnect();
      window.removeEventListener('click', onClick);
      kickRef.current = () => {};
    };
  }, []);

  return (
    <>
      {/* invisible patches under each bubble: only what is behind them is bent, feathered to nothing at the edge */}
      {warpOk && warpUrl && [0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => { warpRefs.current[i] = el; }}
          aria-hidden
          className="absolute top-0 left-0 pointer-events-none z-[11]"
          style={{
            width: 0, height: 0, borderRadius: '50%', visibility: 'hidden',
            backdropFilter: 'url(#footer-warp)',
            WebkitBackdropFilter: 'url(#footer-warp)',
            maskImage: 'radial-gradient(circle closest-side, #000 55%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(circle closest-side, #000 55%, transparent 100%)',
            willChange: 'transform, width, height, opacity',
          }}
        />
      ))}
      {warpOk && warpUrl && (
        <svg width="0" height="0" style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden>
          <defs>
            <filter id="footer-warp" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              <feImage href={warpUrl} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={WARP_MAX * 2 * FOOTER_BEND} xChannelSelector="R" yChannelSelector="G" result="bent" />
              <feGaussianBlur in="bent" stdDeviation="0.0075" />
            </filter>
          </defs>
        </svg>
      )}
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none z-[12]" />
    </>
  );
}
