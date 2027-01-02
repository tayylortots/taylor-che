import { motion, AnimatePresence, useMotionValue, useTransform, useMotionTemplate, useReducedMotion, easeInOut } from 'motion/react';
import { Reveal } from './Reveal';
import { ResultPanel, ResultHighlight, ResultIcon } from './ResultPanel';
import { useState, useRef, useEffect } from 'react';
import Maximize from "../../imports/Maximize2";
import Minimize from "../../imports/Minimize";
import heroImage from "../../assets/hero_task_switcher.webp";
import beforeImage from "../../assets/before_task_Switcher.webp";
import afterVideo from "../../assets/task_switcher_card.mp4";
import afterPoster from "../../assets/task_switcher_card_poster.webp";
import { DeviceShot, ROG, LAPTOP } from './DeviceShot';
import switcherImg from "../../assets/ts_switcher.webp";
import redditImg from "../../assets/ts_reddit_post.webp";
import similarImg from "../../assets/ts_similar.webp";

// Header breadcrumb
function Header() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-2 sm:gap-space-3 items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Redesign</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 675 1">
            <line stroke="var(--color-icon)" x2="675" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">ROG Xbox Ally</p>
    </div>
  );
}

// Hero image
function HeroImage() {
  return (
    <DeviceShot device={ROG} src={heroImage} alt="Xbox Ally Game Mode Task Switcher" width={1004} height={562} lazy={false} />
  );
}

// Overview + Outcome
function OverviewOutcome() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start justify-center relative w-full sm:flex-[1_0_0]">
        <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 items-start not-italic relative shrink-0 text-small md:text-body tracking-[0.42px] w-full">
          <p role="heading" aria-level={2} className="leading-heading relative shrink-0 text-text">Overview</p>
          <p className="leading-body relative shrink-0 text-text-muted w-full">As the first designer to bridge the Xbox and Windows teams, I drove product vision for how players switch apps on Windows handheld devices over 4 months. I audited the existing Task Switcher hands-on with a controller, then designed and iterated a controller-first experience and handed the full design spec to the Windows team. It closely informed what was ultimately shipped. A huge shoutout to Christian Valencia, senior designer who took ownership and brought it across the finish line.</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-5 sm:gap-space-6 items-start leading-heading not-italic relative shrink-0 text-small md:text-body tracking-[0.42px]">
        <div className="content-stretch flex flex-col gap-space-2 items-start relative shrink-0 w-[120px] sm:w-[140px] md:w-[160px]">
          <p className="relative shrink-0 text-text">Role</p>
          <p className="relative shrink-0 text-text-muted">Product Designer, Xbox × Windows</p>
        </div>
        <div className="content-stretch flex flex-col gap-space-2 items-start relative shrink-0">
          <p className="relative shrink-0 text-text">Year</p>
          <p className="relative shrink-0 text-text-muted">2025</p>
        </div>
      </div>
    </div>
  );
}

// Problem section
function Problem() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col sm:flex-row font-['Work_Sans'] gap-space-4 sm:gap-space-5 md:gap-space-6 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
        <div className="content-stretch flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4 items-start relative w-full sm:flex-[1_0_0]">
          <p className="leading-body relative shrink-0 text-text text-small md:text-body">The problem</p>
          <p role="heading" aria-level={2} className="leading-heading relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">Windows Task Switcher wasn't built for controller input.</p>
        </div>
        <p className="w-full sm:flex-[1_0_0] leading-body relative text-text-muted text-small md:text-body font-['Work_Sans'] not-italic tracking-[0.42px]">
          Windows Task Switcher was designed for a mouse, not a controller. On handheld devices, this meant the D-pad and buttons were completely non-functional in the switcher, leaving players no choice but to awkwardly tap and swipe on the screen to switch between apps. It's the equivalent of navigating your TV by touching it because half your remote's buttons stopped working!
        </p>
      </div>
      <DeviceShot device={LAPTOP} src={beforeImage} alt="Windows Task Switcher before redesign" width={1800} height={1011} />
    </div>
  );
}


