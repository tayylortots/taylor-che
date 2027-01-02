import { useEffect, useRef, useState, type RefObject } from 'react';
import { canWarp } from './BubbleCursor';

// The bottom edge of the card is a lip of liquid glass: whatever scrolls past it stretches, folds over and ripples.
// It is flat at the very top and the very end of a page, so nothing resting there is hard to read.
// Browsers that can't bend what is behind an element (Safari, Firefox) get a soft blur that fades in toward the edge instead.

export const HEIGHT = 88;   // px; shorter on small screens
const FOLD = 2.55;   // how far the glass curls: above about 1.6 the picture turns back on itself near the edge
const RIPPLE = 0.30; // how uneven the curl is from left to right

// Safari (and every browser on an iPhone) says it can bend what is behind an element, but draws nothing
const safari = () => /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent);

export function GlassEdge({ scroller }: { scroller: RefObject<HTMLElement | null> }) {
  const edge = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null);
  const [bends] = useState(() => canWarp() && !safari());

  useEffect(() => {
    const el = edge.current!, sc = scroller.current; if (!sc) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let H = HEIGHT, reach = 0, raf = 0, last = 0, was = sc.scrollTop, k = 0, push = 0;

    // which way each point looks: red = sideways, green = up (128 = straight through)
    const build = () => {
      const card = el.parentElement!; H = card.clientWidth < 640 ? 64 : HEIGHT; const W = card.clientWidth;
      el.style.width = `${W}px`; el.style.height = `${H}px`; if (!bends || !svg.current) return;
      const w = Math.min(900, Math.ceil(W / 2)), h = Math.ceil(H), c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d')!, im = x.createImageData(w, h); reach = H * 2; // px of travel across the full range of a channel
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const t = (j + 0.5) / h, px = (i / w) * W, wave = Math.sin(px * 0.0105) + 0.6 * Math.sin(px * 0.0231 + 1.4) + 0.35 * Math.sin(px * 0.047 + 0.5);
        const f = FOLD + RIPPLE * wave, dy = (Math.sin(f * t) / f - t) * H, dx = (Math.cos(px * 0.0105) + 0.7 * Math.cos(px * 0.0231 + 1.4)) * t * t * 9 * Math.min(1, px / 60, (W - px) / 60), o = (j * w + i) * 4;
        im.data[o] = 128 + (dx / reach) * 255; im.data[o + 1] = 128 + (dy / reach) * 255; im.data[o + 2] = 128; im.data[o + 3] = 255;
      }
      x.putImageData(im, 0, 0);
      const img = svg.current.querySelector('feImage')!; img.setAttribute('href', c.toDataURL()); img.setAttribute('width', `${W}`); img.setAttribute('height', `${H}`);
    };

    const bend = svg.current?.querySelector('feDisplacementMap'); let set = '';
    const frame = (t: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (t - last) / 1000)); last = t;
      const y = sc.scrollTop, end = sc.scrollHeight - sc.clientHeight, v = (y - was) / dt; was = y;
      const ramp = (a: number) => { const n = Math.min(1, Math.max(0, a)); return n * n * (3 - 2 * n); };
      const want = ramp((y - 6) / 150) * ramp((end - y - 6) / 190); // flat at both ends
      k += (want - k) * Math.min(1, dt * 12); push += ((calm ? 0 : Math.min(1, Math.abs(v) / 2200)) - push) * Math.min(1, dt * 5); // moving fast pulls it a little further
      const s = k * (0.88 + 0.16 * push);
      el.style.visibility = k < 0.01 ? 'hidden' : 'visible';
      if (bends) { const v2 = (reach * s).toFixed(0); if (v2 !== set) bend?.setAttribute('scale', (set = v2)); } else el.style.opacity = `${k}`;
      raf = Math.abs(want - k) > 0.002 || push > 0.01 || Math.abs(v) > 1 ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); was = sc.scrollTop; raf = requestAnimationFrame(frame); } };
    const re = () => { build(); wake(); };
    build(); wake(); sc.addEventListener('scroll', wake, { passive: true });
    const ro = new ResizeObserver(re); ro.observe(el.parentElement!);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); sc.removeEventListener('scroll', wake); };
  }, [bends, scroller]);

  const look = bends ? 'url(#glass-edge)' : 'blur(7px)', fade = bends ? undefined : 'linear-gradient(transparent, #000 85%)';
  return (
    <>
      <div ref={edge} aria-hidden="true" data-edge="" className="absolute left-0 bottom-0 z-edge pointer-events-none" style={{ visibility: 'hidden', backdropFilter: look, WebkitBackdropFilter: look, maskImage: fade, WebkitMaskImage: fade }} />
      {bends && (
        <svg ref={svg} width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="glass-edge" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage x="0" y="0" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
    </>
  );
}
