import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// A small glassy bubble that rides on the tip of the system cursor.
// - It grows as the pointer nears something clickable and shrinks as it moves away.
// - Over a clickable thing it stretches into a wobbly bubble that "captures" it.
// Desktop (mouse) only. Everything runs in one rAF loop with hand-rolled springs, so no React re-renders.

const TARGETS =
  'a[href], button, summary, [role="button"], label[for], [class*="cursor-pointer"], [class*="cursor-zoom"]';
const RANGE = 150; // px away from a target at which the bubble starts to react
const MIN_SIZE = 12;
const MAX_SIZE = 40;
const PAD = 8; // how far the captured bubble wraps past the element's edge, the same on every side and for every element
const RADIUS = 20; // one corner radius for everything that isn't already a pill

type Spring = { x: number; v: number };
const spring = (x = 0): Spring => ({ x, v: 0 });

function stepSpring(s: Spring, target: number, k: number, c: number, dt: number) {
  const n = Math.max(1, Math.ceil(dt / 0.008));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    s.v += (-k * (s.x - target) - c * s.v) * h;
    s.x += s.v * h;
  }
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// The "pop" when you click: the bubble swells, then bursts. A thin ring snaps outward, short dashes fly off the
// bubble's edge, and (for small bubbles) a few droplets scatter from the pointer.
export const BURST_MS = 400;
export function burst(cx: number, cy: number, w: number, h: number, r: number, px: number, py: number) {
  const base = 'position:fixed;left:0;top:0;pointer-events:none;z-index:9999;';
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
const WARP_MAX = 0.07;      // largest pull of any pixel, as a fraction of the patch width (matches the map below)
let warpMapUrl = '';
function getWarpMap() {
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
const canWarp = () =>
  typeof CSS !== 'undefined' &&
  (CSS.supports?.('backdrop-filter', 'url(#a)') || CSS.supports?.('-webkit-backdrop-filter', 'url(#a)'));

// ---- only react to things that are completely in view: inside the window and inside any scrolling or clipped panel around them
const VIS_TOL = 2;
const clipCache = new WeakMap<HTMLElement, { at: number; list: HTMLElement[] }>();
function clippers(el: HTMLElement, now: number) {
  const hit = clipCache.get(el);
  if (hit && now - hit.at < 800) return hit.list;
  const list: HTMLElement[] = [];
  for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
    const cs = getComputedStyle(p);
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') list.push(p);
  }
  clipCache.set(el, { at: now, list });
  return list;
}
function fullyInView(el: HTMLElement, r: DOMRect, now: number) {
  let l = 0, t = 0, rt = window.innerWidth, b = window.innerHeight;
  for (const c of clippers(el, now)) {
    const cr = c.getBoundingClientRect();
    l = Math.max(l, cr.left); t = Math.max(t, cr.top); rt = Math.min(rt, cr.right); b = Math.min(b, cr.bottom);
  }
  return r.left >= l - VIS_TOL && r.top >= t - VIS_TOL && r.right <= rt + VIS_TOL && r.bottom <= b + VIS_TOL;
}

// Greys from the site (#e5e5e5 borders, #afafaf icons). Kept light so it reads as a bubble's edge. No colour, just a soft sheen.
// Soap-bubble outline: a thin, mostly clear ring with a soft white highlight on one side and a single faint tint on the other.
// Only that tint changes hue (slowly, between pink, lilac and blue), and the whole ring turns gently as you move.
const IRIDESCENT = true;
const sheen = (deg: number, hue: number) =>
  `conic-gradient(from ${deg.toFixed(1)}deg, #f7f7f7 0deg, #e2e2e2 80deg, hsl(${hue.toFixed(0)}, 38%, 84%) 150deg, #e2e2e2 220deg, #fbfbfb 290deg, #f7f7f7 360deg)`;
const RING_GRADIENT = 'linear-gradient(135deg, #efefef 0%, #bdbdbd 48%, #e3e3e3 100%)';
const FREE_STYLE = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(140,140,140,0.08) 100%)',
  border: 'none',
  boxShadow: '0 4px 16px rgba(0,0,0,0.05), inset 0 2px 4px rgba(255,255,255,0.55)',
};
const CAPTURED_STYLE = {
  background: 'rgba(140,140,140,0.045)',
  border: 'none',
  boxShadow: '0 6px 24px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(255,255,255,0.55)',
};