const LABEL = "leading-body relative shrink-0 text-text text-small md:text-body";
const BIG = "leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap";
const BODY = "leading-body relative text-text-muted text-small md:text-body font-['Work_Sans'] not-italic tracking-[0.42px]";
const IMG = "block w-full h-auto rounded-sm sm:rounded-md ";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className={LABEL}>{label}</p>
      <p role="heading" aria-level={2} className={BIG}>{title}</p>
    </div>
  );
}

// Overview + summary as one group
function OverviewGroup() {
  return (
    <div className="flex flex-col gap-space-6 sm:gap-space-7 md:gap-space-8 w-full">
      <OverviewOutcome />
      <Summary />
    </div>
  );
}

// Three-line summary
function Summary() {
  const items = [
    { h: "The problem", t: "Windows' Task Switcher was built for a mouse. On handhelds, the D-pad and buttons did nothing in it." },
    { h: "What I did", t: "Audited it hands-on with a controller, benchmarked other devices, then designed and iterated a controller-first experience." },
    { h: "The result", lead: "Called \"a literal godsend\" by reviewers", t: "Shipped in the Xbox Full Screen Experience and has reached 800,000+ players." },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-space-4 sm:gap-x-space-5 gap-y-space-6 sm:gap-y-space-7 md:gap-y-space-8 w-full border-t border-border pt-space-4 sm:pt-space-5 font-['Work_Sans'] tracking-[0.42px]">
      {items.map((i) => i.h === "The result" ? (
          <ResultHighlight key={i.h} icon={<ResultIcon />} h={i.h} lead={(i as any).lead} t={i.t} />
        ) : (
        <div key={i.h} className="flex flex-col gap-space-2">
          <p role="heading" aria-level={3} className={LABEL}>{i.h}</p>
          <p className={BODY}>{i.t}</p>
        </div>
      ))}
    </div>
  );
}

// My role
function MyRole() {
  const mine = [
    "Audited the Windows Task Switcher on handheld hardware, with a controller",
    "Documented three gaps and gathered real user complaints",
    "Benchmarked Apple, Nintendo Switch and Steam Deck",
    "Designed and iterated the controller-first concept",
    "Handed off the full design spec for development, with the reasoning behind where each component sits and why",
  ];
  const theirs = [
    "Windows team built the production experience, with Christian Valencia as design owner",
    "Shaped the design to fit Windows' design language",
    "Final visuals, edge cases and launch decisions",
  ];
  const List = ({ title, items }: { title: string; items: string[] }) => (
    <div className="flex flex-col gap-space-3 font-['Work_Sans'] tracking-[0.42px] flex-1 min-w-0">
      <p role="heading" aria-level={3} className={LABEL}>{title}</p>
      <ul className="flex flex-col gap-space-2 list-disc pl-space-4">
        {items.map((t) => <li key={t} className={BODY}>{t}</li>)}
      </ul>
    </div>
  );
  return (
    <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">
      <Head label="My role" title="I owned the audit and the design direction. The Windows team built and shipped it." />
      <div className="bg-surface-subtle rounded-sm sm:rounded-md p-space-4 md:p-space-5 flex flex-col sm:flex-row gap-space-5 sm:gap-space-6">
        <List title="What I did" items={mine} />
        <List title="What the Windows team did" items={theirs} />
      </div>
    </div>
  );
}

