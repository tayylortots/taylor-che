import { CustomScrollbar } from "./components/CustomScrollbar";
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PuddingCursor } from './components/PuddingCursor';
import { useCalmScroll } from './components/useCalmScroll';
import { BubbleHero } from './components/BubbleHero';
import { Bubble } from './components/Bubble';
import { WorkSection } from './components/WorkSection';
import { GlassEdge } from './components/GlassEdge';
import { FooterLinks } from './components/FooterLinks';
import { Navigation } from './components/Navigation';
import { quietFocus } from './components/quietFocus';
import characterOverlay from 'figma:asset/6cdd6409ae10b18f67dab84eac20a197e8d5b501.png';

// The hero keeps its stage across a refresh (sessionStorage); the tags always start over.
const HERO_KEY = 'hero-state-v1';
type HeroStage = 'initial' | 'revealed' | 'generating';
function loadHero(): { stage: HeroStage; bubbles: any[] } {
  try {
    const raw = sessionStorage.getItem(HERO_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && ['initial', 'revealed', 'generating'].includes(d.stage)) {
        return { stage: d.stage, bubbles: [] }; // tags start over on refresh
      }
    }
  } catch {}
  return { stage: 'initial', bubbles: [] };
}

export default function App() {
  const [stage, setStage] = useState<HeroStage>(() => loadHero().stage);
  // the bubble is only blown up on the first screen: if a refresh lands past "click me", it just appears
  const [introOnLoad] = useState(() => loadHero().stage === 'initial' && !window.location.pathname.startsWith('/work'));
  const [isHoveringChar, setIsHoveringChar] = useState(false);
  const [visibleBubbles, setVisibleBubbles] = useState<any[]>(() => loadHero().bubbles);

  useEffect(() => {
    try {
      sessionStorage.setItem(HERO_KEY, JSON.stringify({ stage }));
    } catch {}
  }, [stage]);
  const [footerRevealed, setFooterRevealed] = useState(false);
  const [workSectionRevealed, setWorkSectionRevealed] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(
    () => window.location.pathname.startsWith('/work/')
  );

  const [navHidden, setNavHidden] = useState(false);
  const lastScrollTopRef = useRef(0);
  const navWrapRef = useRef<HTMLDivElement>(null);

  // While the nav is faded out, make it non-interactive too
  useEffect(() => {
    if (navWrapRef.current) (navWrapRef.current as any).inert = navHidden;
  }, [navHidden]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  useCalmScroll(scrollContainerRef, !isPopupOpen); // slower, gentler wheel scrolling on desktop
  const bubbleContainerRef = useRef<HTMLDivElement>(null);


  // One page: the menu scrolls to the top or down to the links in the footer (closing an open case study first)
  const glideRef = useRef(0);
  const goTo = (where: 'work' | 'contact', smooth = true) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    // worked out again on every frame, so it still lands right if the page grows on the way (images loading, for one)
    const goal = () => where === 'contact' ? el.scrollHeight - el.clientHeight : 0;
    cancelAnimationFrame(glideRef.current);
    el.style.scrollBehavior = 'auto';
    const done = () => { cancelAnimationFrame(glideRef.current); el.style.scrollBehavior = ''; el.removeEventListener('wheel', done); el.removeEventListener('touchstart', done); };
    if (!smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.scrollTop = goal(); done(); return; }
    const from = el.scrollTop, t0 = performance.now(), ms = Math.min(1500, 700 + Math.abs(goal() - from) * 0.3);
    const step = (t: number) => {
      const n = Math.min(1, Math.max(0, (t - t0) / ms)), e = n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2;
      el.scrollTop = from + (goal() - from) * e;
      if (n < 1) glideRef.current = requestAnimationFrame(step); else done();
    };
    el.addEventListener('wheel', done, { passive: true }); el.addEventListener('touchstart', done, { passive: true }); // scrolling by hand takes over
    glideRef.current = requestAnimationFrame(step);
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

  const orderedBubbles = [
    { text: "product designer @ microsoft", x: -250, y: -150, delay: 0 },
    { text: "visual designer", x: 300, y: 80, delay: 0, hasArrow: true, href: "https://www.behance.net/taylorche" },
    { text: "doodler", x: 200, y: 0, delay: 0, hasArrow: true, href: "https://www.instagram.com/tayylor.tots/" },
    { text: "home barista", x: -300, y: 120, delay: 0, hasArrow: true, href: "https://www.instagram.com/taystea.cafe?igsh=NTc4MTIwNjQ2YQ%3D%3D" },
    { text: "looking for her next design (eng) role!", x: -120, y: -235, delay: 0 },
  ];

  const randomBubblesPool = [
    { text: "vibe-coder", x: 250, y: -40, delay: 0 },
    { text: "depop-addict", x: -150, y: 40, delay: 0 },
    { text: "bruin alumni", x: 280, y: -180, delay: 0 },
    { text: "cat mom", x: 220, y: -150, delay: 0 },
    { text: "constant learner", x: -250, y: -200, delay: 0 },
    { text: "gamer", x: 150, y: -100, delay: 0 },
    { text: "visual storyteller", x: -180, y: 100, delay: 0 },
    { text: "clarity nerd 🤓☝️", x: 40, y: -190, delay: 0 },
    { text: "interaction designer", x: 80, y: 140, delay: 0 },
    { text: "san francisco native", x: -120, y: -150, delay: 0 },
    { text: "infj", x: -200, y: -80, delay: 0 },
    { text: "pokemon trainer", x: 180, y: 120, delay: 0 },
    { text: "art museum enthusiast", x: -80, y: -40, delay: 0 },
    { text: "night owl", x: 100, y: 60, delay: 0 },
  ];

  const handleInitialClick = () => {
    if (stage === 'initial') setStage('revealed');
  };

  const handleGenerate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (swapLocked || popping) return;
    // Once every tag is out, the same button pops them one by one (newest first) so the cloud can start over
    if (visibleBubbles.length >= orderedBubbles.length + randomBubblesPool.length) {
      setPopping(true);
      popTimerRef.current = window.setInterval(() => {
        setVisibleBubbles(prev => {
          if (prev.length <= 1) {
            if (popTimerRef.current) window.clearInterval(popTimerRef.current);
            popTimerRef.current = null;
            setPopping(false);
            return [];
          }
          return prev.slice(0, -1);
        });
      }, 220);
      return;
    }
    setStage('generating');
    const currentCount = visibleBubbles.length;
    if (currentCount < orderedBubbles.length) {
      setVisibleBubbles([...visibleBubbles, orderedBubbles[currentCount]]);
    } else {
      const available = randomBubblesPool.filter(
        b => !visibleBubbles.some(vb => vb.text === b.text)
      );
      if (available.length > 0) {
        const next = available[Math.floor(Math.random() * available.length)];
        setVisibleBubbles([...visibleBubbles, next]);
      }
    }
  };

  const allBubblesGenerated = visibleBubbles.length >= orderedBubbles.length + randomBubblesPool.length;

  // While tags pop away the button keeps showing replay, and it ignores clicks until the icon swap has finished
  const [popping, setPopping] = useState(false);
  const popTimerRef = useRef<number | null>(null);
  useEffect(() => () => { if (popTimerRef.current) window.clearInterval(popTimerRef.current); }, []);
  const showReplay = allBubblesGenerated || popping;
  const [swapLocked, setSwapLocked] = useState(false);
  useEffect(() => {
    if (stage === 'initial') return;
    setSwapLocked(true);
    const t = setTimeout(() => setSwapLocked(false), showReplay ? 1300 : 550);
    return () => clearTimeout(t);
  }, [showReplay]);

  // Fix for Safari: character uses two overlaid elements instead of backgroundImage transition
  // to prevent blinking on hover
  const showOverlay = stage !== 'initial' && isHoveringChar;

  return (
    <div
      className="relative w-full h-dvh bg-[#f0f0f0] overflow-hidden flex items-center justify-center cursor-default"
    >
      <PuddingCursor active={!isPopupOpen} />

      {/* Main Card */}
      <motion.div
        layout
        className="relative w-[95vw] sm:w-[90vw] max-w-[1829px] h-[95dvh] sm:h-[90dvh] max-h-[972px] bg-white rounded-[12px] sm:rounded-[20px] shadow-[0px_4px_27.1px_2px_rgba(200,200,200,0.12)] isolate" style={{ overflow: "clip" }} 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* First stop for the keyboard; only shows while it has the focus */}
        <button
          type="button"
          onClick={() => { const to = document.querySelector<HTMLElement>(isPopupOpen ? '[data-page-title]' : '[data-projects]'); to?.scrollIntoView({ block: isPopupOpen ? 'nearest' : 'center', behavior: 'instant' as ScrollBehavior }); quietFocus(to); }}
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:z-[60] focus-visible:top-[40px] focus-visible:left-[24px] focus-visible:px-[16px] focus-visible:py-[11px] rounded-[60px] border border-[#e5e5e5] bg-white font-['Work_Sans'] text-[#686868] text-[14px] tracking-wide focus-visible:outline-2 focus-visible:outline-[#767676]"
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
              className="absolute inset-x-0 top-0 z-50 pointer-events-none"
              onClick={(e) => e.stopPropagation()}
            >
              <Navigation activeTab={footerRevealed ? 'contact' : 'work'} onTabChange={handleTabChange} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Layer 1 — Scroll container with Safari touch scrolling fix */}
        <div
          ref={scrollContainerRef}
          className="relative z-10 h-full w-full overflow-y-auto scroll-smooth hide-scrollbar pointer-events-auto"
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
                <div className="relative bg-white min-h-[90vh] z-20">
                  <WorkSection isVisible={workSectionRevealed} onPopupChange={setIsPopupOpen} />
                </div>
                </main>

                {/* Footer: just the end of the page */}
                <div className="relative bg-white w-full h-[95dvh] sm:h-[90dvh] max-h-[972px]">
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
    </div>
  );
}
