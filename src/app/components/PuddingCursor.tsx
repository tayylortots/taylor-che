import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { burst, canWarp, getWarpMap, WARP_MAX } from './BubbleCursor';
import { INK } from './headline';
import { AT, STEP, intro } from './intro';
import { SHEEN } from './sheen';
import { bubbleCursor } from './cursorSwitch';
import photo from 'figma:asset/6cdd6409ae10b18f67dab84eac20a197e8d5b501.png';
import settings from '../../assets/settings_family.webp';
import mahjong from '../../assets/mj_game.webp';
import sewing from '../../assets/craft_sewing.webp';
import frogs from '../../assets/craft_frogs.webp';
import necklace from '../../assets/craft_necklace.webp';

// The cursor for the whole site: one soft, liquid, completely clear bubble with a thin outline whose colors drift around it.
// The shape is a small physics simulation: a core held at the pointer and six soft masses around it, joined by springs,
// with inertia, drag and an inner pressure that keeps the volume the same. Everything you see it do comes from that.
// One size everywhere. Over something clickable it opens up and wraps around it. In the hero it bends the headline behind it and can fill with a picture.
// The hero hands over its elements through `pudding` below.

export const pudding = {
  // for the footer, whose drops merge with the cursor: where the bubble is, how large (0 = not there), its core and masses. merged: the footer is drawing it
  body: { x: 0, y: 0, full: 0, B: new Float32Array(21) }, merged: false,
  hero: null as HTMLElement | null, head: null as HTMLElement | null,
  repaint: () => {}, fizz: () => {}, look: (_key: string | null, _at?: HTMLElement) => {},
};

// Words that fill the pudding with a picture when you point at them (or tab to them, or tap).
// zoom 1 = the picture's short side fills the pudding; y: which part shows (0 top, 1 bottom)
type Peek = { img: string; zoom: number; y: number; bg: string; note: string; about?: string; href?: string; more?: { img: string; note: string }[] }; // more: further pictures it drifts through while open
export const PEEKS: Record<string, Peek> = {
  Taylor: { img: photo, zoom: 1, y: 0.14, bg: '#eef0ea', note: 'bubbles :D', about: 'Photo: Taylor laughing, with soap bubbles floating all around her' },
  'messy systems': { img: settings, zoom: 0.45, y: 0.5, bg: '#f1f4f3', note: 'Xbox Settings', href: '/work/settings-redesign' },
  'good puzzle': { img: mahjong, zoom: 0.74, y: 0.5, bg: '#f5efe2', note: 'Mahjong coach', href: '/work/mahjong-coach' },
  'slow crafts': { img: frogs, zoom: 1, y: 0.5, bg: '#cfcdc6', note: 'felt frogs', about: 'Photos of things Taylor made: three felt frogs holding chainmail charms, a chainmail necklace with a bow, and a white linen top being sewn on a sewing machine', more: [{ img: necklace, note: 'chainmail' }, { img: sewing, note: 'sewing' }] },
};

// The body: a core, then six masses in a ring [distance from the core, size]. Uneven on purpose, so it is never a circle.
const CORE = 0.56;
const RING = [[0.47, 0.42], [0.40, 0.46], [0.51, 0.39], [0.42, 0.45], [0.49, 0.41], [0.38, 0.45]];
const N = RING.length;
const SPRING = 78;    // how strongly each mass is drawn back to its place (higher = firmer)
const NEIGHBOR = 50;  // springs between masses next to each other
const PRESSURE = 30;  // pushes out when squeezed, in when stretched
const TENSION = 112;  // smooths the outline: a mass that sticks out is pulled back in line with its neighbors
const DRAG = 2.7;     // how fast the jiggle dies down (lower = wobblier)

