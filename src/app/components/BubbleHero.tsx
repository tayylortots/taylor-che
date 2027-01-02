import { useEffect, useRef, useState } from 'react';
import { PEEKS, pudding } from './PuddingCursor';
import { Fizz } from './Fizz';
import { HEADLINE, INK } from './headline';
import { INTRO_CSS, intro, startIntro } from './intro';

// each word on its own, so they can arrive one by one
const words = (text: string, from: number) => text.split(' ').map((w, i) => <span key={i} className="w" style={{ '--i': from + i } as React.CSSProperties}>{i ? ' ' : ''}{w}</span>);
const gray = (at: number) => { // the headline's gradient at one spot
  const j = at < INK[1][0] ? 0 : 1, f = (at - INK[j][0]) / (INK[j + 1][0] - INK[j][0]), v = (k: number) => parseInt(INK[k][1].slice(1, 3), 16), g = Math.round(v(j) + (v(j + 1) - v(j)) * Math.min(1, Math.max(0, f)));
  return `rgb(${g},${g},${g})`;
};

// The hero: one plain sentence. Bubbles rest around four of its words; the cursor merges with one as it nears the middle, and a picture opens.

export function BubbleHero() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const [peek, setPeek] = useState<string | null>(null);

  useEffect(() => {
    pudding.hero = root.current; pudding.head = head.current;
    const lay = () => pudding.repaint();
    lay(); document.fonts.ready.then(lay);
    if (intro.on) {
      const start = () => {
        const h = head.current?.getBoundingClientRect(); if (!h) return;
        head.current!.querySelectorAll<HTMLElement>('.w').forEach((w) => { const r = w.getBoundingClientRect(); w.style.setProperty('--c', gray((r.left + r.width / 2 - h.left) / h.width)); });
        startIntro();
      };
      Promise.race([document.fonts.load("400 40px 'Instrument Sans'"), new Promise((ok) => setTimeout(ok, 900))]).then(() => requestAnimationFrame(start));
    }
    const ro = new ResizeObserver(lay); ro.observe(root.current!);
    return () => { ro.disconnect(); pudding.look(null); pudding.hero = pudding.head = null; };
  }, []);

  const open = (key: string, at?: HTMLElement) => { setPeek(key); pudding.look(key, at); };
  const shut = () => { setPeek(null); pudding.look(null); };
  // on a touch screen, tapping anywhere else (or scrolling away) puts the picture down
  useEffect(() => {
    if (!peek) return;
    const away = (e: PointerEvent) => { if (e.pointerType !== 'mouse' && !(e.target as Element).closest?.('.hot')) shut(); };
    const sc = root.current?.closest('.hide-scrollbar'), y = sc?.scrollTop ?? 0, slid = () => { if (window.matchMedia('(hover: none)').matches && Math.abs(sc!.scrollTop - y) > 40) shut(); };
    document.addEventListener('pointerdown', away, true); sc?.addEventListener('scroll', slid, { passive: true });
    return () => { document.removeEventListener('pointerdown', away, true); sc?.removeEventListener('scroll', slid); };
  }, [peek]);
  const go = (href?: string) => { if (!href) return; window.history.pushState({}, '', href); window.dispatchEvent(new PopStateEvent('popstate')); };
  const hot = (key: string, at: number, after = '') => {
    const k = PEEKS[key], on = {
      'data-own-bubble': '', 'data-word': key, 'data-on': peek === key || undefined,
      onPointerEnter: (e: React.PointerEvent<HTMLElement>) => { if (e.pointerType === 'mouse') open(key); },
      onPointerLeave: (e: React.PointerEvent<HTMLElement>) => { if (e.pointerType === 'mouse') shut(); },
      onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(':focus-visible')) open(key, e.currentTarget); }, onBlur: shut,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        const touch = (e.nativeEvent as PointerEvent).pointerType === 'touch';
        if (touch && peek !== key) { open(key, e.currentTarget); return; } // first tap opens it, the second follows it
        if (touch && !k.href) { shut(); return; }
        if (!k.href && (e.nativeEvent as PointerEvent).pointerType !== 'mouse') { if (peek === key) shut(); else open(key, e.currentTarget); return; } // pressed by a screen reader
        go(k.href);
      },
    };
    // a span, not a button, so the gradient runs through it in every browser
    return <span role={k.href ? 'link' : 'button'} aria-expanded={k.href ? undefined : peek === key} tabIndex={0} className="hot" aria-describedby={`about-${at}`} {...on}
      onKeyDown={(e) => { if (e.key === 'Enter' || (e.key === ' ' && !k.href)) { e.preventDefault(); if (k.href) go(k.href); else if (peek === key) shut(); else open(key, e.currentTarget); } else if (e.key === 'Escape') shut(); }}>{words(key + after, at)}</span>;
  };

  return (
    <section ref={root} aria-label="Introduction" className="pudding-hero relative h-[95dvh] sm:h-[90dvh] max-h-page-height w-full bg-bg overflow-hidden" style={{ containerType: 'inline-size' }}>
      <div className="hero-say headline">
        <h1 ref={head} tabIndex={-1} data-page-title="">
          <span>{hot('Taylor', 0)} {words('is a designer based in San Francisco,', 1)}</span> <span>{words('who finds a', 8)} {hot('good puzzle', 11)} {words('in', 13)} {hot('messy systems', 14, ',')}</span> <span>{words('and calm in', 16)} {hot('slow crafts', 19)} <Fizz /></span>
        </h1>
      </div>
      {/* said after each word by screen readers, in place of the pictures */}
      <div hidden>{[['Taylor', 0], ['good puzzle', 11], ['messy systems', 14], ['slow crafts', 19]].map(([key, at]) => <span key={at} id={`about-${at}`}>{PEEKS[key].about || `Opens the ${PEEKS[key].note} case study`}</span>)}</div>


      <button type="button" data-ink style={{ opacity: peek === 'slow crafts' ? 0 : 1, transition: 'opacity .3s' }} onClick={(e) => { const box = e.currentTarget.closest('.hide-scrollbar'); box?.scrollBy({ top: root.current!.offsetHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }} className="intro-scroll absolute bottom-space-7 sm:bottom-space-6 left-1/2 -translate-x-1/2 px-space-3 py-space-2 rounded-sm bg-transparent border-0 cursor-pointer flex flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-text-muted">
        <span className="font-['Work_Sans'] text-text-muted text-small tracking-wide">Scroll down</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14M4 11l6 6 6-6" stroke="#afafaf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <style>{`${HEADLINE}${INTRO_CSS}
        /* one phrase per line, set in the middle two thirds of the card, centred in the space between the menu and scroll down */
        .hero-say{position:absolute;inset:calc(var(--space-6) + var(--control-md)) 0 calc(var(--space-7) + var(--control-md) + var(--space-4));display:grid;place-items:center;padding:0 var(--space-6);text-align:center;text-wrap:balance;}
        .hero-say h1{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--color-text);background:linear-gradient(90deg,${INK.map(([a, c]) => `${c} ${a * 100}%`).join(',')});-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;width:fit-content;padding-bottom:.1em}
        /* never position these: Safari then leaves them out of the headline's gradient and they vanish */
        .hero-say .hot{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;white-space:nowrap;padding:0 .24em;margin:0 .03em;border-radius:99px}
        /* pressed: the word darkens (the bubble also pops). No transform here, see the note above */
        .hero-say .hot:active{-webkit-text-fill-color:var(--color-accent)}
        html:not(.has-pudding) .intro-scroll:hover span{color:var(--color-text-strong)} .intro-scroll:active span{color:var(--color-accent)}
        .hero-say .hot:focus-visible{outline:2px solid var(--color-accent);outline-offset:6px;border-radius:8px}
        /* not see-through like the rest of the headline, or the emoji would vanish with it */
        .hero-say .fizz{display:inline;white-space:nowrap;font-size:.58em;letter-spacing:0;color:var(--color-text-soft);-webkit-text-fill-color:var(--color-text-soft)}
        .hero-say .fizz>span{display:inline-block;text-align:center}.hero-say .fizz i{display:inline-block;font-style:normal;white-space:pre;margin:0 -2em}
        @media(hover:hover) and (pointer:fine){.has-pudding .pudding-hero{cursor:none}}
        @media(min-width:640px){.hero-say{bottom:calc(var(--space-6) + var(--control-md) + var(--space-4))}.hero-say h1>span{display:block}}
      `}</style>
    </section>
  );
}