export function BubbleCursor({ active = true, gone = false }: { active?: boolean; gone?: boolean }) {
  const goneRef = useRef(gone); // true while the visitor is in the footer: the bubble pops and the normal cursor shows
  goneRef.current = gone;
  const ref = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const gooRef = useRef<SVGSVGElement>(null);
  const gooARef = useRef<SVGRectElement>(null);
  const gooBRef = useRef<SVGRectElement>(null);
  const warpRef = useRef<HTMLDivElement>(null);
  const [warpUrl, setWarpUrl] = useState('');
  const [warpOk] = useState(() => canWarp());
  const [isMouse, setIsMouse] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    if (!mq) return;
    const update = () => setIsMouse(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    const ring = ringRef.current;
    const warp = warpRef.current;
    if (!isMouse || !active || !el || !ring || !warp) return;
    const reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && warpOk) setWarpUrl(getWarpMap());

    const mouse = { x: -100, y: -100, seen: false, inside: true, down: false };
    const S = { cx: spring(-100), cy: spring(-100), w: spring(MIN_SIZE), h: spring(MIN_SIZE), r: spring(MIN_SIZE / 2), op: spring(0), wx: spring(-100), wy: spring(-100), ws: spring(0), wd: spring(30) };
    let list: HTMLElement[] = [];
    let listAt = -1e9;
    let mode: 'free' | 'captured' = 'free';
    let smallCaptured = false;
    let lastHitEl: Element | null = null; // what the bubble is wrapping right now
    let poppedEl: Element | null = null; // after a pop, the bubble stays gone until the pointer leaves this
    let last = performance.now();
    let raf = 0;
    let introAt = -1;
    let wasGone = false;
    let inflateAt = -1, goneDone = false, inflating = false;
    const INFLATE_MS = 1100;
    const POP_SIZE = 76;
    let capturedAt = 0;
    let prevX = -100, prevY = -100, speed = 0;
    let candEl: Element | null = null, candSince = 0;
    let heldEl: HTMLElement | null = null, heldAt = 0;
    const CAPTURE_DELAY_MS = 150;
    const RELEASE_GRACE_MS = 260; // long enough to cross the gap to a neighbour
    let heldRect: DOMRect | null = null;
    let handoff: { a: DOMRect; start: number } | null = null;
    const HANDOFF_MS = 820;
    let pendingSnap = false;
    // Two touching bubbles: the old one buds a new bubble at the pointer, a neck forms between them (a peanut shape),
    // then the old one drains into the new one until a single bubble is left. An SVG blur-and-threshold filter makes the neck.
    const drawGoo = (k: number, a0: DOMRect, b0: DOMRect) => {
      const svg = gooRef.current, ra = gooARef.current, rb = gooBRef.current;
      if (!svg || !ra || !rb) return;
      const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
      const pad = (r: DOMRect) => ({ l: r.left - PAD, t: r.top - PAD, r: r.right + PAD, b: r.bottom + PAD });
      const A = pad(a0), B = pad(b0);
      // Both bubbles keep the plain rectangular shape of their own card. The new one slides out of the gap between the cards,
      // the gap fills with a soft bridge (that's the crease), and then the old one flows across the crevice into the new one,
      // keeping its edge by the gap until it has handed itself over, so the only thing that moves is the part right at the crevice.
      const horizontal = Math.abs((B.l + B.r) / 2 - (A.l + A.r) / 2) >= Math.abs((B.t + B.b) / 2 - (A.t + A.b) / 2);
      const grow = smooth(clamp(k / 0.5, 0, 1));
      const drain = smooth(clamp((k - 0.4) / 0.6, 0, 1));
      const MIN = 10;
      const a = { ...A }, b = { ...B };
      if (horizontal) {
        const right = B.l >= A.l;
        if (right) { b.r = lerp(B.l + MIN, B.r, grow); a.l = lerp(A.l, A.r - MIN, drain); }
        else { b.l = lerp(B.r - MIN, B.l, grow); a.r = lerp(A.r, A.l + MIN, drain); }
      } else {
        const down = B.t >= A.t;
        if (down) { b.b = lerp(B.t + MIN, B.b, grow); a.t = lerp(A.t, A.b - MIN, drain); }
        else { b.t = lerp(B.b - MIN, B.t, grow); a.b = lerp(A.b, A.t + MIN, drain); }
      }
      const set = (el: SVGRectElement, q: { l: number; t: number; r: number; b: number }) => {
        const w = Math.max(1, q.r - q.l), h = Math.max(1, q.b - q.t);
        el.setAttribute('x', String(q.l)); el.setAttribute('y', String(q.t));
        el.setAttribute('width', String(w)); el.setAttribute('height', String(h));
        el.setAttribute('rx', String(Math.min(RADIUS, w / 2, h / 2)));
      };
      set(ra, a);
      set(rb, b);
      svg.style.opacity = '1';
      svg.style.transition = 'none';
    };
    const INTRO_MS = 3200;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.inside = true;
      if (!mouse.seen) {
        mouse.seen = true;
        S.cx.x = e.clientX;
        S.cy.x = e.clientY;
        introAt = performance.now(); // the first time the bubble shows up, it gets blown above the cursor
      }
    };
    const onLeave = () => { mouse.inside = false; };
    const onDown = () => { mouse.down = true; };
    const onUp = () => { mouse.down = false; };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    // A click on something clickable plays the pop first; the click itself goes through once the pop has finished.
    let pending = false;
    let swellUntil = 0;
    const SWELL_MS = 90;
    const onClick = (e: MouseEvent) => {
      // keyboard clicks, our own replayed click, and reduced motion all go straight through
      if (!e.isTrusted || e.detail === 0 || reduce || mode !== 'captured') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (pending) return; // ignore extra clicks while the pop plays
      pending = true;
      const target = e.target as Element;
      const popTarget = lastHitEl;
      const init: MouseEventInit = {
        bubbles: true, cancelable: true, composed: true, view: window, button: 0, detail: 1,
        clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY,
        ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey,
      };
      swellUntil = performance.now() + SWELL_MS; // the bubble puffs up for a beat...
      window.setTimeout(() => {
        // ...then pops
        const w = Math.max(2, S.w.x), h = Math.max(2, S.h.x);
        burst(S.cx.x, S.cy.x, w, h, Math.max(0, S.r.x), mouse.x, mouse.y);
        S.op.x = 0; S.op.v = 0; // gone
        S.w.x = MIN_SIZE; S.h.x = MIN_SIZE; S.r.x = MIN_SIZE / 2; S.w.v = S.h.v = 0;
        poppedEl = popTarget; // and it stays gone until the pointer leaves what was clicked
        S.ws.x = 0; S.ws.v = 0;
      }, SWELL_MS);
      window.setTimeout(() => {
        pending = false;
        if (target.isConnected) target.dispatchEvent(new MouseEvent('click', init));
      }, SWELL_MS + BURST_MS);
    };
    window.addEventListener('click', onClick, true);
    window.addEventListener('mousedown', onDown, true);
    window.addEventListener('mouseup', onUp, true);

    // nearest clickable thing that is really on top at the pointer (not hidden behind a popup, not invisible)
    const findTarget = (now: number) => {
      if (now - listAt > 400) {
        list = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
        listAt = now;
      }
      const maxArea = window.innerWidth * window.innerHeight * 0.35;
      const found: { t: HTMLElement; r: DOMRect; d: number; area: number }[] = [];
      for (const t of list) {
        if (!t.isConnected) continue;
        const r = t.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        const area = r.width * r.height;
        if (area > maxArea) continue;
        if (!fullyInView(t, r, now)) continue; // cut off by the window or a scrolling panel: leave it alone
        const dx = Math.max(r.left - mouse.x, 0, mouse.x - r.right);
        const dy = Math.max(r.top - mouse.y, 0, mouse.y - r.bottom);
        const d = Math.hypot(dx, dy);
        if (d > RANGE) continue;
        found.push({ t, r, d, area });
      }
      found.sort((a, b) => a.d - b.d || a.area - b.area);
      for (const f of found) {
        const px = clamp(mouse.x, f.r.left + 2, f.r.right - 2);
        const py = clamp(mouse.y, f.r.top + 2, f.r.bottom - 2);
        const top = document.elementFromPoint(px, py);
        if (!top || !f.t.contains(top)) continue;
        if (parseFloat(getComputedStyle(f.t).opacity) < 0.1) continue;
        return f;
      }
      return null;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      let hit = mouse.seen && mouse.inside ? findTarget(now) : null;
      // after a pop the bubble stays gone until the pointer moves off the thing that was clicked
      if (poppedEl) {
        const pr = poppedEl.isConnected ? poppedEl.getBoundingClientRect() : null;
        const stillOn = !!pr && mouse.x >= pr.left && mouse.x <= pr.right && mouse.y >= pr.top && mouse.y <= pr.bottom;
        if (!stillOn) poppedEl = null;
      }
      // Reaching the footer: the bubble slowly swells bigger, then pops for good (until they leave), leaving only the normal cursor.
      if (goneRef.current && !wasGone) {
        const visible = mouse.seen && mouse.inside && S.op.x > 0.3 && !poppedEl && !reduce;
        if (visible) { inflateAt = now; goneDone = false; } else { inflateAt = -1; goneDone = true; }
      }
      if (!goneRef.current) {
        if (wasGone && !reduce) { introAt = now; S.cx.x = mouse.x; S.cy.x = mouse.y; } // back on the white: it's blown again, just above the cursor
        inflateAt = -1; goneDone = false;
      }
      wasGone = goneRef.current;
      inflating = goneRef.current && inflateAt > 0 && !goneDone;
      if (inflating && now - inflateAt >= INFLATE_MS) {
        burst(S.cx.x, S.cy.x, Math.max(2, S.w.x), Math.max(2, S.h.x), Math.max(0, S.r.x), S.cx.x, S.cy.x);
        S.op.x = 0; S.op.v = 0; S.ws.x = 0; S.ws.v = 0;
        goneDone = true; inflating = false;
      }
      const hidden = !!poppedEl || (goneRef.current && goneDone);
      if (hidden || inflating) hit = null; // no capturing while it swells

      // Calm mode: sweeping the mouse around shouldn't make the bubble jump from thing to thing.
      // It only grabs something once the pointer has slowed down and settled on it, and it lets go with a short grace period.
      const moved = Math.hypot(mouse.x - prevX, mouse.y - prevY);
      prevX = mouse.x; prevY = mouse.y;
      speed += (moved / Math.max(1, dt * 1000) - speed) * Math.min(1, dt * 12); // px per ms, smoothed
      let captured = !!hit && hit.d === 0;
      if (captured && hit) {
        if (hit.t !== candEl) { candEl = hit.t; candSince = now; }
        const settled = now - candSince >= CAPTURE_DELAY_MS && speed < 0.45;
        // Moving straight onto a neighbour: the bubble doesn't let go and start over. It stretches to hold both for a moment,
        // then draws itself in around the new one, like two touching bubbles joining and then becoming one.
        const gap = (a: DOMRect, b: DOMRect) => Math.hypot(Math.max(0, a.left - b.right, b.left - a.right), Math.max(0, a.top - b.bottom, b.top - a.bottom));
        if (!reduce && mode === 'captured' && heldEl && hit.t !== heldEl && heldRect && gap(heldRect, hit.r) < 56) {
          handoff = { a: heldRect, start: now };
          heldEl = hit.t; heldAt = now; heldRect = hit.r;
        } else if (settled || (mode === 'captured' && hit.t === heldEl)) { heldEl = hit.t; heldAt = now; heldRect = hit.r; }
        else captured = false;
      } else {
        candEl = null;
        // a short grace period before letting go, so brushing past an edge doesn't flicker
        if (mode === 'captured' && heldEl && heldEl.isConnected && now - heldAt < RELEASE_GRACE_MS && !hidden) {
          const hr = heldEl.getBoundingClientRect();
          const m = 28;
          if (mouse.x >= hr.left - m && mouse.x <= hr.right + m && mouse.y >= hr.top - m && mouse.y <= hr.bottom + m) {
            captured = true;
            hit = { t: heldEl, r: hr, d: 0 } as typeof hit;
          }
        }
        if (!captured) { heldEl = null; heldRect = null; if (handoff) { handoff = null; if (gooRef.current) gooRef.current.style.opacity = '0'; } }
      }
      lastHitEl = captured && hit ? hit.t : null;
      const nextMode = captured ? 'captured' : 'free';
      if (nextMode !== mode) {
        // a small squash as the bubble grabs or lets go
        if (!reduce) {
          if (nextMode === 'captured') capturedAt = now;
          else { S.w.v += -40; S.h.v += 30; }
        }
        mode = nextMode;
        const st = captured ? CAPTURED_STYLE : FREE_STYLE;
        el.style.background = st.background;
        el.style.border = st.border;
        el.style.boxShadow = st.boxShadow;
        ring.style.opacity = captured ? '1' : '0.85';
      }

      let tcx = mouse.x, tcy = mouse.y, tw: number, th: number, tr: number;
      if (captured && hit) {
        const r = hit.r;
        let joining = false;
        let snapNow = false;
        if (handoff) {
          const k = (now - handoff.start) / HANDOFF_MS;
          if (k >= 1) { handoff = null; snapNow = true; }
          else { joining = true; drawGoo(k, handoff.a, hit.r); }
        }
        if (snapNow) pendingSnap = true;
        const rcx = r.left + r.width / 2;
        const rcy = r.top + r.height / 2;
        // Small things lean a hair toward the pointer. Cards and rows stay dead-centred so the padding is equal on every side.
        const small = !joining && r.width <= 140 && r.height <= 80;
        smallCaptured = small;
        const lean = small ? 0.05 : 0;
        tcx = rcx + (mouse.x - rcx) * lean;
        tcy = rcy + (mouse.y - rcy) * lean;
        tw = r.width + PAD * 2;
        th = r.height + PAD * 2;
        // pills and round buttons stay fully round; everything else (cards, rows, links) gets the same soft corner
        const own = parseFloat(getComputedStyle(hit.t).borderTopLeftRadius) || 0;
        const isPill = own >= Math.min(r.width, r.height) / 2 - 1;
        tr = isPill ? Math.min(tw, th) / 2 : Math.min(RADIUS, Math.min(tw, th) / 2);
        if (!reduce && small) {
          tw += Math.sin(now * 0.0035) * 1.4;
          th += Math.cos(now * 0.003) * 1.4;
        }
        if (mouse.down) { tw -= 6; th -= 6; }
        if (now < swellUntil) { tw += 10; th += 10; }
      } else {
        const t = hit ? 1 - clamp(hit.d / RANGE, 0, 1) : 0;
        const calm = 1 - clamp(speed / 1.6, 0, 0.6); // moving fast: stays small and quiet
        const s = MIN_SIZE + (MAX_SIZE - MIN_SIZE) * smooth(t) * calm;
        tw = th = mouse.down ? s - 4 : s;
        tr = tw / 2;
        // Intro: the bubble is blown up just above the cursor, floats there a moment so it's noticed, then drifts down onto the tip.
        if (!reduce && introAt > 0 && !mouse.down) {
          const k = (now - introAt) / INTRO_MS;
          if (k < 1) {
            const inflate = smooth(smooth(clamp(k / 0.45, 0, 1))); // 0..0.45: slowly blown up
            const settle = smooth(smooth(clamp((k - 0.55) / 0.45, 0, 1))); // 0.55..1: slowly drifts down and shrinks to its normal size
            const big = 52 * inflate * (1 - settle) + s * settle;
            tw = th = Math.max(tw, big);
            tr = tw / 2;
            tcy -= 40 * inflate * (1 - settle);
          } else introAt = -1;
        }
        if (inflating) {
          const kk = clamp((now - inflateAt) / INFLATE_MS, 0, 1);
          tw = th = Math.max(tw, 12 + (POP_SIZE - 12) * smooth(kk));
          tr = tw / 2;
        }
      }

      if (pendingSnap) {
        // the joined bubble has become the single new one: hand over to the real bubble at exactly the same place
        pendingSnap = false;
        S.cx.x = tcx; S.cy.x = tcy; S.w.x = tw; S.h.x = th; S.r.x = tr;
        S.cx.v = S.cy.v = S.w.v = S.h.v = S.r.v = 0;
        const g = gooRef.current;
        if (g) { g.style.transition = 'opacity 0.16s'; g.style.opacity = '0'; }
      }
      // Capturing is slow and soft, like blowing a bubble over the thing: gentle springs with no bounce for the first moments, firmer afterwards so it still follows a scroll.
      const blow = captured ? clamp((now - capturedAt) / 1400, 0, 1) : 1;
      const posK = captured ? 28 + 142 * blow : 900, posC = captured ? 10 + 10 * blow : 48;
      const sizeK = inflating ? 90 : captured ? 20 + 200 * blow : 170, sizeC = reduce ? 36 : captured ? 8.5 + 7.5 * blow : 20;
      stepSpring(S.cx, tcx, posK, posC, dt);
      stepSpring(S.cy, tcy, posK, posC, dt);
      stepSpring(S.w, tw, sizeK, sizeC, dt);
      stepSpring(S.h, th, sizeK, sizeC, dt);
      stepSpring(S.r, tr, sizeK, sizeC, dt);
      stepSpring(S.op, mouse.seen && mouse.inside && !hidden ? 1 : 0, 300, 30, dt);

      const w = Math.max(2, S.w.x), h = Math.max(2, S.h.x);
      const rot = captured && !reduce && smallCaptured ? Math.sin(now * 0.002) * 0.5 : 0;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.borderRadius = `${Math.max(0, S.r.x)}px`;
      el.style.opacity = handoff ? '0' : `${clamp(S.op.x, 0, 1)}`; // while two bubbles are joining, the SVG one is drawn instead
      el.style.transform = `translate3d(${S.cx.x - w / 2}px, ${S.cy.x - h / 2}px, 0) rotate(${rot}deg)`;
      if (IRIDESCENT) ring.style.background = sheen(now * 0.012 + (S.cx.x + S.cy.x) * 0.12, 270 + Math.sin(now * 0.0006 + (S.cx.x + S.cy.x) * 0.002) * 70);

      // --- the warp rides with the bubble the whole time, so it is already there when you reach something (no fade-in, no wait).
      // It is small and subtle under the little free bubble, and opens up to a patch the size of the item's bubble when captured.
      const warpShow = mouse.seen && mouse.inside && !hidden && !reduce && warpOk;
      const dT = captured ? clamp(Math.min(tw, th) * 1.15, 60, 100) : clamp(tw * 1.8, 22, 80);
      let wtx = S.cx.x, wty = S.cy.x;
      if (captured) {
        const minX = tcx - tw / 2 + dT / 2, maxX = tcx + tw / 2 - dT / 2;
        const minY = tcy - th / 2 + dT / 2, maxY = tcy + th / 2 - dT / 2;
        wtx = minX > maxX ? tcx : clamp(mouse.x, minX, maxX);
        wty = minY > maxY ? tcy : clamp(mouse.y, minY, maxY);
      }
      if (S.ws.x < 0.03 && warpShow) { S.wx.x = wtx; S.wy.x = wty; S.wx.v = S.wy.v = 0; S.wd.x = dT; S.wd.v = 0; } // start exactly under the pointer
      stepSpring(S.wx, wtx, 600, 40, dt);
      stepSpring(S.wy, wty, 600, 40, dt);
      stepSpring(S.wd, dT, 420, 30, dt);
      stepSpring(S.ws, warpShow ? 1 : 0, 500, 40, dt);
      const wsv = clamp(S.ws.x, 0, 1);
      const D = Math.max(2, S.wd.x);
      if (wsv < 0.02) {
        warp.style.visibility = 'hidden';
      } else {
        warp.style.visibility = 'visible';
        warp.style.width = `${D}px`;
        warp.style.height = `${D}px`;
        warp.style.opacity = `${wsv}`;
        warp.style.transform = `translate3d(${S.wx.x - D / 2}px, ${S.wy.x - D / 2}px, 0)`;
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('mouseup', onUp, true);
    };
  }, [isMouse, active, warpOk]);

  if (!isMouse || !active) return null;

  return createPortal(
    <>
    <div
      ref={ref}
      aria-hidden
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        zIndex: 9999,
        width: MIN_SIZE,
        height: MIN_SIZE,
        borderRadius: '50%',
        opacity: 0,
        willChange: 'transform, width, height',
        transition: 'background 0.25s, border-color 0.25s, box-shadow 0.25s',
        ...FREE_STYLE,
      }}
    >
      {/* the outline: a gradient ring cut out with a mask so the middle stays see-through */}
      <div
        ref={ringRef}
        style={{
          position: 'absolute',
          inset: 0,
          boxSizing: 'border-box',
          padding: 1.25,
          borderRadius: 'inherit',
          background: RING_GRADIENT,
          opacity: 0.85,
          transition: 'opacity 0.25s',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
        }}
      />
    </div>
    {/* the joined-bubble shape used while moving to a neighbouring item */}
    <svg
      ref={gooRef}
      aria-hidden
      style={{ position: 'fixed', left: 0, top: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 9999, opacity: 0, overflow: 'visible' }}
    >
      <defs>
        <filter id="bubble-goo" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b" />
          <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" result="S" />
          <feMorphology in="S" operator="erode" radius="1.3" result="E" />
          <feComposite in="S" in2="E" operator="out" result="O" />
          <feFlood floodColor="#d6d6dc" result="fo" />
          <feComposite in="fo" in2="O" operator="in" result="OL" />
          <feFlood floodColor="#8c8c8c" floodOpacity="0.07" result="ff" />
          <feComposite in="ff" in2="S" operator="in" result="FL" />
          <feMerge><feMergeNode in="FL" /><feMergeNode in="OL" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#bubble-goo)" fill="#000">
        <rect ref={gooARef} />
        <rect ref={gooBRef} />
      </g>
    </svg>
    {/* invisible patch: only its backdrop is bent, and a soft mask fades the bend out at the edge */}
    <div
      ref={warpRef}
      aria-hidden
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        zIndex: 9998,
        width: 0,
        height: 0,
        borderRadius: '50%',
        visibility: 'hidden',
        backdropFilter: warpOk ? 'url(#bubble-warp)' : undefined,
        WebkitBackdropFilter: warpOk ? 'url(#bubble-warp)' : undefined,
        maskImage: 'radial-gradient(circle closest-side, #000 55%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(circle closest-side, #000 55%, transparent 100%)',
        willChange: 'transform, width, height, opacity',
      }}
    />
    {warpUrl && warpOk && (
      <svg width="0" height="0" style={{ position: 'fixed', left: 0, top: 0 }} aria-hidden>
        <defs>
          <filter id="bubble-warp" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
            <feImage href={warpUrl} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={WARP_MAX * 2} xChannelSelector="R" yChannelSelector="G" result="bent" />
            <feGaussianBlur in="bent" stdDeviation="0.0075" />
          </filter>
        </defs>
      </svg>
    )}
    </>,
    document.body
  );
}