const PUDDING = `
precision highp float;
uniform vec2 R, C;               // canvas size, middle of the bubble inside it
uniform vec2 O, HR;              // where the canvas sits over the hero, and the hero's size
uniform vec4 NAV;                // the menu: the page shows through there
uniform float UN, WN, KM;         // one unit in px, are the word bubbles here?, how far bubbles reach for each other
uniform vec4 WJ; // how much each is still jiggling
uniform vec4 WB[4]; uniform vec4 WG; // the bubbles resting around words: middle and half size; how grown each is
uniform float LINE, DP;          // thickness of the outline, screen density
uniform float SEE, RAD, T, PIC;  // outside the hero?, size, time, how much of the picture shows
uniform vec3 B[7];               // core and masses: position, radius
uniform vec2 PTR;                // the pointer
uniform vec2 MID;                // middle of the whole blob
uniform vec3 BOX;                // half width, half height, corner of what it wraps
uniform float CAP, JOLT;         // how far it has opened around something, how much it is still jiggling
uniform sampler2D S0, S2;        // the words of the hero, the picture inside
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float field(vec2 q){
  if(CAP<.001&&dot(q,q)>4.4)return length(q)-1.15; // far from the bubble: no need to work out its shape
  float d=length(q-B[0].xy)-B[0].z;
  for(int i=1;i<7;i++)d=smin(d,length(q-B[i].xy)-B[i].z,.68);
  if(CAP>.001){
    vec2 a=abs(q)-BOX.xy+BOX.z;float b=length(max(a,0.))+min(max(a.x,a.y),0.)-BOX.z;
    b+=JOLT*(sin(q.x*2.3+T*7.)+sin(q.y*2.9-T*6.)+sin((q.x+q.y)*1.4+T*5.))*.33;
    d=mix(d,b,CAP);
  }
  return d;
}
// a bubble resting around a word: a loose pill whose edge keeps drifting
float around(vec2 v,vec4 w,float g,float n,float j){
  vec2 p=(v-w.xy)/UN,b=w.zw/UN,a=abs(p)-b+b.y;
  float d=length(max(a,0.))+min(max(a.x,a.y),0.)-b.y;
  d+=.020*(sin(p.x*2.7+T*.55+n*2.1)+sin(p.x*1.4-p.y*3.6-T*.42+n*1.3)+.6*sin(p.x*4.3-T*.7+n))+j*(sin(p.x*3.1-T*9.+n)+.8*sin(p.x*1.7+p.y*3.+T*7.5));
  return d+(1.-g)*(b.y+.12);
}
// the outline, in the colors of the site's first bubble cursor
${SHEEN}
vec4 ring(vec2 w,float n,float a){return vec4(sheen(atan(w.y,w.x),T+n*4.),a);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=(px-C)/max(RAD,2.),v=O+px;
  float aa=1.2/UN,here=step(2.,RAD),dc=here>.5?field(q)*RAD/UN:9.,dw=9.,wn=0.;vec4 wb=vec4(0.,0.,1.,1.);
  if(WN>.5){
    float d0=around(v,WB[0],WG.x,0.,WJ.x),d1=around(v,WB[1],WG.y,1.,WJ.y),d2=around(v,WB[2],WG.z,2.,WJ.z),d3=around(v,WB[3],WG.w,3.,WJ.w);
    dw=d0;wb=WB[0];if(d1<dw){dw=d1;wb=WB[1];wn=1.;}if(d2<dw){dw=d2;wb=WB[2];wn=2.;}if(d3<dw){dw=d3;wb=WB[3];wn=3.;}
  }
  float d=WN>.5?smin(dc,dw,KM):dc;
  float sh=0.;if(here>.5){float s2=field(q-vec2(0.,.12));sh=(.012*(1.-smoothstep(-.2,.45,s2))+.012*(1.-smoothstep(-.2,.95,s2)))*(1.-.5*CAP)*.4;if(WN>.5)sh*=smoothstep(0.,.5,dw);}
  float al=1.-smoothstep(-aa,aa*.2,d);
  if(WN<.5&&SEE>.99&&d<-(LINE+2.*DP)/UN){gl_FragColor=vec4(0.);return;} // the clear inside, over the page
  if(al<=0.){gl_FragColor=vec4(0.,0.,0.,sh);return;}
  // clear inside: no fill, no tint. In the hero it redraws the words bent, on the card's own white; everywhere else the page shows through.
  float menu=(v.x>NAV.x&&v.y>NAV.y&&v.x<NAV.z&&v.y<NAV.w)?1.:0.,off=(v.x<0.||v.y<0.||v.x>HR.x||v.y>HR.y)?1.:0.,see=max(max(SEE,menu),off);
  float mine=WN>.5?1.-smoothstep(-aa,aa,dc):1.; // the cursor's part of a merged shape
  float soft=WN>.5?mix(1.,smoothstep(0.,-.34,dc),1.-smoothstep(0.,.45,dw)):1.; // where it has merged, the bend fades out toward the cursor's own edge so there is no seam
  vec2 lv=q-MID,lp=q-PTR,o=mix(-lv*(.20+.16*min(dot(lv,lv),1.3)),-lp*.34*exp(-dot(lp,lp)*2.6),CAP)*RAD*soft;
  vec4 t=vec4(0.);
  if(see<1.&&mine>0.)for(int i=0;i<5;i++){float a=float(i)*2.4;vec2 u=(v+o+vec2(cos(a),sin(a))*float(i)*.0012*RAD*(1.-CAP)*soft)/HR;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)t+=texture2D(S0,u)*.2;}
  vec3 col=vec3(1.-t.a)+t.rgb;float body=(1.-see)*mine;
  if(PIC>.002){vec2 g=.5+lv/2.12;float k=PIC*mine;col=mix(col,texture2D(S2,g).rgb,k);body=mix(body,1.,k);}
  vec4 ink=ring(mix(lv,q/max(BOX.xy,.01),CAP),0.,mix(.9,1.,CAP));
  if(WN>.5)ink=mix(ink,ring((v-wb.xy)/wb.zw,wn*2.1,1.),clamp(.5+.5*(dc-dw)/.3,0.,1.));
  float line=smoothstep(-(LINE+.9*DP)/UN,-(LINE-.5*DP)/UN,d)*ink.a;
  col=mix(col*body,ink.rgb,line);body=line+body*(1.-line);
  gl_FragColor=vec4(col*al,body*al+sh*(1.-al));
}`;


const LET_GO_MS = 60; // once the pointer is off something: just long enough to cross the gap between two cards, then it shrinks back to the cursor
const OPEN_MS = 240; // how long the pointer rests in the middle of a word, merged with its bubble, before the picture opens

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const snug = (h: number) => Math.max(0, (h - 36) * 0.08); // room between a word and its bubble: none on small type, a little on large
const TILE = 360; // the canvas is this big and travels with the cursor; it grows when it wraps something larger
const OUTLINE = 1.25; // px, as on the first one
const PAD = 10;   // how far it reaches past what it wraps
const CLICKABLE = 'a[href], button, summary, [role="button"], [role="link"], label[for], [class*="cursor-pointer"], [class*="cursor-zoom"]';

