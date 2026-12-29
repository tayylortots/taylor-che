import { useEffect, useRef, type RefObject } from 'react';

// Makes mouse-wheel and trackpad scrolling feel slower and calmer: each flick moves the page a bit less than normal,
// and the page glides to where it is headed instead of jumping. Desktop pointers only, off for anyone who prefers
// reduced motion, and off while a case study is open (those scroll on their own).
const SPEED = 0.7; // share of the normal scroll distance
const MAX_STEP = 110; // a single hard flick can't throw the page further than this many px
const GLIDE = 5.5; // higher = catches up with the target faster (about 0.6s to settle at 5.5)

export function useCalmScroll(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    let target = el.scrollTop;
    let raf = 0;
    let last = 0;
    let gliding = false;
    const max = () => el.scrollHeight - el.clientHeight;

    const canScrollInside = (node: Element | null, dy: number) => {
      // let nested scrollers (a gallery, a text box) keep their own scrolling
      for (let n = node; n && n !== el; n = n.parentElement) {
        const st = getComputedStyle(n);
        if ((st.overflowY === 'auto' || st.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
          if (dy < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
        }
      }
      return false;
    };

    let lastSet = -1; // where this glide last put the page, to notice when something else moves it
    const stop = () => {
      gliding = false;
      lastSet = -1;
      el.style.scrollBehavior = '';
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // let go the moment the glide shouldn't be in charge: a case study opened, the page was moved by something else
      // (a link, the back-to-top button, a route change), or the page got shorter than where the glide was headed
      if (!enabledRef.current || (lastSet >= 0 && Math.abs(el.scrollTop - lastSet) > 3)) {
        target = el.scrollTop;
        stop();
        return;
      }
      target = Math.max(0, Math.min(max(), target));
      const diff = target - el.scrollTop;
      if (Math.abs(diff) < 0.5) {
        el.scrollTop = target;
        stop();
        return;
      }
      el.scrollTop += diff * (1 - Math.exp(-dt * GLIDE));
      lastSet = el.scrollTop;
      raf = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (!enabledRef.current) { if (gliding) { target = el.scrollTop; stop(); } return; }
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // sideways swipes are left alone
      if (canScrollInside(e.target as Element | null, e.deltaY)) return;
      e.preventDefault();
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16; // lines
      else if (e.deltaMode === 2) dy *= el.clientHeight; // pages
      dy = Math.max(-MAX_STEP, Math.min(MAX_STEP, dy)) * SPEED;
      if (!gliding) target = el.scrollTop;
      target = Math.max(0, Math.min(max(), target + dy));
      if (!gliding) {
        gliding = true;
        lastSet = el.scrollTop;
        el.style.scrollBehavior = 'auto'; // the page's own smooth-scroll would fight the glide
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(raf);
      el.style.scrollBehavior = '';
    };
  }, [ref]);
}
