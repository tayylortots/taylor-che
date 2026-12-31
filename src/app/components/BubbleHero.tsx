import { useEffect, useRef, useState } from 'react';
import { PEEKS, pudding } from './PuddingCursor';
import { Fizz } from './Fizz';
import { HEADLINE, INK } from './headline';

// The hero: one plain sentence. Bubbles rest around four of its words; the cursor merges with one as it nears the middle, and a picture opens.

export function BubbleHero() {
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const [peek, setPeek] = useState<string | null>(null);

  useEffect(() => {
    pudding.hero = root.current; pudding.head = head.current;
    const lay = () => pudding.repaint();
    lay(); document.fonts.ready.then(lay);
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
  const hot = (key: string, after = '') => {
    const k = PEEKS[key], on = {
      'data-own-bubble': '', 'data-word': key, 'data-on': peek === key || undefined,
      onPointerEnter: (e: React.PointerEvent<HTMLElement>) => { if (e.pointerType === 'mouse') open(key); },
      onPointerLeave: (e: React.PointerEvent<HTMLElement>) => { if (e.pointerType === 'mouse') shut(); },
      onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(':focus-visible')) open(key, e.currentTarget); }, onBlur: shut,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        const touch = (e.nativeEvent as PointerEvent).pointerType === 'touch';
        if (touch && peek !== key) { open(key, e.currentTarget); return; } // first tap opens it, the second follows it
        if (touch && !k.href) { shut(); return; }
        go(k.href);
      },
    };
    // a span, not a button, so the gradient runs through it in every browser
    return <span role="button" tabIndex={0} className="hot" aria-label={k.href ? `${key}: open the ${k.note} case study` : key} {...on}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (k.href) go(k.href); } }}>{key}{after}</span>;
  };

  return (
    <section ref={root} aria-label="Introduction" className="pudding-hero relative h-[95dvh] sm:h-[90dvh] max-h-[972px] w-full bg-white overflow-hidden" style={{ containerType: 'inline-size' }}>
      <div className="hero-say headline">
        <h1 ref={head}>
          <span>{hot('Taylor')} is a designer based in San Francisco,</span> <span>who finds a {hot('good puzzle')} in {hot('messy systems', ',')}</span> <span>and calm in {hot('slow crafts')} <Fizz /></span>
        </h1>
      </div>


      <button type="button" data-ink data-no-wrap="" style={{ opacity: peek === 'slow crafts' ? 0 : 1, transition: 'opacity .3s' }} onClick={(e) => { const box = e.currentTarget.closest('.hide-scrollbar'); box?.scrollBy({ top: root.current!.offsetHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }} className="absolute bottom-[48px] sm:bottom-[31px] left-1/2 -translate-x-1/2 px-[10px] py-[6px] rounded-[12px] bg-transparent border-0 cursor-pointer flex flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#767676]">
        <span className="font-['Work_Sans'] text-[#767676] text-[14px] tracking-wide">Scroll down</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14M4 11l6 6 6-6" stroke="#afafaf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <style>{`${HEADLINE}
        /* one phrase per line, set in the middle two thirds of the card, centred in the space between the menu and scroll down */
        .hero-say{position:absolute;inset:102px 0 88px;display:grid;place-items:center;padding:0 32px;text-align:center;text-wrap:balance;}
        .hero-say h1{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:#6f6f6f;background:linear-gradient(90deg,${INK.map(([a, c]) => `${c} ${a * 100}%`).join(',')});-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;width:fit-content;padding-bottom:.1em}
        /* never position these: Safari then leaves them out of the headline's gradient and they vanish */
        .hero-say .hot{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;white-space:nowrap;padding:0 .24em;margin:0 .03em;border-radius:99px}
        .hero-say .hot:focus-visible{outline:2px solid #767676;outline-offset:6px;border-radius:8px}
        /* not see-through like the rest of the headline, or the emoji would vanish with it */
        .hero-say .fizz{display:inline;white-space:nowrap;font-size:.58em;letter-spacing:0;color:#8c8c8c;-webkit-text-fill-color:#8c8c8c}
        .hero-say .fizz>span{display:inline-block;text-align:center}.hero-say .fizz i{display:inline-block;font-style:normal;white-space:pre;margin:0 -2em}
        @media(hover:hover) and (pointer:fine){.has-pudding .pudding-hero{cursor:none}}
        @media(min-width:640px){.hero-say{bottom:71px}.hero-say h1>span{display:block}}
      `}</style>
    </section>
  );
}
