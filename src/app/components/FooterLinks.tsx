import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { burst } from './BubbleCursor';
import { HEADLINE, INK } from './headline';
import { SHEEN } from './sheen';
import { pudding } from './PuddingCursor';
import { bubbleCursor } from './cursorSwitch';

// The footer: white, with the links in the hero's typeface and grays, set large. The cursor bubble breaks into a few clear drops here:
// they wander while nothing is happening, and lie along whichever link the pointer is on, bending its letters. One drop is always
// right under the pointer and joined to the rest, so moving up or down pours the whole shape from one link into the next.
// When the cursor's own bubble touches them, the two join into one shape, as around the words in the hero.
// The words are real links. A canvas on top draws just the blob and what is bent inside it.

// the gradient sits on every link itself, so each can fade in on its own (Safari loses the words if only their parent has it)
const GRAY = { color: INK[1][1], WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text', backgroundImage: `linear-gradient(90deg, ${INK[0][1]} calc(50% - 2.1em), ${INK[1][1]} 50%, ${INK[2][1]} calc(50% + 2.1em))` } as const;

const LINKS = [
  { title: 'Email', url: 'mailto:taylorjche@gmail.com' },
  { title: 'Resume', url: '/TaylorChe_Resume.pdf' },
  { title: 'LinkedIn', url: 'https://www.linkedin.com/in/taylor-che/' },
  { title: 'Instagram', url: 'https://www.instagram.com/tayylor.tots/' },
  { title: 'Behance', url: 'https://www.behance.net/taylorche' },
];
const BLOB = 1.06; // the drops, in letter heights: well larger than the words, so they read as one big soft shape
const OUTLINE = 1.25;

// each drop: size (in letter heights), place along the word (-1 to 1), stiffness, bounce
const DROPS = [
  { r: 0.74, x: -0.88, k: 52, c: 7.6 },
  { r: 0.50, x: -0.40, k: 84, c: 9.4 },
  { r: 0.94, x: 0.14, k: 38, c: 6.6 },
  { r: 0.54, x: 0.56, k: 70, c: 8.6 },
  { r: 0.70, x: 0.94, k: 46, c: 7.2 },
];

const FRAG = `
precision highp float;
uniform vec2 R; uniform float DP, T, H, ON; uniform vec3 D[8]; uniform sampler2D S;
uniform vec3 CU, B[7]; // the cursor's bubble: place and size (0 = not near), and its core and masses
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float drops(vec2 p){float d=length(p-D[0].xy)-D[0].z;for(int i=1;i<8;i++)d=smin(d,length(p-D[i].xy)-D[i].z,H*.95);
  // a slow swell along the skin, so no stretch of it is ever a plain arc
  return d+H*.045*(sin(p.x/H*1.9+T*.8)+sin(p.y/H*2.4-T*.65)+.7*sin((p.x-p.y)/H*1.3+T*.5));}
float cursor(vec2 p){ // the same shape the cursor draws for itself
  if(CU.z<1.)return 1e4;
  vec2 q=(p-CU.xy)/CU.z;if(dot(q,q)>6.)return (length(q)-1.15)*CU.z;
  float d=length(q-B[0].xy)-B[0].z;for(int i=1;i<7;i++)d=smin(d,length(q-B[i].xy)-B[i].z,.68);return d*CU.z;}
float field(vec2 p){float d=drops(p);return CU.z<1.?d:smin(d,cursor(p),CU.z*.62);}
vec4 word(vec2 p){vec2 u=p/R;return (u.x<0.||u.x>1.||u.y<0.||u.y>1.)?vec4(0.):texture2D(S,u);}
${SHEEN}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float d=field(p);
  if(d>1.||ON<.01){gl_FragColor=vec4(0.);return;}
  vec2 h=vec2(1.5*DP,0.),g=vec2(field(p+h.xy)-field(p-h.xy),field(p+h.yx)-field(p-h.yx))/(2.*h.x);
  // thick glass: hardly bends in the middle, folds the letters over near its edge
  float s=max(-d,0.),e=exp(-s/(H*.20)),in1=smoothstep(1.,-1.,d);
  vec2 o=-g*e*H*.30*ON+vec2(sin(p.y/H*2.1+T*.9),cos(p.x/H*1.7-T*.7))*H*.045*(1.-e)*ON;
  float mine=CU.z<1.?0.:clamp(.5+.5*(drops(p)-cursor(p))/(CU.z*.5),0.,1.);vec2 cq=(p-CU.xy)/max(CU.z,1.); // how much of this spot is the cursor's
  o=mix(o,-cq*(.20+.16*min(dot(cq,cq),1.3))*CU.z,mine);
  o*=in1;
  vec4 tx=word(p+o);float a=tx.a,r=word(p+o*1.10).a,b=word(p+o*.90).a;
  vec3 lav=vec3(.62,.56,.80),warm=vec3(.93,.80,.66);
  vec3 col=tx.rgb;float al=a,skin=in1*min(1.,ON*2.);
  float fr=max(r-a,0.)*.55,fb=max(b-a,0.)*.55;col+=lav*fr+warm*fb*(1.-fr);al=min(1.,al+fr+fb*(1.-fr)); // the faintest color where the light splits
  vec2 m=(D[0].xy+D[2].xy+D[4].xy)/3.;vec3 ink=mix(sheen(atan(p.y-m.y,p.x-m.x),T),sheen(atan(cq.y,cq.x),T),mine);
  float ln=smoothstep(-(${OUTLINE.toFixed(2)}+.8)*DP,-(${OUTLINE.toFixed(2)}-.3)*DP,d)*in1*ON;
  col+=vec3(1.-al); // the footer's own white, so the plain words underneath don't show through
  gl_FragColor=vec4(mix(col,ink,ln)*skin,skin);
}`;

export function FooterLinks({ isRevealed, onTop, onReach }: { isRevealed: boolean; onTop: () => void; onReach: () => void }) {
  const zone = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const on = useRef(false);
  const wake = useRef(() => {});
  // the drops wait until every line is in
  useEffect(() => { if (!isRevealed) { on.current = false; return; } const t = window.setTimeout(() => { on.current = true; wake.current(); }, 300 + LINKS.length * 160 + 500); return () => window.clearTimeout(t); }, [isRevealed]);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return; // touch screens: just the links
    const cv = canvas.current!, el = zone.current!, gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const make = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn('footer shader', gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram()!; gl.attachShader(p, make(gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const v = gl.getAttribLocation(p, 'v'); gl.enableVertexAttribArray(v); gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(p, n), U = { R: u('R'), DP: u('DP'), T: u('T'), H: u('H'), ON: u('ON'), D: u('D'), CU: u('CU'), B: u('B') };
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, q = Math.min(window.devicePixelRatio || 1, 2);
    let W = 1, HH = 1, zx = 0, zy = 0, zw = 1, zh = 1, joined = 0, fs = 60, raf = 0, last = 0, T = Math.random() * 40, grow = 0;
    let at: { x: number; y: number } | null = null, link: HTMLElement | null = null;
    const drop = () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0 }), drops = DROPS.map(drop), links = [drop(), drop()], tip = drop(); // links: two small drops that keep the tip, under the pointer, joined to the others
    let rows: ReturnType<typeof label>[] = []; let placed = false;
    const words = Array.from(el.querySelectorAll<HTMLElement>('a'));
    const label = (a: HTMLElement) => { const r = a.firstElementChild!.getBoundingClientRect(), c = cv.getBoundingClientRect(); return { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2, w: r.width, h: r.height, top: r.top - c.top, left: r.left - c.left }; };

    const paint = () => {
      const r = cv.getBoundingClientRect(); if (r.width < 4) return; W = r.width; HH = r.height; cv.width = Math.round(W * q); cv.height = Math.round(HH * q);
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d')!; x.scale(q, q);
      const cs = getComputedStyle(words[0]); fs = parseFloat(cs.fontSize); x.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; if ('letterSpacing' in x) (x as any).letterSpacing = cs.letterSpacing;
      const m = x.measureText('x'), asc = m.fontBoundingBoxAscent ?? fs * 0.95, desc = m.fontBoundingBoxDescent ?? fs * 0.25; const g = x.createLinearGradient(W / 2 - fs * 2.1, 0, W / 2 + fs * 2.1, 0); INK.forEach(([at, col]) => g.addColorStop(at as number, col as string)); x.fillStyle = g;
      const z = el.getBoundingClientRect(); zx = z.left - r.left; zy = z.top - r.top; zw = z.width; zh = z.height;
      rows = words.map(label); words.forEach((a, i) => { const b = rows[i]; x.fillText(a.firstElementChild!.textContent!, b.left, b.top + (b.h - asc - desc) / 2 + asc); });
      // the small lines above and below, so they bend too when the cursor and the drops are one
      cv.parentElement!.querySelectorAll<HTMLElement>('[data-small]').forEach((n) => {
        const s = getComputedStyle(n); x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; if ('letterSpacing' in x) (x as any).letterSpacing = s.letterSpacing; x.fillStyle = s.color;
        const f = x.measureText('x'), A = f.fontBoundingBoxAscent ?? 14, Z = f.fontBoundingBoxDescent ?? 4, rg = document.createRange();
        n.childNodes.forEach((c2) => { if (c2.nodeType !== 3 || !c2.textContent!.trim()) return; rg.selectNodeContents(c2); const b = rg.getBoundingClientRect(); x.fillText(c2.textContent!.trim(), b.left - r.left, b.top - r.top + (b.height - A - Z) / 2 + A); });
        n.querySelectorAll('path').forEach((pa) => { const sv = pa.ownerSVGElement!, b = sv.getBoundingClientRect(); x.save(); x.translate(b.left - r.left, b.top - r.top); x.scale(b.width / 24, b.width / 24); x.strokeStyle = '#8c8c8c'; x.lineWidth = 2; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(pa.getAttribute('d')!)); x.restore(); });
      });
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.viewport(0, 0, cv.width, cv.height);
    };

    const buf = new Float32Array(24), smooth = (a: number) => { const n = Math.min(1, Math.max(0, a)); return n * n * (3 - 2 * n); };
    const pull = (o: ReturnType<typeof drop>, x: number, y: number, k: number, c: number, dt: number) => { for (let n = 0; n < 2; n++) { const h = dt / 2; o.vx += ((x - o.x) * k - o.vx * c) * h; o.vy += ((y - o.y) * k - o.vy * c) * h; o.x += o.vx * h; o.y += o.vy * h; } };
    // the word at this height; between two links it is partly both, so the shape can lie across them
    const wordAt = (y: number) => {
      let i = 0; while (i < rows.length - 2 && y > rows[i + 1].y) i++; const a = rows[i], b = rows[i + 1], f = smooth(((y - a.y) / (b.y - a.y) - 0.22) / 0.56);
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, w: a.w + (b.w - a.w) * f };
    };
    const frame = (t: number) => {
      const dt = Math.min(0.033, Math.max(0, (t - last) / 1000)); last = t; T += calm ? 0 : dt;
      grow += ((on.current ? 1 : 0) - grow) * Math.min(1, dt * 3.5);
      const w = at && rows.length > 1 ? wordAt(at.y) : link ? rows[words.indexOf(link)] || null : null, idle = !w && !at;
      const cx = zx + zw / 2 + (zw + 260) * 0.25 * Math.cos(T * 0.26), cy = zy + zh / 2 + (zh + 260) * 0.25 * Math.sin(T * 0.37);
      const S = fs * BLOB;
      DROPS.forEach((d, i) => {
        const o = drops[i], a = (i / 5) * Math.PI * 2 + T * 0.3; let x: number, y: number, r = d.r * S, near = 1;
        if (w) { // spread along the word, never quite still; the drop nearest the pointer leans to it
          x = w.x + d.x * (w.w / 2) + Math.sin(T * 0.7 + i * 1.7) * S * 0.12; y = w.y + Math.sin(T * 0.85 + i * 2.3) * S * 0.24; r *= 0.92 + 0.14 * Math.sin(T * 0.6 + i * 2.9);
          if (at) { near = Math.exp(-(((at.x - x) / (S * 1.05)) ** 2)); y += (at.y - w.y) * 0.62 * near; r *= 0.94 + near * 0.16; } // the part by the pointer goes with it
        }
        else { x = cx + Math.cos(a) * S * (0.86 + 0.3 * Math.sin(T * 0.6 + i * 1.8)); y = cy + Math.sin(a) * S * (0.6 + 0.26 * Math.cos(T * 0.5 + i * 2.4)); r *= 0.95; }
        if (!placed || calm) { o.x = x; o.y = y; o.r = r; o.vx = o.vy = 0; }
        else { const lead = idle ? 1 : 0.6 + 0.9 * near; pull(o, x, y, (idle ? 14 : d.k) * lead, (idle ? 6 : d.c * 1.15) * Math.sqrt(lead), dt); o.r += (r - o.r) * Math.min(1, dt * 7); } // and the ends trail behind
      });
      // the tip, and what joins it to the nearest part of the shape
      const c = drops[2]; let mate = c, best = 1e9; if (at) drops.forEach((o) => { const g = Math.hypot(o.x - at!.x, o.y - at!.y) - o.r; if (g < best) { best = g; mate = o; } });
      if (at) { tip.x = at.x; tip.y = at.y; } else if (!placed || calm) { tip.x = c.x; tip.y = c.y; } else pull(tip, c.x, c.y, 60, 12, dt);
      tip.r += ((at ? 0.34 : 0.12) * S - tip.r) * Math.min(1, dt * 9);
      links.forEach((o, i) => { const f = (i + 1) / 3, x = tip.x + (mate.x - tip.x) * f, y = tip.y + (mate.y - tip.y) * f; if (!placed || calm) { o.x = x; o.y = y; o.vx = o.vy = 0; } else pull(o, x, y, 210, 24, dt); o.r += ((at ? 0.33 + 0.08 * i : 0.12) * S - o.r) * Math.min(1, dt * 9); });
      const all = [...drops, tip, ...links]; all.forEach((o, i) => { buf[i * 3] = o.x * q; buf[i * 3 + 1] = o.y * q; buf[i * 3 + 2] = o.r * grow * q; });
      placed = true;
      // the cursor's bubble: from just before they touch, this canvas draws both as one shape (and one frame longer, so it is never missing)
      const cb = pudding.body, cr = cv.getBoundingClientRect(), bx = cb.x - cr.left, by = cb.y - cr.top, full = cb.full, rim = full * 1.3;
      let gap = 1e9; if (full && grow > 0.5 && bx > rim && by > rim && bx < W - rim && by < HH - rim) all.forEach((o) => { gap = Math.min(gap, Math.hypot(o.x - bx, o.y - by) - o.r); });
      pudding.merged = gap < full * 1.8 + S * 0.2; joined = pudding.merged ? 2 : joined - 1; const both = joined > 0 && full > 0;
      gl.uniform3f(U.CU, bx * q, by * q, both ? full * q : 0); gl.uniform3fv(U.B, cb.B);
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.DP, q); gl.uniform1f(U.T, T); gl.uniform1f(U.H, fs * BLOB * q); gl.uniform1f(U.ON, Math.min(1, grow * 1.2)); gl.uniform3fv(U.D, buf);
      gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); // only the part with the blob in it is drawn
      let l = 1e5, r0 = -1e5, tp = 1e5, bt = -1e5; all.forEach((o) => { l = Math.min(l, o.x - o.r); r0 = Math.max(r0, o.x + o.r); tp = Math.min(tp, o.y - o.r); bt = Math.max(bt, o.y + o.r); }); if (both) { l = Math.min(l, bx - rim); r0 = Math.max(r0, bx + rim); tp = Math.min(tp, by - rim); bt = Math.max(bt, by + rim); } const e = S * 0.35;
      gl.scissor(Math.floor((l - e) * q), Math.floor((HH - bt - e) * q), Math.max(0, Math.ceil((r0 - l + e * 2) * q)), Math.max(0, Math.ceil((bt - tp + e * 2) * q)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = on.current || grow > 0.02 ? requestAnimationFrame(frame) : 0; if (!raf) pudding.merged = false;
    };
    wake.current = () => { if (!raf) { paint(); last = performance.now(); raf = requestAnimationFrame(frame); } };

    const spot = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); at = { x: e.clientX - r.left, y: e.clientY - r.top }; link = (e.target as Element).closest('a'); };
    const enter = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; spot(e); drops.forEach((o) => { o.vx *= 0.3; o.vy *= 0.3; if (at && !calm && !bubbleCursor.on) { o.x += (at.x - o.x) * 0.85; o.y += (at.y - o.y) * 0.85; } }); }; // with no cursor bubble to melt into them, they arrive with the pointer
    const leave = () => { at = null; link = null; };
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') spot(e); };
    const focus = (e: FocusEvent) => { if ((e.target as Element).matches(':focus-visible')) { at = null; link = e.target as HTMLElement; } };
    el.addEventListener('pointerenter', enter); el.addEventListener('pointermove', spot); el.addEventListener('pointerleave', leave); el.addEventListener('pointerdown', down); el.addEventListener('focusin', focus); el.addEventListener('focusout', leave);
    const ro = new ResizeObserver(paint); ro.observe(el); ro.observe(cv);
    let gone = false; const settle = () => { if (!gone) { paint(); if (on.current) wake.current(); } };
    document.fonts.load("400 40px 'Instrument Sans'").then(() => document.fonts.ready).then(settle);
    const lost = (e: Event) => { e.preventDefault(); }; cv.addEventListener('webglcontextlost', lost);
    return () => { gone = true; pudding.merged = false; cancelAnimationFrame(raf); raf = 0; wake.current = () => {}; ro.disconnect(); cv.removeEventListener('webglcontextlost', lost); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', spot); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerdown', down); el.removeEventListener('focusin', focus); el.removeEventListener('focusout', leave); };
  }, []);

  const pop = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.firstElementChild!.getBoundingClientRect(), w = r.width + 40, h = r.height + 14;
    burst(r.left + r.width / 2, r.top + r.height / 2, w, h, h / 2, r.left + r.width / 2, r.top + r.height / 2);
  };

  const small = "font-['Work_Sans'] text-text-muted text-small sm:text-body leading-normal";
  const rise = (delay: number) => ({ initial: false as const, animate: { opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 14 }, transition: { duration: isRevealed ? 0.7 : 0.3, delay: isRevealed ? delay : 0, ease: 'easeOut' as const } });
  return (
    <footer className="absolute inset-0 z-raised overflow-hidden pointer-events-none" style={{ containerType: 'size' }} onFocus={() => { if (!isRevealed) onReach(); }}>{/* always there for the keyboard and screen readers: reaching a link brings the footer up */}
      <style>{HEADLINE}</style>
      <div className="absolute inset-x-0 top-0 bottom-space-8 flex flex-col items-center justify-center">
        <motion.p {...rise(0.1)} data-small="" className="m-0 font-['Work_Sans'] text-text-muted text-body sm:text-lead leading-normal mb-space-3 sm:mb-space-4">Come say hi! :)</motion.p>
        <motion.nav
          ref={zone} aria-label="Links" data-glass=""
          className="headline relative w-[min(92cqw,6.4em)] flex flex-col items-center"
          style={{ pointerEvents: isRevealed ? 'auto' : 'none', fontSize: 'min(16.5cqw, 11.8cqh, 116px)', lineHeight: 1.14, letterSpacing: '-.035em' }}
        >
          {LINKS.map((l, i) => (
            <motion.a {...rise(0.3 + i * 0.16)} style={GRAY} key={l.title} href={l.url} {...(l.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} onClick={pop} className="block w-full text-center rounded-md active:brightness-75 outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-text-muted [-webkit-tap-highlight-color:transparent]">
              <span>{l.title}</span>{!l.url.startsWith('mailto:') && <span className="sr-only" style={{ WebkitTextFillColor: 'initial' }}> (opens in a new tab)</span>}
            </motion.a>
          ))}
        </motion.nav>
      </div>
      <motion.div {...rise(0.3 + LINKS.length * 0.16)} className="absolute inset-x-0 bottom-space-5 sm:bottom-space-6 flex justify-center">
        <button type="button" data-small="" onClick={onTop} className={`${small} touch pressable hover:text-text-strong h-control-md inline-flex items-center gap-space-2 px-space-4 rounded-full bg-transparent border-0 cursor-pointer ${isRevealed ? 'pointer-events-auto' : ''} focus-visible:outline-2 focus-visible:outline-text-muted`}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="var(--color-text-soft)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Back to top
        </button>
      </motion.div>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none max-w-none" />
    </footer>
  );
}
