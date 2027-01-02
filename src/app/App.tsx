import { CustomScrollbar } from "./components/CustomScrollbar";
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PuddingCursor } from './components/PuddingCursor';
import { useCalmScroll } from './components/useCalmScroll';
import { BubbleHero } from './components/BubbleHero';
import { WorkSection } from './components/WorkSection';
import { GlassEdge } from './components/GlassEdge';
import { FooterLinks } from './components/FooterLinks';
import { Navigation } from './components/Navigation';
import { quietFocus } from './components/quietFocus';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [footerRevealed, setFooterRevealed] = useState(false);
  const [workSectionRevealed, setWorkSectionRevealed] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(
    () => window.location.pathname.startsWith('/work/')
  );

  // a picture that fails to load shows its description on a quiet panel
  useEffect(() => {
    const onError = (e: Event) => { const el = e.target; if (el instanceof HTMLImageElement) el.dataset.broken = ''; };
    window.addEventListener('error', onError, true);
    return () => window.removeEventListener('error', onError, true);
  }, []);

  const [navHidden, setNavHidden] = useState(false);
  const lastScrollTopRef = useRef(0);
  const navWrapRef = useRef<HTMLDivElement>(null);

  // While the nav is faded out, make it non-interactive too
  useEffect(() => {
    if (navWrapRef.current) (navWrapRef.current as any).inert = navHidden;
  }, [navHidden]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  useCalmScroll(scrollContainerRef, !isPopupOpen); // slower, gentler wheel scrolling on desktop


  // One page: the menu scrolls to the top or down to the links in the footer (closing an open case study first)
  const glideRef = useRef(0), endGlide = useRef(() => {});
  const goTo = (where: 'work' | 'contact', smooth = true) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    // worked out again on every frame, so it still lands right if the page grows on the way (images loading, for one)
    const goal = () => where === 'contact' ? el.scrollHeight - el.clientHeight : 0;
    endGlide.current(); // never two at once
    const done = () => { cancelAnimationFrame(glideRef.current); el.removeEventListener('wheel', done); el.removeEventListener('touchstart', done); };
    if (!smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.scrollTop = goal(); done(); return; }
    endGlide.current = done;
    const from = el.scrollTop, t0 = performance.now(), ms = Math.min(1500, 700 + Math.abs(goal() - from) * 0.3);
    const step = (t: number) => {
      const n = Math.min(1, Math.max(0, (t - t0) / ms)), e = n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2;
      el.scrollTop = from + (goal() - from) * e;
      if (n < 1) glideRef.current = requestAnimationFrame(step); else done();
    };
    el.addEventListener('wheel', done, { passive: true }); el.addEventListener('touchstart', done, { passive: true }); // scrolling by hand takes over
    glideRef.current = requestAnimationFrame(step);
  };
  // The menu, the scrollbar and the gray margin sit outside the scrolling area, so scrolling over them would do nothing
  // (right after pressing "Work", for one, while the pointer is still on it). Hand it on to the page.
  const passScroll = (e: React.WheelEvent<HTMLElement>) => {
    const el = scrollContainerRef.current, from = e.target as Node;
    if (!el || e.ctrlKey || el.contains(from) || !e.currentTarget.contains(from)) return; // already scrolling, zooming, or in the enlarged view
    const { deltaX, deltaY, deltaMode } = e;
    const unhandled = el.dispatchEvent(new WheelEvent('wheel', { deltaX, deltaY, deltaMode, cancelable: true }));
    if (unhandled) el.scrollTop += deltaY * (deltaMode === 1 ? 16 : deltaMode === 2 ? el.clientHeight : 1); // case studies and reduced motion have no glide
  };
  const handleTabChange = (tab: 'work' | 'contact') => {
    // the keyboard and screen readers go along, to the first of the links
    const go = () => { if (tab === 'contact') quietFocus(document.querySelector('footer a')); goTo(tab); };
    setNavHidden(false);
    if (window.location.pathname !== '/' && window.location.pathname.startsWith('/work/')) {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate')); // closes the case study
      setIsPopupOpen(false);
      window.setTimeout(() => go(), 450);
    } else go();
  };
  // old /contact links land on the footer
  useEffect(() => {
    if (!window.location.pathname.startsWith('/contact')) return;
    window.history.replaceState({}, '', '/');
    const t = window.setTimeout(() => goTo('contact', false), 400);
    return () => window.clearTimeout(t);
  }, []);

  // Browser back / forward buttons
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      setNavHidden(false);
      setIsPopupOpen(path.startsWith('/work/'));
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // back to the top of whichever page this is: the home page, or the case study being read
  const handleScrollToTop = () => { quietFocus(document.querySelector('[data-page-title]')); goTo('work'); };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const left = (scrollHeight - scrollTop - clientHeight) / clientHeight; // how much of the footer is still below, in screens
    if (left < 0.35) setFooterRevealed(true);
    if (left > 0.9) setFooterRevealed(false);
    if (scrollTop > clientHeight * 0.5 && !workSectionRevealed) setWorkSectionRevealed(true);

    // Fade the nav out when scrolling down, back in when scrolling up
    const delta = scrollTop - lastScrollTopRef.current;
    if (scrollTop < 40) setNavHidden(false);
    else if (delta > 6) setNavHidden(true);
    else if (delta < -6) setNavHidden(false);
    lastScrollTopRef.current = scrollTop;
  };

  return (
    <div
      onWheel={passScroll}
      className="relative w-full h-dvh bg-surface-strong overflow-hidden flex items-center justify-center cursor-default"
    >
      <PuddingCursor active={!isPopupOpen} />

      {/* Main Card */}
      <motion.div
        layout
        className="relative w-[95vw] sm:w-[90vw] max-w-page h-[95dvh] sm:h-[90dvh] max-h-page-height bg-bg rounded-sm sm:rounded-md shadow-card isolate" style={{ overflow: "clip" }} 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* First stop for the keyboard; only shows while it has the focus */}
        <button
          type="button"
          onClick={() => { const to = document.querySelector<HTMLElement>(isPopupOpen ? '[data-page-title]' : '[data-projects]'); to?.scrollIntoView({ block: isPopupOpen ? 'nearest' : 'center', behavior: 'instant' as ScrollBehavior }); quietFocus(to); }}
          className="pressable hover:text-text-strong sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:z-skip focus-visible:top-space-6 focus-visible:left-space-5 focus-visible:px-space-4 focus-visible:py-space-3 rounded-full border border-border bg-bg font-['Work_Sans'] text-text text-small tracking-wide focus-visible:outline-2 focus-visible:outline-text-muted"
        >
          {isPopupOpen ? 'Skip to case study' : 'Skip to projects'}
        </button>
        <AnimatePresence>
          {true && (
            <motion.div
              ref={navWrapRef}
              initial={{ opacity: 1 }}
              animate={{ opacity: navHidden ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 z-nav pointer-events-none"
              onClick={(e) => e.stopPropagation()}
            >
              <Navigation activeTab={footerRevealed ? 'contact' : 'work'} onTabChange={handleTabChange} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Layer 1 — Scroll container with Safari touch scrolling fix */}
        <div
          ref={scrollContainerRef}
          className="relative z-content h-full w-full overflow-y-auto hide-scrollbar pointer-events-auto"
          style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y', overscrollBehavior: 'contain' } as React.CSSProperties}
          onScroll={handleScroll}
        >
          <AnimatePresence mode="wait" initial={false}>

              <motion.div
                key="work-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                <main>
                {!isPopupOpen && (
                <>
                <BubbleHero />
                </>
                )}

                {/* Section 2 — Work list */}
                <div className="relative bg-bg min-h-[90vh] z-raised">
                  <WorkSection isVisible={workSectionRevealed} onPopupChange={setIsPopupOpen} />
                </div>
                </main>

                {/* Footer: just the end of the page */}
                <div className="relative bg-bg w-full h-[95dvh] sm:h-[90dvh] max-h-page-height">
                  <FooterLinks onTop={handleScrollToTop} isRevealed={footerRevealed} onReach={() => goTo('contact')} />
                </div>
              </motion.div>


          </AnimatePresence>
        </div>

        {/* Whatever scrolls past the bottom edge bends, on every page */}
        <GlassEdge scroller={scrollContainerRef} />

        {/* Custom scrollbar overlay */}
        <CustomScrollbar scrollContainerRef={scrollContainerRef} />
      </motion.div>
      <Analytics />
    </div>
  );
}
