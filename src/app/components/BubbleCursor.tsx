



// The "pop" when you click: the bubble swells, then bursts. A thin ring snaps outward, short dashes fly off the
// bubble's edge, and (for small bubbles) a few droplets scatter from the pointer.
export const BURST_MS = 400;
export function burst(cx: number, cy: number, w: number, h: number, r: number, px: number, py: number) {
  const base = 'position:fixed;left:0;top:0;pointer-events:none;z-index:calc(var(--layer-cursor) + 2);';
  const ease = 'cubic-bezier(0.12, 0.75, 0.25, 1)';
  const done = (a: Animation, n: HTMLElement) => a.finished.then(() => n.remove(), () => n.remove());

  // ring
  const ring = document.createElement('div');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.cssText = `${base}width:${w}px;height:${h}px;border-radius:${r}px;border:1px solid rgba(175,175,175,0.9);`;
  document.body.appendChild(ring);
  const at = `translate3d(${cx - w / 2}px, ${cy - h / 2}px, 0)`;
  const g = Math.min(20, Math.max(10, Math.min(w, h) * 0.3));
  done(
    ring.animate(
      [
        { transform: `${at} scale(1, 1)`, opacity: 1 },
        { transform: `${at} scale(${(w + g * 2) / w}, ${(h + g * 2) / h})`, opacity: 0 },
      ],
      { duration: BURST_MS, easing: ease }
    ),
    ring
  );

  // dashes flying off the edge
  const isEllipse = r >= Math.min(w, h) / 2 - 1;
  const n = Math.min(18, Math.max(10, Math.round((2 * (w + h)) / 34)));
  const off = Math.random() * Math.PI;
  for (let i = 0; i < n; i++) {
    const a = off + (i / n) * Math.PI * 2;
    const cs = Math.cos(a), sn = Math.sin(a);
    const t = isEllipse
      ? 1 / Math.sqrt((cs / (w / 2)) ** 2 + (sn / (h / 2)) ** 2)
      : Math.min(w / 2 / Math.max(Math.abs(cs), 1e-6), h / 2 / Math.max(Math.abs(sn), 1e-6));
    const ex = cx + cs * t, ey = cy + sn * t;
    const len = 8 + Math.random() * 5;
    const d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText = `${base}width:${len}px;height:2.5px;margin:-1.25px 0 0 ${-len / 2}px;border-radius:2px;background:#afafaf;`;
    document.body.appendChild(d);
    const from = `translate3d(${ex}px, ${ey}px, 0) rotate(${a}rad)`;
    const travel = 12 + Math.random() * 12;
    done(
      d.animate(
        [
          { transform: `${from} translateX(0px) scaleX(1)`, opacity: 1 },
          { transform: `${from} translateX(${travel}px) scaleX(0.25)`, opacity: 0 },
        ],
        { duration: BURST_MS - 40 + Math.random() * 80, easing: ease }
      ),
      d
    );
  }

  // droplets from the pointer (small bubbles only, so a big card isn't sprinkled)
  if (w <= 140 && h <= 80) {
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 24;
      const size = 4 + Math.random() * 4;
      const d = document.createElement('div');
      d.setAttribute('aria-hidden', 'true');
      d.style.cssText = `${base}width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,#ffffff,#b5b5b5);box-shadow:0 0 0 1px rgba(175,175,175,0.5);`;
      document.body.appendChild(d);
      const from = `translate3d(${px - size / 2}px, ${py - size / 2}px, 0)`;
      const to = `translate3d(${px - size / 2 + Math.cos(a) * dist}px, ${py - size / 2 + Math.sin(a) * dist}px, 0)`;
      done(
        d.animate(
          [
            { transform: `${from} scale(1)`, opacity: 1 },
            { transform: `${to} scale(0.2)`, opacity: 0 },
          ],
          { duration: BURST_MS + Math.random() * 120, easing: ease }
        ),
        d
      );
    }
  }
}

// ---- the warp: an invisible, feathered patch under the pointer that very gently bends what's behind it (no disc, no rim)
const WARP_STRENGTH = 0.17; // how much the middle is magnified
export const WARP_MAX = 0.07;      // largest pull of any pixel, as a fraction of the patch width (matches the map below)
let warpMapUrl = '';
export function getWarpMap() {
  if (warpMapUrl || typeof document === 'undefined') return warpMapUrl;
  // Displacement map: red = x pull, green = y pull (128 = none). The middle reads from slightly nearer the centre
  // (a soft magnify) and the pull eases to nothing at the edge so there is no visible seam.
  const N = 160;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(N, N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const nx = ((x + 0.5) / N) * 2 - 1;
      const ny = ((y + 0.5) / N) * 2 - 1;
      const r = Math.hypot(nx, ny);
      let dx = 0, dy = 0;
      if (r < 1 && r > 0) {
        const f = 1 - r * r;
        const d = -(WARP_STRENGTH * r * f * f * 1.6); // squared falloff: flat edge, smooth middle
        dx = (d * nx) / r;
        dy = (d * ny) / r;
      }
      const k = (y * N + x) * 4;
      const enc = (v: number) => Math.round(128 + Math.max(-1, Math.min(1, v / (WARP_MAX * 2))) * 127);
      img.data[k] = enc(dx);
      img.data[k + 1] = enc(dy);
      img.data[k + 2] = 128;
      img.data[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  warpMapUrl = c.toDataURL('image/png');
  return warpMapUrl;
}
export const canWarp = () =>
  typeof CSS !== 'undefined' &&
  (CSS.supports?.('backdrop-filter', 'url(#a)') || CSS.supports?.('-webkit-backdrop-filter', 'url(#a)'));

// ---- only react to things that are completely in view: inside the window and inside any scrolling or clipped panel around them

// Greys from the site (#e5e5e5 borders, #afafaf icons). Kept light so it reads as a bubble's edge. No colour, just a soft sheen.
// Soap-bubble outline: a thin, even ring with a single faint tint on one side (no shine or highlights).
// Only that tint changes hue (slowly, between pink, lilac and blue), and the whole ring turns gently as you move.
