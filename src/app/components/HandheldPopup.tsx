import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Reveal } from './Reveal';
import { ResultPanel, ResultHighlight } from './ResultPanel';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from "../../imports/svg-8dvhuk7ghz";
import imgHandheldCompatibilityGif from "figma:asset/a0bd4d9bfd5b68d04c56e87ed54843c28e9d1ecf.gif";
import { DeviceShot, ROG } from './DeviceShot';
import { useEffect, useState } from 'react';
import optPage from "../../assets/hc_optimized_page.webp";
import optModal from "../../assets/hc_optimized_modal.webp";
import mostlyPage from "../../assets/hc_mostly_page.webp";
import mostlyModal from "../../assets/hc_mostly_modal.webp";
import unsPage from "../../assets/hc_unsupported_page.webp";
import unsModal from "../../assets/hc_unsupported_modal.webp";
import { Gauge, ShieldCheck, Compass, Gamepad2, Settings2, BadgeCheck, PanelRight, MessageSquare, Library, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const LABEL = "leading-body relative shrink-0 text-text text-small md:text-body font-['Work_Sans'] tracking-[0.42px]";
const BIG = "leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap";
const BODY = "leading-body relative text-text-muted text-small md:text-body font-['Work_Sans'] not-italic tracking-[0.42px]";
const PANEL = "bg-surface-subtle rounded-sm sm:rounded-md ";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className={LABEL}>{label}</p>
      <p role="heading" aria-level={2} className={BIG}>{title}</p>
    </div>
  );
}