// Audit
function Audit() {
  const steps = [
    { b: "Audit", s: "Hands-on, controller in hand" },
    { b: "Benchmark", s: "Other handheld and console UIs" },
    { b: "Iterate", s: "Concepts and prototypes" },
    { b: "Hand off", s: "Full design spec to Windows" },
  ];
  return (
    <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">
      <Head label="The audit" title="I used the Task Switcher on a handheld, with a controller, and mapped where it broke." />
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-border font-['Work_Sans'] tracking-[0.42px]">
        {steps.map((st) => (
          <div key={st.b} className="pt-space-4 pr-space-4 flex flex-col gap-space-1">
            <p className={LABEL}>{st.b}</p>
            <p className="text-text-muted text-caption leading-body">{st.s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Gaps: the screenshot zooms into each problem area as the page scrolls
const GAPS = [
  {
    title: "Small UI & no controller support",
    body: "Users couldn't navigate the UI with the device's built-in controls.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-full" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12a3 3 0 0 1 3 3.2l-.6 4.6a2.2 2.2 0 0 1-3.9 1.1L15 15H9l-1.5 1.9a2.2 2.2 0 0 1-3.9-1.1L3 11.200A3 3 0 0 1 6 8z"/><path d="M8 10.500v2M7 11.500h2"/><circle cx="16" cy="11" r=".6"/></svg>
    ),
  },
  {
    title: "No way to close apps",
    body: "The Windows tabs don't have a way to close the apps with the current UI and built-in controls.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-full" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    ),
  },
  {
    title: "Not gaming-context oriented",
    body: "Windows is multipurpose and doesn't guide users to gaming experiences on handhelds. Gaming handhelds run the same version of Windows seen on PCs and desktops.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-full" fill="currentColor"><path d="M4 4h7.2v7.2H4zM12.800 4H20v7.2h-7.200zM4 12.800h7.200V20H4zM12.800 12.800H20V20h-7.200z"/></svg>
    ),
  },
];

function GapCard({ gap, index }: { gap: typeof GAPS[number]; index: number }) {
  return (
    <div className="bg-[#14161c] text-white rounded-sm sm:rounded-md p-space-4 sm:p-space-5 flex flex-col gap-space-2 sm:gap-space-4 w-full font-['Work_Sans'] tracking-[0.2px]">
      <div className="flex items-center gap-space-3 sm:gap-space-4">
        <div className="size-[34px] sm:size-[44px] shrink-0 rounded-sm bg-bg/10 border border-white/15 p-space-2 text-white">{gap.icon}</div>
        <div className="flex flex-col">
          <p className="text-caption text-white/55 tracking-[0.42px]">Gap {index + 1} of {GAPS.length}</p>
          <p role="heading" aria-level={3} className="text-small sm:text-lead md:text-title leading-heading">{gap.title}</p>
        </div>
      </div>
      <p className="text-caption sm:text-small leading-body text-white/70">{gap.body}</p>
    </div>
  );
}

function Gaps() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const p = useMotionValue(0);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let sp: HTMLElement | Window = window;
    let n: HTMLElement | null = el.parentElement;
    while (n) {
      const o = getComputedStyle(n).overflowY;
      if (o === 'auto' || o === 'scroll') { sp = n; break; }
      n = n.parentElement;
    }
    const update = () => {
      const isWin = sp === window;
      const h = isWin ? window.innerHeight : (sp as HTMLElement).clientHeight;
      const top = isWin ? 0 : (sp as HTMLElement).getBoundingClientRect().top;
      setVh((prev) => (Math.abs(prev - h) > 1 ? h : prev));
      const r = el.getBoundingClientRect();
      const total = r.height - h;
      p.set(total > 0 ? Math.min(1, Math.max(0, (top - r.top) / total)) : 0);
    };
    // Snap: when scrolling stops partway through a move, finish it in the direction you were heading,
    // so the screenshot always rests on a clear view (overview, tabs, close control, taskbar) and never mid-zoom.
    const STOPS = [0, 0.3, 0.55, 0.72]; // rest views; past the last one nothing moves, so scrolling on is free
    let last = p.get(), dir = 0, idle = 0, anim = 0, animating = false;
    const cancelAnim = () => { if (animating) { cancelAnimationFrame(anim); animating = false; } };
    const settle = () => {
      const cur = p.get();
      if (cur >= STOPS[STOPS.length - 1] - 0.004) return;
      let target = dir >= 0 ? STOPS.find((v) => v >= cur - 0.004) : [...STOPS].reverse().find((v) => v <= cur + 0.004);
      if (target === undefined) return;
      if (Math.abs(target - cur) < 0.004) return;
      const h = sp === window ? window.innerHeight : (sp as HTMLElement).clientHeight;
      const total = el.getBoundingClientRect().height - h;
      if (total <= 0) return;
      const from = sp === window ? window.scrollY : (sp as HTMLElement).scrollTop;
      const to = from + (target - cur) * total;
      const t0 = performance.now(), dur = 380;
      const node = sp === window ? null : (sp as HTMLElement);
      if (node) node.style.scrollBehavior = 'auto';
      animating = true;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const y = from + (to - from) * e;
        if (node) node.scrollTop = y; else window.scrollTo(0, y);
        if (t < 1) anim = requestAnimationFrame(step); else { animating = false; if (node) node.style.scrollBehavior = ''; }
      };
      anim = requestAnimationFrame(step);
    };
    const onScroll = () => {
      update();
      const cur = p.get();
      if (!animating) {
        if (Math.abs(cur - last) > 0.0005) dir = cur > last ? 1 : -1;
        clearTimeout(idle);
        idle = window.setTimeout(settle, 140);
      }
      last = cur;
    };
    const stop = () => { clearTimeout(idle); cancelAnim(); const n2 = sp === window ? null : (sp as HTMLElement); if (n2) n2.style.scrollBehavior = ''; };
    update();
    sp.addEventListener('scroll', onScroll, { passive: true });
    sp.addEventListener('wheel', stop, { passive: true });
    sp.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    window.addEventListener('resize', update);
    return () => {
      clearTimeout(idle); cancelAnim();
      sp.removeEventListener('scroll', onScroll); sp.removeEventListener('wheel', stop); sp.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop); window.removeEventListener('resize', update);
    };
  }, [reduce, p]);

  // Camera path (image fractions): overview, tabs, close control, taskbar and desktops
  const K = [0, 0.1, 0.22, 0.36, 0.46, 0.6, 0.7, 1];
  const opt = { ease: easeInOut };
  const sc = useTransform(p, K, [1, 1, 1.35, 1.35, 2.4, 2.4, 2, 2], opt);
  const tx = useTransform(p, K, [0, 0, -17.5, -17.5, -82, -82, -50, -50], opt);
  const ty = useTransform(p, K, [0, 0, -8, -8, 0, 0, -100, -100], opt);
  const transform = useMotionTemplate`translate(${tx}%, ${ty}%) scale(${sc})`;
  const hint = useTransform(p, [0, 0.08, 0.14], [1, 1, 0]);
  const c0 = useTransform(p, [0.14, 0.22, 0.38, 0.44], [0, 1, 1, 0]);
  const c1 = useTransform(p, [0.4, 0.48, 0.62, 0.68], [0, 1, 1, 0]);
  const c2 = useTransform(p, [0.64, 0.72, 1, 1], [0, 1, 1, 1]);
  const ring = useTransform(p, [0.42, 0.5, 0.62, 0.68], [0, 1, 1, 0]);
  const cards = [c0, c1, c2];
  const fill = [
    useTransform(p, [0.14, 0.22], [0, 1]),
    useTransform(p, [0.4, 0.48], [0, 1]),
    useTransform(p, [0.64, 0.72], [0, 1]),
  ];

  const maxW = Math.max(300, Math.min(900, vh * 0.5 * (ROG.w / ROG.h) + 64));

  if (reduce) {
    return (
      <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">
        <Head label="What I found" title="Three gaps that made it feel like a desktop on a small screen." />
        <DeviceShot device={ROG} src={switcherImg} alt="The existing Windows Task Switcher: open tasks on top, virtual desktops and taskbar below" width={1305} height={731} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-3 sm:gap-space-4 md:gap-space-5">
          {GAPS.map((g, i) => <GapCard key={g.title} gap={g} index={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative w-full" style={{ height: vh * 4.4 }}>
      <div className="sticky top-0 flex flex-col items-center justify-center gap-space-4 sm:gap-space-5 w-full" style={{ height: vh }}>
        <div className="w-full flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4 font-['Work_Sans'] tracking-[0.42px]">
          <p className={LABEL}>What I found</p>
          <p role="heading" aria-level={2} className="leading-heading text-text-muted md:text-text-soft text-lead sm:text-title ">Three gaps that made it feel like a desktop on a small screen.</p>
        </div>
        <div className="relative w-full rounded-sm sm:rounded-md bg-surface p-space-3 sm:p-space-5 md:p-space-6 box-border" style={{ maxWidth: maxW }}>
          <div className="relative w-full" style={{ aspectRatio: `${ROG.w} / ${ROG.h}` }}>
            {/* Screen window: the zoom happens inside the ROG Ally's screen */}
            <div
              className="absolute overflow-hidden"
              style={{
                left: `${((ROG.screen.x - 2) / ROG.w) * 100}%`,
                top: `${((ROG.screen.y - 2) / ROG.h) * 100}%`,
                width: `${((ROG.screen.w + 4) / ROG.w) * 100}%`,
                height: `${((ROG.screen.h + 4) / ROG.h) * 100}%`,
              }}
            >
              <motion.div className="absolute inset-0" style={{ transform, transformOrigin: '0 0', willChange: 'transform' }}>
                <img src={switcherImg} alt="The existing Windows Task Switcher: open tasks on top, virtual desktops and taskbar below" className="block w-full h-full object-cover" draggable={false} />
                <motion.div
                  aria-hidden
                  className="absolute rounded-full border-[#ff4d4d]"
                  style={{ left: '48.6%', top: '10.9%', width: '2.4%', aspectRatio: '1', translate: '-50% -50%', borderWidth: 2, opacity: ring }}
                />
              </motion.div>
            </div>
            <img src={ROG.frame} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none select-none" draggable={false} />
          </div>
        </div>
        <div className="relative w-full" style={{ maxWidth: maxW, minHeight: 150 }}>
          <motion.p style={{ opacity: hint }} className="absolute inset-0 font-['Work_Sans'] text-caption sm:text-small text-text-muted tracking-[0.42px]">The previous Windows Task Switcher on a handheld. Keep scrolling.</motion.p>
          {GAPS.map((g, i) => (
            <motion.div key={g.title} className="absolute inset-x-0 top-0" style={{ opacity: cards[i] }}>
              <GapCard gap={g} index={i} />
            </motion.div>
          ))}
        </div>
        <div className="flex gap-space-2 w-full" style={{ maxWidth: maxW }} aria-hidden>
          {fill.map((f, i) => (
            <div key={i} className="h-[3px] flex-1 rounded-full bg-border overflow-hidden">
              <motion.div className="h-full bg-text-soft origin-left" style={{ scaleX: f }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Players' voice
function UserVoice() {
  return (
    <div className="flex flex-col sm:flex-row gap-space-5 sm:gap-space-6 items-start sm:items-center w-full font-['Work_Sans'] tracking-[0.42px]">
      <div className="flex flex-col gap-space-2 sm:gap-space-4 sm:flex-1 min-w-0">
        <p className={LABEL}>In the wild</p>
        <p role="heading" aria-level={2} className="leading-heading text-text-muted md:text-text-soft text-lead sm:text-title ">Players were noticing too.</p>
        <p className={BODY}>A new handheld owner spent an hour troubleshooting virtual desktops that popped up whenever they tapped the screen.</p>
        <blockquote className="border-l-2 border-border pl-space-4 mt-space-1 flex flex-col gap-space-2">
          <p className="leading-body text-text text-small sm:text-body md:text-lead">"I don't need and have never needed virtual desktop on a gaming handheld."</p>
          <p className="text-text-muted text-caption ">Reddit post, r/MSIClaw</p>
        </blockquote>
      </div>
      <div className="w-full sm:flex-1 min-w-0">
        <img src={redditImg} alt="Reddit post on r/MSIClaw titled Tapping on screen or taskbar brings up virtual desktop selection, with a video of a handheld screen and the owner's description of the problem" className={`${IMG} w-full sm:max-w-[420px] sm:ml-auto border border-border`} loading="lazy" />
      </div>
    </div>
  );
}

// Benchmark
function Benchmark() {
  return (
    <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">
      <Head label="Benchmark" title="I looked at how other devices handle switching." />
      <img src={similarImg} alt="Apple, Nintendo Switch and Steam Deck interfaces" className={IMG} loading="lazy" />
      <p className={`${BODY} w-full`}>I studied how players move through these spaces: how controller button guides tell them where to go, which interactions they expect when opening and closing apps, and which details they're used to seeing, like small app icons, titles and large preview images.</p>
    </div>
  );
}

// Iteration + learnings
function Iteration() {
  const steps = [
    { h: "Explored", t: "Concepts for moving through open apps with a controller, so switching felt like part of the game." },
    { h: "Balanced", t: "Worked with the Windows team to blend a gaming feel with Windows desktop UX." },
    { h: "Handed off", t: "A full design spec with the reasoning behind each component, so they could build it." },
  ];
  const learn = [
    { h: "Teach new actions through familiar buttons", t: "Button guides and contextual cues show players what they can do." },
    { h: "Clarify task switching", t: "Make clear what it does and how it differs from desktop concepts." },
    { h: "Bring games into focus", t: "Larger app thumbnails for a more immersive, handheld-first feel." },
    { h: "Make navigation controller-first", t: "Controller navigation throughout, with a clear focus state." },
  ];
  return (
    <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">
      <Head label="Iteration" title="From first concept to something that fits Windows." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full font-['Work_Sans'] tracking-[0.42px]">
        {steps.map((st) => (
          <div key={st.h} className="flex flex-col gap-space-2 border-t border-border pt-space-4 ">
            <p role="heading" aria-level={3} className="leading-heading text-text text-small sm:text-body">{st.h}</p>
            <p className={BODY}>{st.t}</p>
          </div>
        ))}
      </div>
      <p role="heading" aria-level={2} className={`${LABEL} font-['Work_Sans'] tracking-[0.42px]`}>Learnings from auditing and iterating</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full font-['Work_Sans'] tracking-[0.42px]">
        {learn.map((l) => (
          <div key={l.h} className="flex flex-col gap-space-2 bg-surface-subtle rounded-sm sm:rounded-md p-space-4 md:p-space-5">
            <p role="heading" aria-level={3} className="leading-heading text-text text-small sm:text-body">{l.h}</p>
            <p className={BODY}>{l.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Solution section
function Solution() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
        <p className="leading-body relative shrink-0 text-text text-small md:text-body">The solution</p>
        <p role="heading" aria-level={2} className="leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap">An experience that truly feels like a gaming experience</p>
        <p className="leading-body min-w-full relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Two things guided the design: making controller button mappings visible and intuitive, and keeping the experience uncluttered, surfacing a few options at a time rather than dumping a full desktop interface onto a small screen.</p>
      </div>
      <div className="flex flex-col gap-space-2 w-full">
        <DeviceShot device={ROG} src={afterVideo} poster={afterPoster} video alt="Xbox Ally Task Switcher redesign" width={1004} height={562} />
        <a
          href="https://www.youtube.com/watch?v=uvqOIDtKuGM"
          target="_blank"
          rel="noopener noreferrer"
          className="font-['Work_Sans'] text-text-muted text-caption not-italic tracking-[0.42px] hover:opacity-70 transition-opacity"
        >
          YouTube review and clip ↗
        </a>
      </div>
    </div>
  );
}

// Considerations section — styled like "A surprise constraint"
function Considerations() {
  return (
    <div className="bg-surface-subtle min-h-[180px] sm:min-h-[240px] md:min-h-[300px] overflow-clip relative rounded-sm sm:rounded-md shrink-0 w-full p-space-4 md:p-space-5">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic tracking-[0.42px] whitespace-pre-wrap">
        <p role="heading" aria-level={2} className="leading-body relative shrink-0 text-text text-small md:text-body w-full">Considerations</p>
        <p className="leading-heading relative text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">
          Three things shaped the design: supporting multiple input methods (controller, touch, and mouse), designing for handheld screen constraints without breaking the desktop experience, and navigating the technical and organizational realities of collaborating across two separate teams.
        </p>
      </div>
    </div>
  );
}

// Press link row
function PressLink({ outlet, title, snippet, url }: { outlet: string; title: string; snippet: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full"
    >
      <div className="flex flex-col gap-space-2 w-full py-space-4 border-b border-border group-hover:opacity-70 transition-opacity">
        <div className="flex items-center justify-between w-full">
          <p className="font-['Work_Sans'] text-text text-caption md:text-small not-italic tracking-[0.42px]">{outlet}</p>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-text-muted shrink-0">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="font-['Work_Sans'] text-text-muted text-small md:text-lead not-italic leading-body ">{title}</p>
        <p className="font-['Work_Sans'] text-text-muted text-caption md:text-small not-italic leading-body ">{snippet}</p>
      </div>
    </a>
  );
}

// Impact section
function Impact() {
  const pressLinks = [
    {
      outlet: "DayOne",
      title: "Xbox's Handheld Mode Available on Any Current Windows Handheld",
      snippet: "Called the task switcher \"a literal godsend, allowing you to close out of unneeded games or applications with a press of the X button.\"",
      url: "https://playday.one/2025/09/18/xbox-handheld-mode-available-to-install-on-any-current-windows-handheld/"
    },
    {
      outlet: "TechRadar",
      title: "This new feature is something I've wanted for years on Windows 11",
      snippet: "Praised the controller-based task switcher as something PC gamers have needed for years.",
      url: "https://tech.yahoo.com/gaming/articles/ive-moved-microsofts-xbox-controllers-000000615.html"
    },
    {
      outlet: "Notebookcheck",
      title: "ROG Xbox Ally Full Screen Experience — Task Switcher Deep Dive",
      snippet: "Highlighted the task switcher as one of two standout features of the new Xbox handheld experience.",
      url: "https://www.notebookcheck.net/Potentially-annoying-ROG-Xbox-Ally-full-screen-experience-requires-restart-for-optimizations-after-switching-from-Windows-desktop.1093126.0.html"
    },
    {
      outlet: "Windows Latest",
      title: "Microsoft built a bloat-free, optimized Windows 11 UI for handheld gaming",
      snippet: "Noted the old task switcher \"is made for a mouse,\" the same problem the redesign set out to fix.",
      url: "https://www.windowslatest.com/2025/06/09/microsoft-built-a-bloat-free-optimized-windows-11-ui-for-handheld-gaming/"
    },
    {
      outlet: "TechRadar",
      title: "The Full Screen Experience is moving from handhelds to Windows 11 PCs",
      snippet: "Covered the expansion of the feature — including the task switcher — to all Windows 11 devices.",
      url: "https://tech.yahoo.com/gaming/articles/full-screen-experience-enables-easier-183000105.html"
    },
    {
      outlet: "Xbox Wire",
      title: "Full Screen Experience Available for Xbox Insiders",
      snippet: "Official Xbox announcement calling the Task Switcher \"powerful\" and central to the experience.",
      url: "https://news.xbox.com/en-us/2025/11/21/the-full-screen-experience-is-available-for-xbox-insiders-starting-today/"
    },
  ];

  return (
    <div className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-start relative shrink-0 w-full">
      <ResultPanel
        plain
        label="The impact"
        title="Reception from online"
        body={[`The redesigned Task Switcher shipped as a flagship feature of the Xbox Full Screen Experience, receiving widespread praise from reviewers. Outlets called it "a literal godsend" for handheld gaming, and the feature has since expanded beyond the ROG Xbox Ally to all Windows 11 PCs and handhelds, reaching 800,000+ players. The long-press task switcher interaction also influenced how Xbox controllers work on Windows 11 broadly, rolling out to all controller users system-wide.`]}
      />
      {/* Press links */}
      <div className="w-full border-t border-border">
        {pressLinks.map((link, i) => (
          <PressLink key={i} {...link} />
        ))}
      </div>
    </div>
  );
}

interface GameModeTaskSwitcherPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

export function GameModeTaskSwitcherPopup({ isOpen, onClose, inline = false }: GameModeTaskSwitcherPopupProps) {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    const handleScroll = () => {
      if (scrollContainer.scrollTop > 20 && !hasScrolled) setHasScrolled(true);
      else if (scrollContainer.scrollTop <= 20 && hasScrolled) setHasScrolled(false);
    };
    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  useEffect(() => {
    if (inline) return;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) mainScrollContainer.style.overflow = 'hidden';
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) customScrollbar.style.display = 'none';
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) generateButton.style.display = 'none';
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) scrollIndicator.style.display = 'none';
    } else {
      document.body.style.overflow = '';
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) mainScrollContainer.style.overflow = '';
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) customScrollbar.style.display = '';
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) generateButton.style.display = '';
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) scrollIndicator.style.display = '';
    }
    return () => {
      document.body.style.overflow = '';
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) mainScrollContainer.style.overflow = '';
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) customScrollbar.style.display = '';
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) generateButton.style.display = '';
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) scrollIndicator.style.display = '';
    };
  }, [isOpen]);

  // Page mode: render the case study directly inside the page (no modal)
  if (inline) {
    if (!isOpen) return null;
    return (
      <motion.div
        className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end w-full max-w-[900px] mx-auto pb-space-6 md:pb-space-7"
      >
<Reveal><Header /></Reveal>

                <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading min-w-full not-italic relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Making Task Switcher a full-screen experience</p>

                <Reveal><HeroImage /></Reveal>

                <div className="content-stretch flex flex-col tracking-[0.42px] gap-space-section items-start relative shrink-0 w-full">
                  <Reveal><OverviewGroup /></Reveal>
                  <Reveal><MyRole /></Reveal>
                  <Reveal><Problem /></Reveal>
                  <Reveal><Audit /></Reveal>
                  <Gaps />
                  <Reveal><UserVoice /></Reveal>
                  <Reveal><Benchmark /></Reveal>
                  <Reveal><Iteration /></Reveal>
                  <Reveal><Solution /></Reveal>
                  <Reveal><Considerations /></Reveal>
                  <Reveal><Impact /></Reveal>
                </div>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`fixed z-[100] bg-bg shadow-[0px_4px_27.1px_0px_rgba(200,200,200,0.08)] overflow-hidden
              ${isExpanded
                ? 'inset-0 m-0'
                : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88vw] sm:w-[88vw] md:w-[85vw] max-w-[900px] h-[75vh] sm:h-[92vh] md:h-[85vh] rounded-sm sm:rounded-md md:rounded-md lg:rounded-md'
              }`}
          >
            <div
              ref={scrollContainerRef}
              className="h-full overflow-auto scrollbar-thin"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(0,0,0,0.22) transparent' }}
            >
              <style>{`
                .scrollbar-thin::-webkit-scrollbar { width: 8px; }
                .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
                .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(0,0,0,${hasScrolled ? '0.22' : '0'}); border-radius: 10px; transition: background 0.3s ease; }
                .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.3); }
              `}</style>

              <div className={`content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end pb-space-6 md:pb-space-7 pt-space-8 relative ${
                isExpanded ? 'px-space-5 sm:px-space-8 lg:px-space-section' : 'px-space-4 sm:px-space-7 md:px-space-8'
              }`}>

                <Header />

                <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading min-w-full not-italic relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Making Task Switcher a full-screen experience</p>

                <HeroImage />

                <div className="content-stretch flex flex-col tracking-[0.42px] gap-space-section items-start relative shrink-0 w-full">
                  <OverviewGroup />
                  <MyRole />
                  <Problem />
                  <Audit />
                  <Gaps />
                  <UserVoice />
                  <Benchmark />
                  <Iteration />
                  <Solution />
                  <Considerations />
                  <Impact />
                </div>

                {/* Expand/Minimize button */}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="absolute left-[24px] sm:left-[40px] md:left-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity"
                  aria-label={isExpanded ? "Minimize" : "Expand fullscreen"}
                >
                  {isExpanded ? <Minimize /> : <Maximize />}
                </button>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute right-[24px] sm:right-[40px] md:right-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity"
                  aria-label="Close popup"
                >
                  <div className="relative size-full">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <rect fill="var(--color-surface-strong)" height="24" rx="12" width="24" />
                        <path d="M17 7L7 17" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        <path d="M7 7L17 17" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </g>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