export function PuddingCursor({ active = true }: { active?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const [warp] = useState(() => (canWarp() ? getWarpMap() : '')); // bends the real page; browsers without support just see through the bubble
  const live = useRef(active);
  live.current = active; // off inside a case study

  useEffect(() => {
    const cv = canvas.current!, calm = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // Two canvases, same drawing: one travels over the page with the cursor, the other lies inside the hero, where bubbles rest around words and the cursor merges with them.
    const boot = (c: HTMLCanvasElement) => {
      const gl = c.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true }), U: Record<string, WebGLUniformLocation | null> = {}; if (!gl) return null;
      const p = gl.createProgram()!;
      for (const [t, src] of [[gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'], [gl.FRAGMENT_SHADER, PUDDING]] as const) {
        const x = gl.createShader(t)!; gl.shaderSource(x, src); gl.compileShader(x); gl.attachShader(p, x);
        if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error('shader', gl.getShaderInfoLog(x));
      }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const v = gl.getAttribLocation(p, 'v'); gl.enableVertexAttribArray(v); gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
      for (const k of ['R', 'C', 'O', 'HR', 'NAV', 'SEE', 'RAD', 'T', 'PIC', 'B', 'MID', 'BOX', 'CAP', 'JOLT', 'LINE', 'DP', 'PTR', 'S0', 'S2', 'UN', 'WN', 'KM', 'WB', 'WG', 'WJ']) U[k] = gl.getUniformLocation(p, k);
      for (const k of [0, 2]) {
        gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        for (const f of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.uniform1i(U['S' + k], k);
      }
      return { gl, U };
    };
    const hv = document.createElement('canvas'); hv.setAttribute('aria-hidden', 'true'); hv.dataset.words = ''; hv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;pointer-events:none';
    const page = boot(cv), inside = boot(hv); let ok = !!page && !!inside;
    const hovers = !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const plain = () => { ok = false; cv.style.display = hv.style.display = 'none'; document.documentElement.classList.remove('has-pudding'); };
    if (!ok) plain();
    const lost = (e: Event) => { e.preventDefault(); plain(); };
    cv.addEventListener('webglcontextlost', lost); hv.addEventListener('webglcontextlost', lost);
    if (ok && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) document.documentElement.classList.add('has-pudding'); // hides the arrow inside the hero

    let W = 1, H = 1, HX = 0, HY = 0, q = Math.min(window.devicePixelRatio || 1, 2), raf = 0, last = 0, slow = 0;
    let poke = 0; // a click squeezes it
    let looking: string | null = null, aim: HTMLElement | null = null, pic = 0, lift = 0, see = 0, touch = false, opened = false, deep = 0; // opened: the picture is showing; deep: since when the pointer has been in the middle of a word
    type Spot = { x: number; y: number; w: number; h: number }; const sheet = { w: 0, h: 0 }, spot: { head: Spot | null; fizz: Spot | null } = { head: null, fizz: null }; let at2: { x: number; y: number; w: number } | null = null, stale = false, movedAt = 0, drawnAt = 0, menuAt = -1e4, nr: DOMRect | undefined;
    const rests = Object.keys(PEEKS).map((key) => ({ key, g: 0, v: 0, j: 0, x: 0, y: 0, w: 1, h: 1 })), order = ['Taylor', 'good puzzle', 'messy systems', 'slow crafts'], WB = new Float32Array(16);
    let mx = 0, my = 0, over = false, used = false, size = 0, inHero = false, inGlass = false, lookedAt = 0; // inGlass: over the footer's links, where drops take over from the bubble
    let scrolled = false, grip: HTMLElement | null = null, slack = 0, room = 0, heldAt = 0; // popped by scrolling; what it holds, how much of that was past the edge when it took hold, how far the bubble reaches past it, and where it was a frame ago
    let popped: Element | null = null, pending = false, swell = 0, mid = [0, 0, 1];
    let target: HTMLElement | null = null, since = 0, held: HTMLElement | null = null, rider: HTMLElement | null = null, rode: DOMRect | null = null, cap = 0, hold = 0, holdV = 0, jolt = 0, cw = TILE, ch = TILE; const box = { w: 0, h: 0, r: 0, x: 0, y: 0 };
    const tip = { x: 0, y: 0, vx: 0, vy: 0 }; let sizeV = 0, hush = intro.on ? 1 : 0, joinedAt = -1e4; // hush: during the opening it only bends what is really there
    let clear = false, bend = 1; // clear: over the case studies, where it wraps but bends nothing, so the pictures stay as they are
    let wasFree = bubbleCursor.on, placed = false, T = Math.random() * 60, stir = 0, turn = 0;
    // the masses, measured from the core in units of the pudding's radius; speeds are real speeds, not relative ones
    const home6 = RING.map(([d], j) => ({ a: (j / N) * Math.PI * 2 + (j % 2 ? 0.14 : -0.1), d }));
    const mass = home6.map(({ a, d }) => ({ x: Math.cos(a) * d, y: Math.sin(a) * d, vx: 0, vy: 0 }));
    const area = (m: { x: number; y: number }[]) => m.reduce((s, p, j) => { const n = m[(j + 1) % N]; return s + p.x * n.y - n.x * p.y; }, 0) / 2;
    const full0 = area(mass);
    cv.width = cv.height = TILE * q;

    // draw text into a sheet exactly where the browser laid it out
    const ready = (x: CanvasRenderingContext2D, el2: HTMLElement) => {
      const cs = getComputedStyle(el2), fs = parseFloat(cs.fontSize);
      x.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; x.textBaseline = 'alphabetic';
      if ('letterSpacing' in x) (x as any).letterSpacing = cs.letterSpacing;
      const m = x.measureText('x'); return { fs, asc: m.fontBoundingBoxAscent ?? fs * 0.95, desc: m.fontBoundingBoxDescent ?? fs * 0.25 };
    };
    const send = (k: number, c: HTMLCanvasElement) => { if (ok) for (const { gl } of [page!, inside!]) { gl.activeTexture(gl.TEXTURE0 + k); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } };
    // the row of emoticons changes all the time, so it can be redrawn on its own: only that patch of the sheet is sent again
    const bubbles = (x: CanvasRenderingContext2D, ox: number, oy: number) => {
      pudding.head?.querySelectorAll<HTMLElement>('.fizz > span').forEach((n) => {
        const g = n.firstElementChild as HTMLElement, r = n.getBoundingClientRect(), f = ready(x, n), k = parseFloat(g.style.transform.slice(6)) || 1;
        x.save(); x.globalAlpha = parseFloat(g.style.opacity || '1'); x.fillStyle = getComputedStyle(n).color; x.textAlign = 'center'; x.translate(r.left - ox + r.width / 2, r.top - oy + r.height / 2); x.scale(k, k); x.fillText(g.textContent || '', 0, (f.asc - f.desc) / 2); x.restore();
      });
    };
    const patch = () => {
      const row = pudding.head?.querySelector('.fizz')?.getBoundingClientRect(), el = pudding.hero?.getBoundingClientRect(); if (!row || !el || !ok) return;
      const e = row.height * 0.3, X = Math.max(0, Math.floor((row.left - el.left - e * 0.4) * q)), Y = Math.max(0, Math.floor((row.top - el.top - e) * q)), w = Math.min(sheet.w - X, Math.ceil((row.width + e) * q)), h = Math.min(sheet.h - Y, Math.ceil((row.height + e * 2) * q)); if (w < 2 || h < 2) return;
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!; x.translate(-X, -Y); x.scale(q, q); bubbles(x, el.left, el.top);
      for (const { gl } of [page!, inside!]) { gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, X, Y, gl.RGBA, gl.UNSIGNED_BYTE, c); }
    };
    // where things are inside the hero, measured once per layout instead of on every frame
    const measure = () => {
      const o = pudding.hero?.getBoundingClientRect(), head = pudding.head; if (!o || !head) return; const rel = (n: Element) => { const b = n.getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height }; };
      spot.head = rel(head); const f = head.querySelector('.fizz'); spot.fizz = f ? rel(f) : null;
      rests.forEach((r2) => { const n = head.querySelector(`[data-word="${r2.key}"]`); if (!n) return; const b = rel(n); r2.w = b.w / 2; r2.h = b.h / 2 + snug(b.h); r2.x = b.x + b.w / 2; r2.y = b.y + b.h / 2; });
    };
    const paint = () => {
      const el = pudding.hero, head = pudding.head; if (!el || !head) return;
      const o = el.getBoundingClientRect(); if (!o.width) return;
      const c = document.createElement('canvas'); c.width = sheet.w = Math.round(o.width * q); c.height = sheet.h = Math.round(o.height * q);
      const x = c.getContext('2d')!; x.scale(q, q);
      const write = (root: HTMLElement, fill: string | CanvasGradient) => {
        let f = ready(x, root), from: Element = root; const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), rg = document.createRange(); x.fillStyle = fill;
        for (let n = walk.nextNode(); n; n = walk.nextNode()) { const pe = n.parentElement!; if (pe.closest('.fizz')) continue; if (pe !== from) { from = pe; f = ready(x, pe); x.fillStyle = fill || getComputedStyle(pe).color; } for (const g of (n.textContent || '').matchAll(/\S+/g)) {
          rg.setStart(n, g.index!); rg.setEnd(n, g.index! + g[0].length);
          const r = rg.getBoundingClientRect(); x.fillText(g[0], r.left - o.left, r.top - o.top + (r.height - f.asc - f.desc) / 2 + f.asc);
        } }
      };
      const hr = head.getBoundingClientRect(), gr = x.createLinearGradient(hr.left - o.left, 0, hr.right - o.left, 0); INK.forEach(([at, col]) => gr.addColorStop(at as number, col as string));
      write(head, gr); bubbles(x, o.left, o.top); measure();
      // small things too, such as "scroll down" and its arrow
      el.querySelectorAll<HTMLElement>('[data-ink]').forEach((n) => {
        if (n.textContent?.trim()) write(n, '');
        n.querySelectorAll('path').forEach((pa) => {
          const sv = pa.ownerSVGElement!, r = sv.getBoundingClientRect(), k = r.width / (sv.viewBox.baseVal.width || r.width);
          x.save(); x.translate(r.left - o.left, r.top - o.top); x.scale(k, k); x.strokeStyle = pa.getAttribute('stroke') || '#afafaf'; x.lineWidth = parseFloat(pa.getAttribute('stroke-width') || '1.5'); x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(pa.getAttribute('d')!)); x.restore();
        });
      });
      send(0, c);
    };
    // pictures, each cropped to a square once
    const art: Record<string, HTMLCanvasElement> = {};
    Object.entries(PEEKS).flatMap(([key, k]) => [[key, k] as const, ...(k.more || []).map((m, i) => [`${key} ${i + 1}`, { ...k, img: m.img }] as const)]).forEach(([key, k]) => {
      const im = new Image(); im.onload = () => {
        const c = document.createElement('canvas'), N = 640; c.width = c.height = N; const x = c.getContext('2d')!; x.fillStyle = k.bg; x.fillRect(0, 0, N, N);
        const f = (N / Math.min(im.width, im.height)) * k.zoom, w2 = im.width * f, h2 = im.height * f; x.drawImage(im, (N - w2) / 2, (N - h2) * k.y, w2, h2); art[key] = c; if (looking === key) send(2, c);
      }; im.src = k.img;
    });
    // several pictures on one word: hold each for a moment, then fade to the next
    const HOLD = 1500, FADE = 420, mix = document.createElement('canvas'); mix.width = mix.height = 640; let openAt = 0, shown = -1, label = '';
    const drift = (t: number) => {
      const k = PEEKS[looking!], all = [looking!, ...(k.more || []).map((_, i) => `${looking} ${i + 1}`)]; label = k.note; if (all.length < 2 || calm) return;
      if (!openAt) { openAt = t; shown = 0; } const at = (t - openAt) / (HOLD + FADE), i = Math.floor(at) % all.length, j = (i + 1) % all.length, f = clamp(((at % 1) * (HOLD + FADE) - HOLD) / FADE, 0, 1);
      const names = [k.note, ...k.more!.map((m) => m.note)]; label = names[f > 0.5 ? j : i]; const step = i + f; if (step === shown || !art[all[i]] || !art[all[j]]) return; shown = step;
      const x = mix.getContext('2d')!; x.globalAlpha = 1; x.drawImage(art[all[i]], 0, 0); if (f) { x.globalAlpha = f * f * (3 - 2 * f); x.drawImage(art[all[j]], 0, 0); } send(2, mix);
    };
    pudding.repaint = paint; pudding.fizz = () => { stale = true; };
    pudding.look = (key, word) => { if (key !== looking) { looking = key; opened = false; deep = 0; openAt = 0; } aim = key && word ? word : null; if (key && art[key]) send(2, art[key]); };

    const under = () => { const n = document.elementFromPoint(mx, my); inHero = !!n && !!pudding.hero?.contains(n); inGlass = !!n?.closest('[data-glass]');
      const cl = document.querySelector('[data-clear]')?.getBoundingClientRect(), near = 75; clear = !!cl && mx > cl.left - near && mx < cl.right + near && my > cl.top - near && my < cl.bottom + near; // wherever the bubble could touch a case study
      const hit = n?.closest<HTMLElement>(CLICKABLE) || null, ok2 = hit && !inGlass && fits(hit) ? hit : null;
      if (popped && (!popped.isConnected || !n || !popped.contains(n) || (scrolled && seen(popped as HTMLElement, room).cut <= slack + 1))) { popped = null; scrolled = false; tip.x = mx; tip.y = my; } // off what was clicked: a new bubble
      if (ok2 !== target) { target = ok2; since = performance.now(); }
    };
    // what can be seen of something: the bubble wraps that part, so cards cut off by the edge of the window work too
    const seen = (n: HTMLElement, room = 0) => { // room: how far the bubble itself reaches past it, above and below
      const r = n.getBoundingClientRect(); let l = Math.max(r.left, 0), t = Math.max(r.top, 0), R = Math.min(r.right, window.innerWidth), b = Math.min(r.bottom, window.innerHeight), ceiling = 0, floor = window.innerHeight; // ceiling, floor: the nearest edges above and below
      for (let p = n.parentElement; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p); if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
        const c = p.getBoundingClientRect(); l = Math.max(l, c.left); t = Math.max(t, c.top); R = Math.min(R, c.right); b = Math.min(b, c.bottom); ceiling = Math.max(ceiling, c.top); floor = Math.min(floor, c.bottom);
      }
      const cut = Math.max(l - r.left, r.right - R, ceiling - r.top + room, r.bottom - floor + room, 0); // how much of it is hidden
      // where it is cut off, the bubble stops just inside the edge instead of spilling over it
      if (l > r.left + 1) l += PAD + 4; if (t > r.top + 1) t += PAD + 4; if (R < r.right - 1) R -= PAD + 4; if (b < r.bottom - 1) b -= PAD + 4;
      return { left: l, top: t, width: R - l, height: b - t, cut };
    };
    const fits = (n: HTMLElement) => {
      const r = seen(n), own = n.getBoundingClientRect(); if (r.width < 8 || r.height < Math.min(own.height - 1, 56) || r.width < Math.min(own.width - 1, 56) || r.width * r.height > window.innerWidth * window.innerHeight * 0.75) return false; // not a thin sliver, not the whole page
      let see2 = 1; for (let p: HTMLElement | null = n; p && see2 > 0.5; p = p.parentElement) see2 *= parseFloat(getComputedStyle(p).opacity); return see2 > 0.5; // and not before it has faded in
    };
    const place = (e: PointerEvent) => { movedAt = performance.now(); mx = e.clientX; my = e.clientY; touch = e.pointerType !== 'mouse'; if (!touch) { used = true; if (bubbleCursor.on) aim = null; } };
    // touch screens: nothing follows the finger, so it never looks draggable; a tap on a word opens its picture and that is all
    const onMove = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; if (!used) { if (size < 0.1) { tip.x = e.clientX; tip.y = e.clientY; } else joinedAt = performance.now(); } place(e); over = true; };
    const onDown = (e: PointerEvent) => { place(e); under(); if (touch) over = false; else { poke = 1; over = true; } };
    const onUp = (e: PointerEvent) => { if (e.pointerType !== 'mouse') over = false; };
    const pop = (what: Element) => {
      if (looking && !(held && cap > 0.4)) burst(mid[0], mid[1], mid[2] * 2, mid[2] * 2, mid[2], mid[0], mid[1]); else burst(box.x, box.y, box.w * 2, box.h * 2, box.r, mx, my);
      popped = what; size = 0; hold = holdV = cap = 0; held = grip = null; pic = 0; lift = 0;
    };
    // Clicking something it holds: it puffs up, pops, and then the click goes through. It stays gone until the pointer moves off.
    const onClick = (e: MouseEvent) => {
      const what = looking ? !bubbleCursor.on && pic < 0.4 ? null : (e.target as Element).closest('[data-own-bubble]') : held && cap > 0.4 ? held : null;
      if (!e.isTrusted || e.detail === 0 || calm || touch || !live.current || (!pending && (!what || popped))) return;
      e.preventDefault(); e.stopImmediatePropagation(); if (pending) return;
      pending = true; swell = performance.now() + 60; const goal = e.target as Element;
      const init: MouseEventInit = { bubbles: true, cancelable: true, composed: true, view: window, button: 0, detail: 1, clientX: e.clientX, clientY: e.clientY, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey };
      window.setTimeout(() => {
        pop(what!);
      }, 60);
      window.setTimeout(() => { pending = false; if (goal.isConnected) goal.dispatchEvent(new MouseEvent('click', init)); }, 150); // the page opens while the pop is still playing
    };
    window.addEventListener('click', onClick, true);
    const onLeave = () => { over = false; };
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerdown', onDown, true); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);

    const B = new Float32Array((N + 1) * 3);
    const frame = (t: number) => {
      const ms = t - last, dt = clamp(ms / 1000, 0, 0.05); last = t;
      slow = ms > 26 && ms < 400 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40 && q > 1) { q = Math.max(1, q * 0.75); slow = 0; cv.width = Math.round(cw * q); cv.height = Math.round(ch * q); paint(); }
      if (!live.current && size < 0.02 && !pudding.hero) { cv.style.visibility = 'hidden'; if (lens.current) lens.current.style.visibility = 'hidden'; raf = requestAnimationFrame(frame); return; } // inside a case study there is nothing to do
      const o = pudding.hero?.getBoundingClientRect();
      if (o) { W = o.width; H = o.height; HX = o.left; HY = o.top; } else W = window.innerWidth * (window.innerWidth < 640 ? 0.95 : 0.9);
      if (over && t - lookedAt > 30) { lookedAt = t; under(); } // also catches what scrolls past a still mouse

      const opening = intro.on, since0 = intro.t0 ? t - intro.t0 : -1; // the opening: blown up in the middle of the card, then it floats down to wait under the sentence
      const hx = HX + W / 2, hy = HY + H * (opening && since0 < AT.words - 100 ? 0.48 : 0.745), RAD = clamp(W * 0.056, 46, 82);
      if (!placed && o) { placed = true; tip.x = hx; tip.y = hy; }
      // Scrolling what it holds: it pops the moment its outline touches the edge of the frame. It comes back once there is room for it again, or the pointer moves off.
      const has = popped || pending || touch || calm || !live.current ? null : held && cap > 0.4 ? held : looking && pic > 0.4 && target?.dataset.word ? target : null;
      if (has !== grip) { grip = has; if (has) slack = 1e4; }
      else if (has && has.isConnected) {
        const was = room, from = heldAt; heldAt = has.getBoundingClientRect().top;
        room = has === held && cap > 0.4 ? (has.dataset.word ? snug(has.offsetHeight) : PAD) : Math.max(0, mid[2] - has.offsetHeight / 2); // around a word or a button, or a whole picture
        const c = seen(has, room).cut; if (heldAt === from && room !== was) slack = c; // only growing, not scrolled
        else if (c > slack + 1) { pop(has); scrolled = true; } else slack = Math.min(slack, c);
      }
      // Switched off: nothing follows the pointer. Pointing at a word still makes its bubble jiggle, and its picture opens from the word itself.
      const free = bubbleCursor.on;
      if (wasFree && !free && size > 0.1 && !popped && !calm) { // however it was switched off, it goes with a pop (a normal click has popped it already)
        if (held && cap > 0.4) burst(box.x, box.y, box.w * 2, box.h * 2, box.r, mx, my); else burst(mid[0], mid[1], mid[2] * 2, mid[2] * 2, mid[2], mid[0], mid[1]);
        size = 0; hold = holdV = cap = 0; held = grip = null;
      }
      wasFree = free;
      if (!free && looking && !aim && over && !touch && !popped && target?.dataset.word === looking) {
        if (!deep) { deep = t; const b = rests.find((r2) => r2.key === looking); if (b) b.j = 0.045; }
        if (t - deep > OPEN_MS) aim = target;
      }
      const big = !!looking && !!o && !popped && (!!aim || opened); // by mouse it merges with the word's bubble first; keyboard and touch go straight to the picture
      document.documentElement.classList.toggle('has-pudding', ok && !popped && free); // the normal pointer shows while there is no bubble
      if (big) drift(t);
      // pictures open right on top of their word, large enough to cover it
      if (looking) at2 = rests.find((r2) => r2.key === looking) || null;
      const cover = at2 ? (at2.w + 22) / RAD : 0;
      const show = !live.current || popped || inGlass ? 0 : (t < swell ? 1.07 : 1) * (big ? Math.max(cover, W < 640 ? 1.8 : looking === 'Taylor' ? 1.78 : 1.66) : over && free ? 1 : 0) || (hovers && free && !used && live.current && !popped && !inGlass && HY > -H * 0.35 && (!opening || since0 >= 0) ? 1 : 0);
      if (opening && since0 < 1500 && !big) { if (since0 >= 0) { for (let n = 0; n < 3; n++) { sizeV += ((show - size) * 46 - sizeV * 8.6) * dt / 3; size = Math.max(0, size + sizeV * dt / 3); } } } // blown up: slow at first, a touch too big, then settles
      else size += (show - size) * Math.min(1, dt * (show ? 8 : inGlass && pudding.merged ? 5 : 14)); // in the footer it melts into the drops
      hush += ((opening && (since0 < 0 || since0 < AT.words + 21 * STEP.word + 500) ? 1 : 0) - hush) * Math.min(1, dt * 8); see += ((big || inHero || !used ? 0 : 1) - see) * Math.min(1, dt * 9);
      pic += ((big && cap < 0.3 ? 1 : 0) - pic) * Math.min(1, dt * (big ? 6 : 11)); lift += ((big ? 1 : 0) - lift) * Math.min(1, dt * 8);
      // opening around something: after a beat on it, the bubble flows out to its edges and jiggles into place
      const want = popped || !free ? null : live.current && over && !touch && !big && target?.isConnected && t - since > (target.dataset.word ? 0 : 90) ? target : live.current && over && !big && held?.isConnected && t - since < LET_GO_MS ? held : null;
      if (want !== held) { held = want; jolt = 1; }
      // over a word: the closer to its middle, the more the cursor melts into the bubble resting there; staying in the middle opens the picture
      let goal = held ? 1 : 0; const word = held?.dataset.word;
      if (held && word) {
        const b = held.getBoundingClientRect(), ux = Math.abs(mx - b.left - b.width / 2) / (b.width / 2), uy = Math.abs(my - b.top - b.height / 2) / (b.height / 2), m = clamp((1 - ux) / 0.62, 0, 1);
        goal = m * m * (3 - 2 * m);
        if (ux < 0.5 && uy < 0.8) { if (!deep) deep = t; if (cap > 0.8 && t - deep > OPEN_MS) opened = true; } else deep = 0;
      }
      // stuck to what it wraps: when that scrolls, the bubble goes with it exactly, also while it is letting go
      if (held && held !== rider) { rider = held; rode = held.getBoundingClientRect(); }
      if (rider && (!rider.isConnected || (!held && cap < 0.02))) rider = null;
      if (rider) { const b = rider.getBoundingClientRect(), b0 = rode!; if (cap > 0.05 && b.width === b0.width && b.height === b0.height) { box.x += b.left - b0.left; box.y += b.top - b0.top; } rode = b; }
      if (held) {
        const b = seen(held), own = parseFloat(getComputedStyle(held).borderTopLeftRadius) || 0, half = Math.min(b.width, b.height) / 2, k = cap < 0.05 ? 1 : Math.min(1, dt * 16);
        const to = { w: b.width / 2 + (word ? 0 : PAD) + (t < swell ? 6 : 0), h: b.height / 2 + (word ? snug(b.height) : PAD) + (t < swell ? 6 : 0), r: word ? half + snug(b.height) : Math.min(half + PAD, own >= half - 1 ? half + PAD : Math.max(own, 10) + PAD), x: b.left + b.width / 2, y: b.top + b.height / 2 };
        for (const a of ['w', 'h', 'r', 'x', 'y'] as const) box[a] += (to[a] - box[a]) * k;
      }
      { const [k, c] = word ? [34, 10.5] : held ? [95, 12.5] : big ? [120, 20] : [260, 26]; holdV += ((goal - hold) * k - holdV * c) * dt; } hold = clamp(hold + holdV * dt, 0, 1.06); cap = clamp(hold, 0, 1);
      jolt *= Math.exp(-dt * 3.2);
      // with a picture inside, it floats just above the pointer so the word stays readable, and keeps clear of the menu
      let px = mx, py = my; if (aim) { const r = aim.getBoundingClientRect(); px = r.left + r.width / 2; py = r.top + r.height * (at2 ? 0.5 : 0.3); }
      const full = RAD * size, gx = px - HX, gy0 = py - HY + full * -1.34 * (at2 ? 0 : 1) * lift;
      const aside = !at2 && W >= 640 && gx > W / 2 - 80 && gy0 < 112 + full ? W / 2 + 142 + full * 0.95 : 0; // step to the right of the menu
      const toX = at2 ? at2.x : gx, toY = at2 ? at2.y : gy0; // where the open picture sits, inside the hero
      const gx2 = px + (clamp(Math.max(toX, aside), full + 8, W - full - 8) - gx) * lift;
      const least = !at2 && !aside && Math.abs(gx - W / 2) < full + 120 ? (W < 640 ? 104 : 112) + full : full + 8, gy = HY + gy0 + (Math.min(Math.max(toY, least), H - full - 10) - gy0) * lift;
      if (aim && size < 0.12) { tip.x = gx2; tip.y = gy; tip.vx = tip.vy = 0; } // opened by a tap or a key: it grows where the word is
      const ox = tip.x, oy = tip.y;
      if ((over || cap > 0.01) && free && !touch && !aim) { const join = clamp((t - joinedAt) / 420, 0, 1), f = join < 1 ? 1 - Math.exp(-dt * (6 + 60 * join * join)) : 1, ax2 = gx2 + (box.x - gx2) * cap, ay2 = gy + (box.y - gy) * cap; tip.x += (ax2 - tip.x) * f; tip.y += (ay2 - tip.y) * f; tip.vx = tip.vy = 0; } // the pointer itself: same speed, no lag
      else if (calm && (free || aim)) { tip.x = aim || over ? gx2 : hx; tip.y = aim || over ? gy : hy; }
      else if (!used || aim) { const tx = aim || over ? gx2 : hx, ty = aim || over ? gy : hy, k = aim || over ? 70 : 40, c = 2 * Math.sqrt(k) * 0.8; tip.vx += ((tx - tip.x) * k - tip.vx * c) * dt; tip.vy += ((ty - tip.y) * k - tip.vy * c) * dt; tip.x += tip.vx * dt; tip.y += tip.vy * dt; }
      // ---- physics
      const cxv = (tip.x - ox) / Math.max(full, 24), cyv = (tip.y - oy) / Math.max(full, 24), go = Math.hypot(cxv, cyv); // how far the core just moved
      stir += (Math.min(1, go / Math.max(dt, 0.008) / 8) - stir) * Math.min(1, dt * 4);
      if (calm || go > 5) mass.forEach((m, j) => { const { a, d } = home6[j]; m.x = Math.cos(a) * d; m.y = Math.sin(a) * d; m.vx = m.vy = 0; });
      else if (dt > 0) {
        T += dt * 1.05 + Math.min(go * 0.4, dt * 4); // it never stops moving, even when the mouse does
        const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps, ux = cxv / dt, uy = cyv / dt, firm = big ? 1.7 : 1; // ux, uy: speed of the core
        for (let n = 0; n < steps; n++) {
          // which way the body is turned right now: the best fit of its resting shape to where the masses are
          let dot = 0, cross = 0, mxs = 0, mys = 0;
          const rest = home6.map(({ a, d }, j) => { const e = d * (1 + (0.36 + stir * 0.04) * Math.sin(T * (0.7 + j * 0.09) + j * 2.1)); return [Math.cos(a) * e, Math.sin(a) * e]; });
          mass.forEach((m, j) => { mxs += m.x / N; mys += m.y / N; dot += rest[j][0] * m.x + rest[j][1] * m.y; cross += rest[j][0] * m.y - rest[j][1] * m.x; });
          turn = Math.atan2(cross, dot); const c = Math.cos(turn), s = Math.sin(turn);
          const push = PRESSURE * clamp(full0 / Math.max(area(mass), full0 * 0.35) - 1, -0.7, 1.6);
          const f = mass.map((m, j) => {
            const k = SPRING * firm * (0.82 + 0.07 * j), gx3 = rest[j][0] * c - rest[j][1] * s, gy3 = rest[j][0] * s + rest[j][1] * c;
            let fx = (gx3 - m.x) * k - (m.vx - ux) * DRAG - m.vx * 1.1, fy = (gy3 - m.y) * k - (m.vy - uy) * DRAG - m.vy * 1.1; // springs home, inner drag, a little air drag
            for (const i of [(j + 1) % N, (j + N - 1) % N]) { // neighbors hold hands
              const dx = mass[i].x - m.x, dy = mass[i].y - m.y, l = Math.hypot(dx, dy) || 1e-3, l0 = Math.hypot(rest[i][0] - rest[j][0], rest[i][1] - rest[j][1]), t2 = NEIGHBOR * firm * (l - l0) / l; fx += dx * t2; fy += dy * t2;
            }
            const p0 = mass[(j + N - 1) % N], p1 = mass[(j + 1) % N], r0 = rest[(j + N - 1) % N], r1 = rest[(j + 1) % N]; // surface tension, compared with how it curves at rest
            const bx = rest[j][0] - (r0[0] + r1[0]) / 2, by = rest[j][1] - (r0[1] + r1[1]) / 2;
            fx += ((p0.x + p1.x) / 2 + bx * c - by * s - m.x) * TENSION * firm; fy += ((p0.y + p1.y) / 2 + bx * s + by * c - m.y) * TENSION * firm;
            const ox2 = m.x - mxs, oy2 = m.y - mys, l2 = Math.hypot(ox2, oy2) || 1e-3; fx += (ox2 / l2) * push; fy += (oy2 / l2) * push;
            if (poke) { fx -= (ox2 / l2) * 3.2 / h; fy -= (oy2 / l2) * 3.2 / h; }
            return [fx, fy];
          });
          poke = 0;
          mass.forEach((m, j) => {
            m.vx += f[j][0] * h; m.vy += f[j][1] * h; m.x += (m.vx - ux) * h; m.y += (m.vy - uy) * h;
            const l = Math.hypot(m.x, m.y), far = big ? 0.66 : 0.76; if (l > far) { m.x *= far / l; m.y *= far / l; const out2 = ((m.vx - ux) * m.x + (m.vy - uy) * m.y) / (far * far); if (out2 > 0) { m.vx -= m.x * out2; m.vy -= m.y * out2; } } // the skin only stretches so far
          });
        }
      }
      // constant volume: when the ring spreads, each mass gets a little slimmer
      const slim = clamp(Math.sqrt(full0 / Math.max(area(mass), full0 * 0.4)), 0.86, 1.12);
      let ax = 0, ay = 0; B.set([0, 0, CORE * slim], 0);
      mass.forEach((m, j) => { B.set([m.x, m.y, RING[j][1] * slim], (j + 1) * 3); ax += m.x / N; ay += m.y / N; });
      pudding.body.x = tip.x; pudding.body.y = tip.y; pudding.body.full = ok && size >= 0.02 && cap < 0.02 && pic < 0.02 ? full : 0; pudding.body.B.set(B); const merged = pudding.merged && pudding.body.full > 0;
      const nw = cap > 0.01 ? Math.max(TILE, Math.ceil((box.w * 2 + 90) / 40) * 40) : TILE, nh = cap > 0.01 ? Math.max(TILE, Math.ceil((box.h * 2 + 90) / 40) * 40) : TILE;
      if (nw !== cw || nh !== ch) { cw = nw; ch = nh; cv.style.width = `${cw}px`; cv.style.height = `${ch}px`; cv.width = Math.round(cw * q); cv.height = Math.round(ch * q); }
      const left = Math.round(tip.x - cw / 2), top = Math.round(tip.y - ch / 2);
      // the lens over the rest of the page: as large as the blob, or a patch that follows the pointer across whatever it wraps
      const ln = lens.current; bend += ((clear ? 0 : 1) - bend) * Math.min(1, dt * 20);
      if (ln) {
        let lx = 0, hx2 = 0, ly = 0, hy2 = 0; mass.forEach((m, j) => { const z = RING[j][1]; lx = Math.min(lx, m.x - z); hx2 = Math.max(hx2, m.x + z); ly = Math.min(ly, m.y - z); hy2 = Math.max(hy2, m.y + z); });
        const bw = (hx2 - lx) * full, bh = (hy2 - ly) * full, pd = clamp(Math.min(box.w, box.h) * 1.7, 64, 300);
        const lw = bw + (Math.min(pd, box.w * 2) - bw) * cap, lh = bh + (Math.min(pd, box.h * 2) - bh) * cap;
        const inx = clamp(mx, box.x - box.w + lw / 2, box.x + box.w - lw / 2), iny = clamp(my, box.y - box.h + lh / 2, box.y + box.h - lh / 2);
        const cx = tip.x + ((lx + hx2) / 2) * full, cy = tip.y + ((ly + hy2) / 2) * full, on = merged ? 0 : bend * see * (size < 0.5 ? 0 : 1) * (1 - pic);
        ln.style.visibility = on > 0.05 ? 'visible' : 'hidden'; ln.style.opacity = `${on}`; ln.style.width = `${lw}px`; ln.style.height = `${lh}px`;
        ln.style.transform = `translate3d(${cx + (inx - cx) * cap - lw / 2}px, ${cy + (iny - cy) * cap - lh / 2}px, 0)`;
      }
      mid = [tip.x + ax * full, tip.y + ay * full, Math.max(4, full)];
      if (note.current) { note.current.style.opacity = `${clamp(pic * 1.6 - 0.6, 0, 1)}`; note.current.style.transform = `translate(${tip.x + ax * full}px, ${tip.y + (ay - 0.9) * full}px) translate(-50%, -50%)`; if (looking && note.current.textContent !== label) note.current.textContent = label; }
      if (ok) {
        const hero = pudding.hero; if (hero && hv.parentElement !== hero) hero.appendChild(hv);
        // who draws the cursor: the hero's canvas near the sentence (so it can merge), the travelling one everywhere else
        const sh = spot.head, hr = sh && { left: HX + sh.x, right: HX + sh.x + sh.w, top: HY + sh.y, bottom: HY + sh.y + sh.h }, m = full * 1.8 + 20;
        const own = !!o && !!hr && live.current && (big || pic > 0.03 || lift > 0.03 || (inHero && !(held && !word) && tip.x > hr.left - m && tip.x < hr.right + m && tip.y > hr.top - m && tip.y < hr.bottom + m));
        const draw = ({ gl, U }: NonNullable<ReturnType<typeof boot>>, L: number, Tp: number, w: number, h: number, words: boolean, cursor: boolean) => {
          gl.viewport(0, 0, w, h); gl.uniform2f(U.R, w, h); gl.uniform2f(U.C, (tip.x - L) * q, (tip.y - Tp) * q); gl.uniform1f(U.RAD, cursor ? full * q : 0); gl.uniform3fv(U.B, B);
          gl.uniform2f(U.O, (L - HX) * q, (Tp - HY) * q); gl.uniform2f(U.HR, o ? W * q : -1, o ? H * q : -1); gl.uniform1f(U.SEE, words ? hush : Math.max(see, hush));
          gl.uniform4f(U.NAV, ((nr?.left ?? -9) - HX) * q, ((nr?.top ?? -9) - HY) * q, ((nr?.right ?? -9) - HX) * q, ((nr?.bottom ?? -9) - HY) * q);
          const f1 = Math.max(full, 1); gl.uniform2f(U.PTR, (mx - tip.x) / f1, (my - tip.y) / f1); gl.uniform1f(U.T, T); gl.uniform1f(U.LINE, OUTLINE * q); gl.uniform1f(U.DP, q); gl.uniform3f(U.BOX, box.w / f1, box.h / f1, box.r / f1); gl.uniform1f(U.CAP, cap); gl.uniform1f(U.JOLT, calm ? 0 : (word ? 0.02 : jolt * 0.12 + 0.008)); gl.uniform1f(U.PIC, pic); gl.uniform2f(U.MID, ax, ay);
          gl.uniform1f(U.UN, RAD * q); gl.uniform1f(U.WN, words ? 1 : 0); gl.uniform1f(U.KM, 0.62 - 0.5 * lift);
          if (words) { gl.uniform4fv(U.WB, WB); gl.uniform4f(U.WG, rests[0].g, rests[1].g, rests[2].g, rests[3].g); gl.uniform4f(U.WJ, rests[0].j, rests[1].j, rests[2].j, rests[3].j); }
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        if (stale && spot.fizz && own && Math.abs(tip.x - HX - spot.fizz.x - spot.fizz.w / 2) < spot.fizz.w / 2 + full * 1.8 && Math.abs(tip.y - HY - spot.fizz.y - spot.fizz.h / 2) < spot.fizz.h / 2 + full * 1.8) { stale = false; patch(); } // only matters while the bubble is over them
        if (t - menuAt > 300) { menuAt = t; const a = document.querySelector('[data-menu]')?.getBoundingClientRect(), b = document.querySelector('[data-cursor-switch]')?.getBoundingClientRect(); nr = a && b?.width ? new DOMRect(a.left, Math.min(a.top, b.top), b.right - a.left, Math.max(a.bottom, b.bottom) - Math.min(a.top, b.top)) : a; }
        // nobody is moving anything: the slow drift looks the same at half the frames
        const quiet = t - movedAt > 700 && !pending && Math.abs((big ? 1 : 0) - pic) < 0.02 && Math.abs(holdV) < 0.02 && jolt < 0.05 && !opening && rests.every((r2) => r2.j < 0.004); if (quiet && t - drawnAt < 30) { raf = requestAnimationFrame(frame); return; } drawnAt = t;
        if (o && hero && hr && HY + H > 0) {
          const w = Math.round(W * q), h = Math.round(H * q); if (hv.width !== w || hv.height !== h) { hv.width = w; hv.height = h; }
          let l = 1e5, tp = 1e5, rt = -1e5, bt = -1e5;
          rests.forEach((s2, i) => {
            const up = popped && (popped as HTMLElement).dataset?.word === s2.key || (big && at2 && s2.key === looking) ? 0 : !opening || since0 > AT.bubbles + order.indexOf(s2.key) * STEP.bubble ? 1 : 0;
            if (calm) s2.g = up; else if (!up) { s2.g += -s2.g * Math.min(1, dt * 30); s2.v = 0; } // gone at once
            else { if (s2.g < 0.02 && s2.v === 0) s2.j = 0.05; for (let n = 0; n < 3; n++) { s2.v += ((1 - s2.g) * 105 - s2.v * 10.5) * dt / 3; s2.g += s2.v * dt / 3; } } // springs open, a little past its size, and jiggles to rest
            s2.j *= Math.exp(-dt * 2.4);
            WB.set([s2.x * q, s2.y * q, s2.w * q, s2.h * q], i * 4);
            l = Math.min(l, s2.x - s2.w); rt = Math.max(rt, s2.x + s2.w); tp = Math.min(tp, s2.y - s2.h); bt = Math.max(bt, s2.y + s2.h);
          });
          l -= 16; rt += 16; tp -= 16; bt += 16;
          if (own) { const e = full * 1.75 + 24, x = tip.x - HX, y = tip.y - HY; l = Math.min(l, x - e); rt = Math.max(rt, x + e); tp = Math.min(tp, y - e); bt = Math.max(bt, y + e); }
          const g = inside!.gl; g.disable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.SCISSOR_TEST); // only the part with something in it is drawn
          g.scissor(Math.floor(l * q), Math.floor((H - bt) * q), Math.ceil((rt - l) * q), Math.ceil((bt - tp) * q));
          draw(inside!, HX, HY, w, h, true, own && size >= 0.02);
        }
        cv.dataset.held = held && cap > 0.9 ? 'yes' : ''; cv.style.transform = `translate3d(${left}px, ${top}px, 0)`; cv.style.visibility = size < 0.02 || own || merged ? 'hidden' : 'visible';
        if (size >= 0.02 && !own && !merged) draw(page!, left, top, cv.width, cv.height, false, true);
      }
      raf = requestAnimationFrame(frame);
    };
    paint();
    document.fonts.load("400 40px 'Instrument Sans'").then(() => document.fonts.ready).then(paint);
    last = performance.now(); raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); hv.remove(); cv.removeEventListener('webglcontextlost', lost); document.documentElement.classList.remove('has-pudding');
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown, true); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('click', onClick, true); document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return createPortal(
    <>
      {warp && (
        <>
          <div ref={lens} aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, zIndex: 'var(--layer-cursor)', borderRadius: '50%', pointerEvents: 'none', visibility: 'hidden', backdropFilter: 'url(#pudding-warp)', WebkitBackdropFilter: 'url(#pudding-warp)', willChange: 'transform, width, height' }} />
          <svg width="0" height="0" style={{ position: 'fixed', left: 0, top: 0 }} aria-hidden="true">
            <defs>
              <filter id="pudding-warp" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
                <feImage href={warp} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={WARP_MAX * 2 * 1.15} xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>
        </>
      )}
      <canvas ref={canvas} aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, width: TILE, height: TILE, maxWidth: 'none', zIndex: 'calc(var(--layer-cursor) + 1)', pointerEvents: 'none', visibility: 'hidden', willChange: 'transform' }} />
      <div ref={note} aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, zIndex: 'calc(var(--layer-cursor) + 2)', opacity: 0, pointerEvents: 'none', padding: '5px 12px', borderRadius: 99, background: '#fff', boxShadow: '0 0 0 1px #e5e5e5', font: "14px/1.3 'Work Sans', sans-serif", color: '#5f5f5f', whiteSpace: 'nowrap' }} />
    </>,
    document.body
  );
}
