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

const LABEL = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative shrink-0 text-text text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] tracking-[0.42px]";
const BIG = "leading-[normal] min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-[18px] sm:text-[24px] md:text-[32px] w-[min-content] whitespace-pre-wrap";
const BODY = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative text-text-muted text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] not-italic tracking-[0.42px]";
const PANEL = "bg-surface-subtle rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[10px] sm:gap-[13px] md:gap-[16px] items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className={LABEL}>{label}</p>
      <p role="heading" aria-level={2} className={BIG}>{title}</p>
    </div>
  );
}

function Icon({ icon: I, tone = 'light' }: { icon: LucideIcon; tone?: 'light' | 'white' }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] size-[34px] sm:size-[40px] ${tone === 'white' ? 'bg-bg' : 'bg-surface-strong'} text-text-soft`}>
      <I className="size-[17px] sm:size-[20px]" strokeWidth={1.5} />
    </span>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-[24px] sm:gap-[32px] md:gap-[40px] w-full">{children}</div>;
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-[8px] sm:gap-[12px] items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-text-muted text-[12px] sm:text-[14px] md:text-[16px]">Shipped</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 681 1">
            <line stroke="var(--color-icon)" x2="681" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-text-muted text-[12px] sm:text-[14px] md:text-[16px]">Handheld Compatibility Program</p>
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
    <div className="flex flex-col gap-[32px] sm:gap-[40px] md:gap-[56px] w-full">
      <div className="content-stretch flex flex-col sm:flex-row gap-[24px] sm:gap-[32px] md:gap-[40px] items-start relative shrink-0 w-full">
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-full sm:flex-[1_0_0]">
          <p role="heading" aria-level={2} className={LABEL}>Overview</p>
          <p className={`${BODY} w-full`}>I designed how handheld compatibility shows up in the Xbox app: the ratings and icons, a quick modal, and a details panel. Players can tell whether a game will work before they play it.</p>
        </div>
        <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[24px] sm:gap-[30px] md:gap-[38px] items-start leading-[normal] not-italic relative shrink-0 text-[12px] sm:text-[14px] md:text-[16px] tracking-[0.42px]">
          <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Role</p>
            <p className="text-text-muted">Product Designer, Xbox</p>
          </div>
          <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Where</p>
            <p className="text-text-muted">Xbox app, on handhelds</p>
          </div>
          <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
            <p className="text-text">Year</p>
            <p className="text-text-muted">2025</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[20px] sm:gap-x-[24px] gap-y-[32px] sm:gap-y-[40px] md:gap-y-[56px] w-full border-t border-border pt-[20px] sm:pt-[24px] font-['Work_Sans'] tracking-[0.42px]">
        {items.map((i) => i.h === "The result" ? (
          <ResultHighlight key={i.h} icon={<Icon icon={i.icon} />} h={i.h} lead={(i as any).lead} t={i.t} />
        ) : (
          <div key={i.h} className="flex sm:flex-col gap-[12px] sm:gap-[14px] items-start">
            <Icon icon={i.icon} />
            <div className="flex flex-col gap-[4px]">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {cases.map((c) => (
          <div key={c.t} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex items-center gap-[14px]`}>
            <Icon icon={c.icon} tone="white" />
            <p className="font-['Work_Sans'] text-text text-[14px] sm:text-[14px] md:text-[16px] leading-[1.35] tracking-[0.42px]">{c.t}</p>
          </div>
        ))}
      </div>
      <p className={`${BODY} w-full`}>On a small handheld screen, I couldn't show everything. I had to decide:</p>
      <div className="flex flex-wrap gap-[8px] w-full">
        {questions.map((q) => (
          <span key={q} className="font-['Work_Sans'] text-text-muted text-[12px] sm:text-[14px] tracking-[0.42px] border border-border rounded-full px-[14px] py-[7px]">{q}</span>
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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {parts.map((p) => (
          <div key={p.h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[14px] sm:gap-[26px]`}>
            <Icon icon={p.icon} tone="white" />
            <div className="flex flex-col gap-[4px] font-['Work_Sans'] tracking-[0.42px]">
              <p role="heading" aria-level={3} className="text-text text-[14px] sm:text-[16px] md:text-[18px] leading-[1.2]">{p.h}</p>
              <p className="text-text-muted text-[12px] sm:text-[12px] md:text-[14px] leading-[1.35]">{p.t}</p>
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
  const pill = (active: boolean) => `font-['Work_Sans'] text-[12px] sm:text-[14px] tracking-[0.42px] rounded-full px-[12px] sm:px-[16px] py-[7px] sm:py-[8px] border transition-colors cursor-pointer flex items-center gap-[8px] ${active ? 'bg-text border-text text-white' : 'bg-transparent border-border-strong text-text-muted hover:border-[#bdbdbd]'}`;
  return (
    <Section>
      <Head label="The ratings" title="Three ratings, one consistent pattern." />
      <div className="flex flex-wrap gap-[8px]" role="tablist" aria-label="Compatibility rating">
        {STATES.map((st) => (
          <button key={st.key} role="tab" aria-selected={key === st.key} onClick={() => { setKey(st.key); setView('page'); }} className={pill(key === st.key)}>
            <span aria-hidden className="size-[8px] rounded-full" style={{ background: st.dot }} />
            {st.label}
          </button>
        ))}
      </div>
      <div className="relative w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-surface p-[16px] sm:p-[28px] md:p-[40px] box-border">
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] w-full">
        <p className={BODY}>{cur.note}</p>
        {cur.modal && (
          <div className="flex gap-[4px] p-[3px] rounded-full bg-surface-strong self-start sm:self-auto shrink-0">
            {(['page', 'modal'] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={`font-['Work_Sans'] text-[12px] sm:text-[12px] tracking-[0.42px] rounded-full px-[14px] py-[6px] cursor-pointer transition-colors ${activeView === v ? 'bg-bg text-text shadow-sm' : 'text-text-soft'}`}>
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {partners.map((x) => (
          <div key={x.who} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex items-start gap-[14px]`}>
            <Icon icon={x.icon} tone="white" />
            <div className="flex flex-col gap-[4px]">
              <p className="font-['Work_Sans'] text-text text-[14px] sm:text-[14px] md:text-[16px] tracking-[0.42px]">{x.who}</p>
              <p className="font-['Work_Sans'] text-text-muted text-[12px] sm:text-[14px] leading-[1.4] tracking-[0.42px]">{x.t}</p>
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
      className="relative block w-full overflow-hidden isolate rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-surface p-[16px] sm:p-[28px] md:p-[40px] box-border [--t:44px] [--r:12px] sm:[--r:16px] md:[--t:52px] md:[--r:20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
      <div className="flex flex-col gap-[24px] sm:gap-[32px] w-full">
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
        className="content-stretch flex flex-col tracking-[0.42px] gap-[80px] sm:gap-[120px] md:gap-[170px] items-stretch w-full max-w-[900px] mx-auto pb-[32px] sm:pb-[36px] md:pb-[40px]"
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
            <div className="bg-bg content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-end pb-[32px] sm:pb-[36px] md:pb-[40px] pt-[50px] sm:pt-[60px] md:pt-[70px] px-[24px] sm:px-[40px] md:px-[60px] relative rounded-[20px] sm:rounded-[30px] md:rounded-[40px]">
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px] sm:rounded-[30px] md:rounded-[40px] shadow-[0px_4px_27.1px_0px_rgba(200,200,200,0.08)]" />
              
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