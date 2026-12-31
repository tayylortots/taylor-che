// The opening, once per visit to the page: the cursor bubble is blown up, the sentence arrives word by word, a bubble closes
// around each special word, then the emoticons, the menu and "Scroll down". Times are ms after the font is ready.
// Any scroll, tap, click or key skips to the end. It never plays for reduced motion, or when landing on a case study or the footer.

import { bubbleCursor } from './cursorSwitch';

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const lead = typeof window !== 'undefined' && fine() && bubbleCursor.on ? 950 : 150; // without a cursor bubble (touch screens, or switched off) the words start right away

export const STEP = { word: 62, bubble: 170 };
export const AT = { words: lead, bubbles: lead + 1700, fizz: lead + 2650, menu: lead + 3050, scroll: lead + 3450, end: lead + 4150 };

export const intro = {
  on: typeof window !== 'undefined' && !/^\/(work|contact)/.test(window.location.pathname) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  t0: 0, // when it started; 0 = not yet
};

const page = typeof document !== 'undefined' ? document.documentElement : null;
if (intro.on) page!.classList.add('intro');

const SKIP = ['wheel', 'pointerdown', 'keydown', 'touchstart'];
let timer = 0;
export function endIntro() {
  if (!intro.on) return;
  intro.on = false; window.clearTimeout(timer); page!.classList.remove('intro', 'intro-go');
  SKIP.forEach((e) => window.removeEventListener(e, endIntro, true));
}
export function startIntro() {
  if (!intro.on || intro.t0) return;
  intro.t0 = performance.now(); page!.classList.add('intro-go'); timer = window.setTimeout(endIntro, AT.end);
  SKIP.forEach((e) => window.addEventListener(e, endIntro, { capture: true, passive: true }));
}

// Words fade by color, not opacity: Safari would otherwise lose them from the headline's gradient. While they arrive each has its own
// flat gray, picked from the gradient where it stands, so the switch to the real gradient at the end can't be seen.
export const INTRO_CSS = `
.intro .hero-say h1{background:none}
.intro .hero-say .w{-webkit-text-fill-color:transparent}
.intro-go .hero-say .w{animation:intro-word .7s ease-out both;animation-delay:calc(${AT.words}ms + var(--i) * ${STEP.word}ms)}
@keyframes intro-word{from{-webkit-text-fill-color:rgba(130,130,130,0)}to{-webkit-text-fill-color:var(--c,#6f6f6f)}}
.intro:not(.intro-go) :is(.fizz,.intro-menu,.intro-scroll){opacity:0!important}
.intro-go .fizz{animation:intro-in .6s ease-out ${AT.fizz}ms both}
.intro-go .intro-menu{animation:intro-in .6s ease-out ${AT.menu}ms both}
.intro-go .intro-scroll{animation:intro-in .6s ease-out ${AT.scroll}ms both}
@keyframes intro-in{from{opacity:0}to{opacity:1}}
`;