function Icon({ icon: I, tone = 'light' }: { icon: LucideIcon; tone?: 'light' | 'white' }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-sm size-[34px] sm:size-[40px] ${tone === 'white' ? 'bg-bg' : 'bg-surface-strong'} text-text-soft`}>
      <I className="size-[17px] sm:size-[20px]" strokeWidth={1.5} />
    </span>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">{children}</div>;
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-2 sm:gap-space-3 items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Shipped</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 681 1">
            <line stroke="var(--color-icon)" x2="681" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Handheld Compatibility Program</p>
    </div>
  );
}

function ExternalLink() {
  return (
    <a 
      href="https://www.xbox.com/en-US/handhelds/handheld-compatibility"
      target="_blank"
      rel="noopener noreferrer"
      className="relative shrink-0 size-[24px] cursor-pointer hover:opacity-70 transition-opacity" 
      data-name="external-link"
      aria-label="View the Handheld Compatibility page on xbox.com (opens in a new tab)"
    >
      <svg aria-hidden="true" className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p1f4c3d00} stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15 3H21V9" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 14L21 3" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </a>
  );
}


// ---- Case study content ----
function OverviewGroup() {
  const items: { icon: LucideIcon; h: string; t: string; lead?: string }[] = [
    { icon: Gauge, h: "The problem", t: "Players had to guess whether a game would work on handheld." },
    { icon: Compass, h: "What I did", t: "Designed the ratings, icons, modal and details panel in the Xbox app." },
    { icon: BadgeCheck, h: "The result", lead: "800,000+ players, 1,000+ games", t: "Players can tell whether a game will work on handheld before they play it." },
  ];
  return (
    <div className="flex flex-col gap-space-6 sm:gap-space-7 md:gap-space-8 w-full">
      <div className="content-stretch flex flex-col sm:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
        <div className="flex flex-col gap-space-2 items-start w-full sm:flex-[1_0_0]">
          <p role="heading" aria-level={2} className={LABEL}>Overview</p>
          <p className={`${BODY} w-full`}>I designed how handheld compatibility shows up in the Xbox app: the ratings and icons, a quick modal, and a details panel. Players can tell whether a game will work before they play it.</p>
        </div>
        <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-5 sm:gap-space-6 items-start leading-heading not-italic relative shrink-0 text-small md:text-body tracking-[0.42px]">
          <div className="flex flex-col gap-space-2 items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Role</p>
            <p className="text-text-muted">Product Designer, Xbox</p>
          </div>
          <div className="flex flex-col gap-space-2 items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Where</p>
            <p className="text-text-muted">Xbox app, on handhelds</p>
          </div>
          <div className="flex flex-col gap-space-2 items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Year</p>
            <p className="text-text-muted">2025</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-space-4 sm:gap-x-space-5 gap-y-space-6 sm:gap-y-space-7 md:gap-y-space-8 w-full border-t border-border pt-space-4 sm:pt-space-5 font-['Work_Sans'] tracking-[0.42px]">
        {items.map((i) => i.h === "The result" ? (
          <ResultHighlight key={i.h} icon={<Icon icon={i.icon} />} h={i.h} lead={(i as any).lead} t={i.t} />
        ) : (
          <div key={i.h} className="flex sm:flex-col gap-space-3 sm:gap-space-4 items-start">
            <Icon icon={i.icon} />
            <div className="flex flex-col gap-space-1">
              <p role="heading" aria-level={3} className={LABEL}>{i.h}</p>
              <p className={BODY}>{i.t}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Problem() {
  return (
    <Section>
      <Head label="The problem" title="Removing the guesswork from handheld gaming." />
      <p className={`${BODY} w-full`}>Players were spending time working out whether a game would run well on their handheld, instead of playing it. The program created a way to evaluate compatibility. The design question was how to share that technical information so it feels simple, trustworthy and actionable.</p>
    </Section>
  );
}

function Challenge() {
  const cases: { icon: LucideIcon; t: string }[] = [
    { icon: Gamepad2, t: "Built for handheld controls, but weaker on some hardware." },
    { icon: Settings2, t: "Technically playable, but needs extra setup." },
  ];
  const questions = ["What matters most?", "Which signal wins when they conflict?", "When does a player need more context?"];
  return (
    <Section>
      <Head label="The challenge" title="Compatibility isn't a yes or no." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full">
        {cases.map((c) => (
          <div key={c.t} className={`${PANEL} p-space-4 md:p-space-5 flex items-center gap-space-4`}>
            <Icon icon={c.icon} tone="white" />
            <p className="font-['Work_Sans'] text-text text-small md:text-body leading-body tracking-[0.42px]">{c.t}</p>
          </div>
        ))}
      </div>
      <p className={`${BODY} w-full`}>On a small handheld screen, I couldn't show everything. I had to decide:</p>
      <div className="flex flex-wrap gap-space-2 w-full">
        {questions.map((q) => (
          <span key={q} className="font-['Work_Sans'] text-text-muted text-caption sm:text-small tracking-[0.42px] border border-border rounded-full px-space-4 py-space-2">{q}</span>
        ))}
      </div>
    </Section>
  );
}

function Design() {
  const parts: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: ShieldCheck, h: "Ratings and icons", t: "A clear read while players browse, evaluate and choose games." },
    { icon: MessageSquare, h: "The modal", t: "A quick summary right at the moment of decision." },
    { icon: PanelRight, h: "The details panel", t: "Extra context, only when a player wants it." },
  ];
  return (
    <Section>
      <Head label="What I designed" title="Technical detail, kept simple." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full">
        {parts.map((p) => (
          <div key={p.h} className={`${PANEL} p-space-4 md:p-space-5 flex flex-col gap-space-4 sm:gap-space-5`}>
            <Icon icon={p.icon} tone="white" />
            <div className="flex flex-col gap-space-1 font-['Work_Sans'] tracking-[0.42px]">
              <p role="heading" aria-level={3} className="text-text text-small sm:text-body md:text-lead leading-heading">{p.h}</p>
              <p className="text-text-muted text-caption md:text-small leading-body">{p.t}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}


// The three rating states, each shown on the handheld, with the page and the details modal
type StateKey = 'optimized' | 'mostly' | 'unsupported';
const STATES: { key: StateKey; label: string; dot: string; note: string; page: string; modal?: string }[] = [
  { key: 'optimized', label: 'Handheld optimized', dot: '#2e9e5b', note: 'Passes every handheld check, with no setup needed.', page: optPage, modal: optModal },
  { key: 'mostly', label: 'Mostly compatible', dot: '#3b82c4', note: 'Works, with a few usability issues players should know about.', page: mostlyPage, modal: mostlyModal },
  { key: 'unsupported', label: 'Unsupported', dot: '#8a8a8a', note: 'Some or all of the game does not function on handheld.', page: unsPage, modal: unsModal },
];

function RatingStates() {
  const [key, setKey] = useState<StateKey>('optimized');
  const [view, setView] = useState<'page' | 'modal'>('page');
  const cur = STATES.find((x) => x.key === key)!;
  const activeView = view === 'modal' && cur.modal ? 'modal' : 'page';
  const { frame, w, h, screen } = ROG;
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  const pill = (active: boolean) => `font-['Work_Sans'] text-caption sm:text-small tracking-[0.42px] rounded-full px-space-3 sm:px-space-4 py-space-2 border transition-colors cursor-pointer flex items-center gap-space-2 ${active ? 'bg-text border-text text-white' : 'bg-transparent border-border-strong text-text-muted hover:border-[#bdbdbd]'}`;
  return (
    <Section>
      <Head label="The ratings" title="Three ratings, one consistent pattern." />
      <div className="flex flex-wrap gap-space-2" role="tablist" aria-label="Compatibility rating">
        {STATES.map((st) => (
          <button key={st.key} role="tab" aria-selected={key === st.key} onClick={() => { setKey(st.key); setView('page'); }} className={pill(key === st.key)}>
            <span aria-hidden className="size-[8px] rounded-full" style={{ background: st.dot }} />
            {st.label}
          </button>
        ))}
      </div>
      <div className="relative w-full rounded-sm sm:rounded-md bg-surface p-space-4 sm:p-space-5 md:p-space-7 box-border">
        <div className="relative w-full mx-auto max-w-[760px]" style={{ aspectRatio: `${w} / ${h}` }}>
          <div
            className="absolute bg-black overflow-hidden"
            style={{ left: pct(screen.x - pad, w), top: pct(screen.y - pad, h), width: pct(screen.w + pad * 2, w), height: pct(screen.h + pad * 2, h) }}
          >
            {STATES.flatMap((st) => [{ id: `${st.key}-page`, alt: `A game's page in the Xbox app, rated ${st.label}`, src: st.page, on: key === st.key && activeView === 'page' }, ...(st.modal ? [{ id: `${st.key}-modal`, alt: `The details panel for a game rated ${st.label}`, src: st.modal, on: key === st.key && activeView === 'modal' }] : [])]).map((im) => (
              <img key={im.id} src={im.src} alt={im.on ? im.alt : ''} aria-hidden={!im.on || undefined} loading="lazy" decoding="async" className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 motion-reduce:transition-none ${im.on ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </div>
          <img src={frame} alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-3 w-full">
        <p className={BODY}>{cur.note}</p>
        {cur.modal && (
          <div className="flex gap-space-1 p-space-1 rounded-full bg-surface-strong self-start sm:self-auto shrink-0">
            {(['page', 'modal'] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={`font-['Work_Sans'] text-caption tracking-[0.42px] rounded-full px-space-4 py-space-2 cursor-pointer transition-colors ${activeView === v ? 'bg-bg text-text shadow-sm' : 'text-text'}`}>
                {v === 'page' ? 'On the page' : 'Details'}
              </button>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}


function Collaboration() {
  const partners = [
    { icon: Compass, who: "Engineering", t: "Built the indicators and player-facing experiences, and integrated certification data." },
    { icon: Users, who: "User research", t: "Validated how players understand the labels, messaging and decisions through usability research." },
    { icon: Gauge, who: "Product management", t: "Defined requirements, priorities, scope and rollout across teams." },
    { icon: MessageSquare, who: "Marketing", t: "Supported the messaging, terminology and how the program's value is communicated." },
  ];
  return (
    <Section>
      <Head label="How I worked" title="Making complicated information easy to read." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full">
        {partners.map((x) => (
          <div key={x.who} className={`${PANEL} p-space-4 md:p-space-5 flex items-start gap-space-4`}>
            <Icon icon={x.icon} tone="white" />
            <div className="flex flex-col gap-space-1">
              <p className="font-['Work_Sans'] text-text text-small md:text-body tracking-[0.42px]">{x.who}</p>
              <p className="font-['Work_Sans'] text-text-muted text-caption sm:text-small leading-body tracking-[0.42px]">{x.t}</p>
            </div>
          </div>
        ))}
      </div>
      <p className={`${BODY} w-full`}>
        User research helped us test until the technical details felt easy to understand, like telling apart how well a game performs (frame rates) from whether the device can run it comfortably with a controller.
      </p>
    </Section>
  );
}

function Impact() {
  return (
    <ResultPanel
      icon={<Icon icon={BadgeCheck} />}
      label="The result"
      title="Compatibility information players can trust."
      stats={[
        { n: "1,000+", t: "games covered" },
        { n: "800,000+", t: "players reached" },
      ]}
    />
  );
}


// Same corner notch as the index cards: a page-white tab cut into the panel's corner with the springy arrow.
function CornerNotch() {
  const reduceMotion = useReducedMotion();
  const fillet = 'radial-gradient(circle at 0 2px, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  const filletLeft = 'radial-gradient(circle at 2px 0, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div className="absolute right-[-1px] bottom-[-1px] bg-bg" style={{ width: 'calc(var(--t) + 2px)', height: 'calc(var(--t) + 2px)', borderTopLeftRadius: 'var(--r)' }}>
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          variants={{ hover: reduceMotion ? {} : { rotate: 45 } }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <svg className="size-[24px] md:size-[28px]" fill="none" viewBox="0 0 60 60">
            <path d="M17.5 42.5L42.5 17.5" stroke="var(--color-text-soft)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
            <path d="M17.5 17.5H42.5V42.5" stroke="var(--color-text-soft)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
          </svg>
        </motion.div>
      </div>
      <div className="absolute right-[-1px]" style={{ bottom: 'var(--t)', width: 'calc(var(--r) + 1px)', height: 'calc(var(--r) + 2px)', background: fillet }} />
      <div className="absolute bottom-[-1px]" style={{ right: 'var(--t)', width: 'calc(var(--r) + 2px)', height: 'calc(var(--r) + 1px)', background: filletLeft }} />
    </div>
  );
}

// The hero image doubles as the link to the live page.
function HeroLink() {
  return (
    <motion.a
      href="https://www.xbox.com/en-US/handhelds/handheld-compatibility"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View the Handheld Compatibility page on xbox.com (opens in a new tab)"
      initial="initial"
      whileHover="hover"
      className="relative block w-full overflow-hidden isolate rounded-sm sm:rounded-md bg-surface p-space-4 sm:p-space-5 md:p-space-7 box-border [--t:44px] [--r:12px] sm:[--r:16px] md:[--t:52px] md:[--r:20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="w-full mx-auto max-w-[760px]">
        <DeviceShot device={ROG} src={imgHandheldCompatibilityGif} alt="Handheld Compatibility Program interface on an ROG Xbox Ally" width={1456} height={840} />
      </div>
      <CornerNotch />
    </motion.a>
  );
}

function CaseContent() {
  return (
    <>
      <div className="flex flex-col gap-space-5 sm:gap-space-6 w-full">
        <Reveal><Frame /></Reveal>
        <Reveal><HeroLink /></Reveal>
      </div>
      <Reveal><OverviewGroup /></Reveal>
      <Reveal><Problem /></Reveal>
      <Reveal><Challenge /></Reveal>
      <Reveal><Design /></Reveal>
      <Reveal><RatingStates /></Reveal>
      <Reveal><Collaboration /></Reveal>
      <Reveal><Impact /></Reveal>
    </>
  );
}

interface HandheldPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

export function HandheldPopup({ isOpen, onClose, inline = false }: HandheldPopupProps) {
  // Hide main app scrollbar, generate button, and scroll indicator when modal is open
  useEffect(() => {
    if (inline) return;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = 'hidden';
      }
      
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = 'none';
      }
      
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = 'none';
      }
      
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = 'none';
      }
    } else {
      document.body.style.overflow = '';
      
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = '';
      }
      
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = '';
      }
      
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = '';
      }
      
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = '';
      }
    }
    
    return () => {
      document.body.style.overflow = '';
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = '';
      }
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = '';
      }
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = '';
      }
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = '';
      }
    };
  }, [isOpen]);

  // Page mode: render the case study directly inside the page (no modal)
  if (inline) {
    if (!isOpen) return null;
    return (
      <motion.div
        className="content-stretch flex flex-col tracking-[0.42px] gap-space-section items-stretch w-full max-w-[900px] mx-auto pb-space-6 md:pb-space-7"
      >
        <CaseContent />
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

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] w-[92vw] sm:w-[85vw] max-w-[900px] max-h-[85vh] overflow-auto scrollbar-thin"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(0,0,0,0.22) transparent',
            }}
          >
            <style>{`
              .scrollbar-thin::-webkit-scrollbar {
                width: 8px;
              }
              .scrollbar-thin::-webkit-scrollbar-track {
                background: transparent;
              }
              .scrollbar-thin::-webkit-scrollbar-thumb {
                background: rgba(0,0,0,0.22);
                border-radius: 10px;
                transition: opacity 0.2s;
              }
              .scrollbar-thin::-webkit-scrollbar-thumb:hover {
                background: rgba(0,0,0,0.3);
              }
            `}</style>
            <div className="bg-bg content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end pb-space-6 md:pb-space-7 pt-space-8 px-space-5 sm:px-space-7 md:px-space-8 relative rounded-md ">
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-md shadow-[0px_4px_27.1px_0px_rgba(200,200,200,0.08)]" />
              
              <Frame />
              
              <DeviceShot device={ROG} src={imgHandheldCompatibilityGif} alt="Handheld Compatibility Program interface on an ROG Xbox Ally" width={1456} height={840} />
              
              <ExternalLink />
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute right-[24px] sm:right-[40px] md:right-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity"
                aria-label="Close popup"
              >
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
                  <g>
                    <rect fill="var(--color-surface-strong)" height="28" rx="14" width="28" />
                    <path d="M19 9L9 19" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M9 9L19 19" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}