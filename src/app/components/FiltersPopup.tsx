import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { ResultPanel, ResultHighlight } from './ResultPanel';
import { Layers, SlidersHorizontal, LayoutGrid, Monitor, PanelLeft, CircleX, Shrink, Gamepad2, Smartphone, BadgeCheck, Compass, Gauge, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import heroVideo from '../../assets/filters_hero.mp4';
import heroPoster from '../../assets/filters_hero_poster.webp';
import beforeLibraryImg from '../../assets/filters_before_library.webp';
import beforeGamePassImg from '../../assets/filters_before_gamepass.webp';
import beforeStoreImg from '../../assets/filters_before_store.webp';
import headerNewImg from '../../assets/filters_wire_header.webp';
import devicePcImg from '../../assets/filters_device_pc.webp';
import deviceHandheldImg from '../../assets/filters_device_handheld.webp';
import deviceMobileImg from '../../assets/filters_device_mobile.webp';
import phoneFrame from '../../assets/phone_frame.webp';
import { ROG, LAPTOP } from './DeviceShot';
import headerShippedImg from '../../assets/filters_header_shipped.webp';
import panelImg from '../../assets/filters_wire_panel.webp';
import quickImg from '../../assets/filters_wire_quick.webp';
import beforeWebImg from '../../assets/filters_before_web.webp';
import beforeConsoleLibraryImg from '../../assets/filters_before_console_library.webp';
import beforeConsoleStoreImg from '../../assets/filters_before_console_store.webp';
import acrossGamePass from '../../assets/filters_across_gamepass.mp4';
import acrossGamePassPoster from '../../assets/filters_across_gamepass_poster.webp';
import acrossLibrary from '../../assets/filters_across_library.mp4';
import acrossLibraryPoster from '../../assets/filters_across_library_poster.webp';
import acrossStore from '../../assets/filters_across_store.mp4';
import acrossStorePoster from '../../assets/filters_across_store_poster.webp';

// ---------------------------------------------------------------------------
// Images: drop each file into src/assets, import it here and set the value.
// Anything left as undefined shows a labelled placeholder so the layout can be reviewed.
// ---------------------------------------------------------------------------
const IMG: Record<string, string | undefined> = {
  beforeStore: beforeStoreImg,
  beforeLibrary: beforeLibraryImg,
  beforeGamePass: beforeGamePassImg,
  beforeWeb: beforeWebImg,
  beforeConsoleLibrary: beforeConsoleLibraryImg,
  beforeConsoleStore: beforeConsoleStoreImg,
  designHeader: headerNewImg, // wireframe: redesigned header
  designQuick: quickImg, // wireframe: grouped quick filters
  designPanel: panelImg, // wireframe: redesigned filter panel
  shippedHeader: headerShippedImg, // redesigned header, existing PC app
};

const LABEL = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative shrink-0 text-[#666] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] tracking-[0.42px]";
const BIG = "leading-[normal] min-w-full relative shrink-0 text-[#767676] sm:text-[#8c8c8c] text-[18px] sm:text-[24px] md:text-[32px] w-[min-content] whitespace-pre-wrap";
const BODY = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative text-[#767676] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] not-italic tracking-[0.42px]";
const PANEL = "bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";
const IMGCLS = "block w-full h-auto rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[10px] sm:gap-[13px] md:gap-[16px] items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className={LABEL}>{label}</p>
      <p className={BIG}>{title}</p>
    </div>
  );
}

function Icon({ icon: I, tone = 'light' }: { icon: LucideIcon; tone?: 'light' | 'white' }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] size-[34px] sm:size-[40px] ${tone === 'white' ? 'bg-white' : 'bg-[#f1f1f1]'} text-[#8c8c8c]`}>
      <I className="size-[17px] sm:size-[20px]" strokeWidth={1.5} />
    </span>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-[24px] sm:gap-[32px] md:gap-[40px] w-full">{children}</div>;
}

// A picture, or a clearly labelled placeholder until the image is added.
const R_STD = 'rounded-[12px] sm:rounded-[16px] md:rounded-[20px]';
const R_SMALL = 'rounded-[8px] sm:rounded-[10px] md:rounded-[12px]';

function Shot({ id, label, ratio = '16 / 10', alt, round = R_STD }: { id: string; label: string; ratio?: string; alt: string; round?: string }) {
  const src = IMG[id];
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" className={`block w-full h-auto ${round} object-cover object-top ring-1 ring-inset ring-black/[0.12]`} style={{ aspectRatio: ratio }} />;
  return (
    <div
      className={`w-full ${round} border border-dashed border-[#d6d6d6] bg-[#f6f6f6] flex items-center justify-center text-center px-[16px]`}
      style={{ aspectRatio: ratio }}
    >
      <p className="font-['Work_Sans'] text-[#a0a0a0] text-[12px] sm:text-[14px] tracking-[0.42px]">Add image: {label}</p>
    </div>
  );
}

// The hero image sits at the top of the gray panel and bleeds off its bottom edge.
function Hero() {
  return (
    <div className="flex flex-col gap-[8px] w-full">
    <div className="relative w-full overflow-hidden rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] px-[16px] pt-[16px] sm:px-[28px] sm:pt-[28px] md:px-[40px] md:pt-[40px] aspect-[4/3] sm:aspect-[16/10] box-border">
      <div className="absolute left-[16px] right-[16px] top-[16px] sm:left-[28px] sm:right-[28px] sm:top-[28px] md:left-[40px] md:right-[40px] md:top-[40px] bottom-0 overflow-hidden rounded-t-[8px] sm:rounded-t-[12px] md:rounded-t-[16px] bg-[#0b0c0e]">
        <video
          src={heroVideo}
          poster={heroPoster}
          aria-label="The redesigned filter panel in the new Xbox PC app: opening the panel, browsing categories, and choosing genre and sort options"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover object-left-top sm:object-top pointer-events-none"
        />
      </div>
    </div>
    <p className="text-center font-['Work_Sans'] text-[#8c8c8c] text-[12px] sm:text-[12px] tracking-[0.42px]">The redesigned filter panel, in the new PC app</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-[8px] sm:gap-[12px] items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">Shipped</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 681 1">
            <line stroke="#989898" x2="681" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">Filtering and sorting across Xbox</p>
    </div>
  );
}

function Overview() {
  const items: { icon: LucideIcon; h: string; t: string; lead?: string }[] = [
    { icon: Layers, h: "The problem", t: "Filtering and sorting worked differently from page to page." },
    { icon: Compass, h: "What I did", t: "Led the initial UX exploration for one filtering experience that adapts to each page and device." },
    { icon: BadgeCheck, h: "The result", lead: "Shipped to millions of players", t: "A redesigned header and quick filters, and a north star that now guides the new PC app. Reviewers of the new app call its filters easier to use with a controller." },
  ];
  return (
    <div className="flex flex-col gap-[32px] sm:gap-[40px] md:gap-[56px] w-full">
      <div className="content-stretch flex flex-col lg:flex-row gap-[24px] sm:gap-[32px] md:gap-[40px] items-start relative shrink-0 w-full">
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-full lg:flex-[1_0_0]">
          <p className={LABEL}>Overview</p>
          <p className={`${BODY} w-full`}>
            I led the initial UX exploration for a unified filtering experience, including the interaction model for the redesigned filter panel. The framework was subsequently refined with design-system and engineering partners and carried forward into the new PC app experience. Along the way, the existing PC app shipped the redesigned header and quick filters.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 font-['Work_Sans'] gap-x-[24px] md:gap-x-[32px] gap-y-[24px] sm:gap-y-[28px] md:gap-y-[32px] items-start leading-[normal] not-italic relative shrink-0 text-[12px] sm:text-[14px] md:text-[16px] tracking-[0.42px]">
          {[["Role", "Lead Product Designer (Design DRI), Xbox"], ["Team", "4+ engineers, 1 PM, 1 designer (Sanika)"], ["Where", "Xbox PC app and across Xbox experiences"], ["Year", "2025"]].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-full sm:w-[150px] md:w-[170px]">
              <p className="text-[#666]">{k}</p>
              <p className="text-[#767676]">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[20px] sm:gap-x-[24px] gap-y-[32px] sm:gap-y-[40px] md:gap-y-[56px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px] font-['Work_Sans'] tracking-[0.42px]">
        {items.map((i) => i.h === "The result" ? (
          <ResultHighlight key={i.h} icon={<Icon icon={i.icon} />} h={i.h} lead={(i as any).lead} t={i.t} />
        ) : (
          <div key={i.h} className="flex items-start sm:flex-col gap-[14px] sm:gap-[12px]">
            <Icon icon={i.icon} />
            <div className="flex flex-col gap-[4px]">
              <p className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px]">{i.h}</p>
              <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[1.4]">{i.t}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// "Before" screens: one large viewer with a thumbnail strip, and a full-screen view on click.
const BEFORE_SCREENS: { id: string; group: string; l: string; note: string }[] = [
  { id: "beforeLibrary", group: "PC app", l: "Library", note: "Tabs, sort and filters stack up, pushing the games down." },
  { id: "beforeGamePass", group: "PC app", l: "Game Pass", note: "Opening the filters pushes the gallery down again." },
  { id: "beforeStore", group: "PC app", l: "Store", note: "The filter button sits in a different place." },
  { id: "beforeConsoleLibrary", group: "Console", l: "Library", note: "Filters open in a panel with pill-style options." },
  { id: "beforeConsoleStore", group: "Console", l: "Store", note: "Filter and sort share a panel with checkbox lists." },
  { id: "beforeWeb", group: "Web", l: "Browse all games", note: "Sort and filters live in a sidebar of collapsible sections." },
];

function BeforeLightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const n = BEFORE_SCREENS.length;
  const cur = BEFORE_SCREENS[index];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % n);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, n, onChange, onClose]);
  const btn = "inline-flex items-center justify-center size-[40px] rounded-full bg-white/90 text-[#666] hover:bg-white transition-colors";
  return createPortal(
    <div className="fixed inset-0 z-[400] bg-black/85 flex flex-col items-center justify-center gap-[16px] p-[16px] sm:p-[32px] font-['Work_Sans'] tracking-[0.42px]" onClick={onClose} role="dialog" aria-modal="true" aria-label="Before screens">
      <button type="button" aria-label="Close" onClick={onClose} className={`${btn} absolute top-[16px] right-[16px] sm:top-[24px] sm:right-[24px]`}><X className="size-[18px]" strokeWidth={1.5} /></button>
      <img src={IMG[cur.id]} alt={`${cur.l} filtering, ${cur.group}, before`} onClick={(e) => e.stopPropagation()} className="block max-w-full max-h-[78vh] w-auto h-auto rounded-[8px] sm:rounded-[12px] object-contain bg-white" />
      <div className="flex items-center gap-[16px]" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous screen" onClick={() => onChange((index - 1 + n) % n)} className={btn}><ChevronLeft className="size-[18px]" strokeWidth={1.5} /></button>
        <div className="text-center min-w-[200px] sm:min-w-[320px]">
          <p className="text-white text-[14px] sm:text-[16px]">{cur.group}, {cur.l}</p>
          <p className="text-white/70 text-[12px] sm:text-[14px]">{cur.note}</p>
        </div>
        <button type="button" aria-label="Next screen" onClick={() => onChange((index + 1) % n)} className={btn}><ChevronRight className="size-[18px]" strokeWidth={1.5} /></button>
      </div>
    </div>,
    document.body
  );
}

function BeforeGallery() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = BEFORE_SCREENS.length;
  const cur = BEFORE_SCREENS[i];
  const arrow = "inline-flex items-center justify-center size-[32px] sm:size-[36px] rounded-full bg-white text-[#666] ring-1 ring-inset ring-black/[0.08] hover:bg-[#f1f1f1] transition-colors";
  return (
    <div className="flex flex-col gap-[16px] sm:gap-[20px] w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] p-[16px] sm:p-[20px] md:p-[24px] box-border font-['Work_Sans'] tracking-[0.42px]">
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge: ${cur.group}, ${cur.l}`} className="relative block w-full cursor-zoom-in rounded-[8px] sm:rounded-[10px] md:rounded-[12px] overflow-hidden ring-1 ring-inset ring-black/[0.12] bg-white">
        <img key={cur.id} src={IMG[cur.id]} alt={`${cur.l} filtering, ${cur.group}, before`} decoding="async" className="block w-full h-auto" style={{ animation: 'beforeFade .25s ease' }} />
      </button>
      <div className="flex items-start justify-between gap-[16px]">
        <div className="flex flex-col gap-[2px] min-w-0">
          <p className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px]">{cur.group}, {cur.l}</p>
          <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[1.4]">{cur.note}</p>
        </div>
        <div className="flex items-center gap-[10px] shrink-0">
          <span className="text-[#8c8c8c] text-[12px] sm:text-[14px] tabular-nums">{i + 1} / {n}</span>
          <button type="button" aria-label="Previous screen" onClick={() => setI((i - 1 + n) % n)} className={arrow}><ChevronLeft className="size-[16px]" strokeWidth={1.5} /></button>
          <button type="button" aria-label="Next screen" onClick={() => setI((i + 1) % n)} className={arrow}><ChevronRight className="size-[16px]" strokeWidth={1.5} /></button>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-[8px] sm:gap-[12px] w-full">
        {BEFORE_SCREENS.map((b, k) => (
          <button key={b.id} type="button" onClick={() => setI(k)} aria-label={`${b.group}, ${b.l}`} aria-current={k === i} className="flex flex-col gap-[6px] text-left min-w-0">
            <img src={IMG[b.id]} alt="" loading="lazy" decoding="async" className={`block w-full h-auto rounded-[6px] sm:rounded-[8px] ring-inset transition-opacity ${k === i ? 'ring-1 ring-black/[0.12] outline outline-2 outline-offset-2 outline-[#666]' : 'ring-1 ring-black/[0.12] opacity-60 hover:opacity-100'}`} style={{ aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }} />
            <span className={`text-[11px] sm:text-[12px] leading-[1.3] ${k === i ? 'text-[#666]' : 'text-[#8c8c8c]'}`}>{b.group}<br />{b.l}</span>
          </button>
        ))}
      </div>
      {open && <BeforeLightbox index={i} onChange={setI} onClose={() => setOpen(false)} />}
      <style>{`@keyframes beforeFade{from{opacity:.0}to{opacity:1}} @media (prefers-reduced-motion: reduce){img{animation:none!important}}`}</style>
    </div>
  );
}

function BeforeGroup({ title, cols, items, ratio = '1600 / 1010', className = '' }: { title: string; cols: string; items: string[][]; ratio?: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-[12px] w-full ${className}`}>
      <p className={LABEL}>{title}, before</p>
      <div className={`grid grid-cols-1 ${cols} gap-[12px] sm:gap-[16px] md:gap-[24px] w-full`}>
        {items.map(([id, l, note]) => (
          <div key={id} className="flex flex-col gap-[10px]">
            <Shot id={id} label={`${title} ${l}, before`} ratio={ratio} round={R_SMALL} alt={`${l} filtering on ${title}`} />
            <div className="flex flex-col gap-[2px]">
              <p className="font-['Work_Sans'] text-[#666] text-[12px] sm:text-[14px] tracking-[0.42px]">{l}</p>
              <p className="font-['Work_Sans'] text-[#8c8c8c] text-[12px] sm:text-[12px] leading-[1.4] tracking-[0.42px]">{note}</p>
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
      <Head label="The problem" title="Finding games felt different from page to page." />
      <p className={`${BODY} w-full`}>
        On the Xbox PC app, the Library and Game Pass galleries were built on the same engineering infrastructure, but the Store was built separately, so filtering and sorting didn't behave the same way across them. Across console, web and PC, the design systems and components also differed. The goal was a consistent way for players to find and organize games, wherever they browse.
      </p>
      <p className={`${BODY} w-full`}>
        The screens below are the existing apps, before the redesign.
      </p>
      <BeforeGallery />
    </Section>
  );
}

function Approach() {
  const steps: { n: number; h: string; t: string; img: string; ratio: string; label: string; alt: string; points?: { icon: LucideIcon; t: string }[] }[] = [
    { n: 1, h: "The header", t: "Filtering and sorting sit together in a compact header, so the gallery isn't pushed down.", img: "designHeader", ratio: "1600 / 696", label: "redesigned header", alt: "The redesigned Library header in the new PC app" },
    { n: 2, h: "Quick filters", t: "The filters people use most sit in the same row as the filter button, one tap away.", img: "designQuick", ratio: "1600 / 788", label: "grouped quick filters", alt: "Grouped quick filters in the new PC app" },
    {
      n: 3, h: "The redesigned filter panel", t: "For everything else, the panel goes deeper when someone needs it.", img: "designPanel", ratio: "1088 / 530", label: "redesigned filter panel", alt: "The redesigned filter panel in the new PC app",
      points: [
        { icon: PanelLeft, t: "Categories on the left" },
        { icon: CircleX, t: "Clear right away" },
        { icon: Shrink, t: "Takes up less space" },
      ],
    },
  ];
  return (
    <Section>
      <Head label="The design" title="A system, not a filter row." />
      <p className={`${BODY} w-full`}>
        One consistent way to find and organize games, going only as deep as the player needs. These screens show the shipped result in the new PC app, refined with partners.
      </p>
      <div className="relative flex flex-col gap-[28px] sm:gap-[36px] w-full sm:pl-[52px]">
        <span aria-hidden className="hidden sm:block absolute left-[13px] top-[14px] bottom-[14px] w-px bg-[#dcdcdc]" />
        {steps.map((st) => (
          <div key={st.n} className="relative grid grid-cols-1 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-[14px] md:gap-[28px] md:items-center">
            <span aria-hidden className="hidden sm:flex absolute -left-[52px] top-0 md:top-1/2 md:-translate-y-1/2 size-[28px] items-center justify-center rounded-full bg-white border border-[#dcdcdc] text-[#767676] font-['Work_Sans'] text-[12px]">{st.n}</span>
            <div className="flex flex-col gap-[8px] sm:gap-[10px]">
              <p className="font-['Work_Sans'] text-[#666] text-[16px] sm:text-[18px] md:text-[20px] tracking-[0.42px]">{st.h}</p>
              <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{st.t}</p>
              {st.points && (
                <div className="flex flex-col gap-[8px] pt-[6px]">
                  <p className="font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px]">The important changes we made</p>
                  <ul className="flex flex-col gap-[8px]">
                    {st.points.map((pt) => (
                      <li key={pt.t} className="flex items-center gap-[10px]">
                        <Icon icon={pt.icon} tone="white" />
                        <span className="font-['Work_Sans'] text-[#666] text-[12px] sm:text-[14px] tracking-[0.42px]">{pt.t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className={`${PANEL} p-[10px] sm:p-[14px] md:p-[18px]`}>
              <Shot id={st.img} label={st.label} ratio={st.ratio} alt={st.alt} round={R_SMALL} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// A looping clip that only plays while it is on screen. With reduced motion it stays on the poster.
function LazyVideo({ src, poster, label, ratio }: { src: string; poster: string; label: string; ratio: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="block w-full h-auto rounded-[8px] sm:rounded-[10px] md:rounded-[12px]"
      style={{ aspectRatio: ratio }}
    />
  );
}

function AcrossPages() {
  const pages = [
    {
      name: 'Library',
      src: acrossLibrary,
      poster: acrossLibraryPoster,
      ratio: '1400 / 672',
      t: "The row holds the filter button, a sort (Last played, Alphabetical or Install size) and a grid view toggle. The panel covers Source, Multiplayer, Genres, Subscriptions, Capabilities and Maturity rating, and Source is where players narrow to Owned or Game Pass.",
    },
    {
      name: 'Game Pass',
      src: acrossGamePass,
      poster: acrossGamePassPoster,
      ratio: '1400 / 672',
      t: "The row holds Genres, Multiplayer and a sort (Relevance, Alphabetical, Date added to Game Pass or Release date). The panel starts with Multiplayer and adds Supported languages and Accessibility.",
    },
    {
      name: 'Store',
      src: acrossStore,
      poster: acrossStorePoster,
      ratio: '1400 / 672',
      t: "The row holds Genre, Number of players and a sort (Relevance, Alphabetical, Release date, Price or Most wishlisted). The panel starts with Prices and adds Age rating, Handheld compatibility and Accessibility.",
    },
  ];
  return (
    <Section>
      <Head label="Across pages" title="The same pattern, tuned to each page." />
      <div className="bg-[#f6f6f6] rounded-[12px] sm:rounded-[16px] md:rounded-[20px] p-[16px] sm:p-[28px] md:p-[40px] flex flex-col gap-[28px] sm:gap-[40px] md:gap-[56px]">
        {pages.map((p) => (
          <div key={p.name} className="flex flex-col gap-[12px] sm:gap-[16px]">
            <div className="flex flex-col gap-[4px] max-w-[640px]">
              <p className={LABEL}>{p.name}, new PC app</p>
              <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{p.t}</p>
            </div>
            <LazyVideo src={p.src} poster={p.poster} label={`${p.name} filters, with each clicked control highlighted`} ratio={p.ratio} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Decisions() {
  const items: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: SlidersHorizontal, h: "Quick filters live in the same row", t: "They sit apart from the full filter panel, so the filters people use most are easy to reach in context, without searching through every option." },
    { icon: Layers, h: "Filters follow what the player is doing", t: "In their own Library, players wouldn't look for sales, but on the Store they would, along with sorting by price. In the Library, they might want the installed games that are available through their Game Pass subscription." },
  ];
  return (
    <Section>
      <Head label="Decisions" title="Showing the right filters in the right place." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {items.map((c) => (
          <div key={c.h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[12px] sm:gap-[16px]`}>
            <Icon icon={c.icon} tone="white" />
            <div className="flex flex-col gap-[6px]">
              <p className="font-['Work_Sans'] text-[#666] text-[16px] sm:text-[16px] md:text-[18px] tracking-[0.42px]">{c.h}</p>
              <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{c.t}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Learnings() {
  const items = [
    { h: "Start from player scenarios", t: "Instead of debating individual feature requests, I brought conversations back to concrete player scenarios and shared design principles. That showed whether a feature supported the player's goals or only added complexity." },
    { h: "Separate the vision from what ships", t: "The old app didn't have the resources for the full north star, so we shipped the header and quick filters first. A clear direction made that first step count and guided later work." },
    { h: "Scale with rules, not features", t: "Scalability isn't designing for every possible feature upfront. It's setting clear interaction patterns and rules so the experience can grow without getting complicated." },
  ];
  return (
    <Section>
      <Head label="What I learned" title="Clear rules make a system last." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[20px] sm:gap-[24px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px]">
        {items.map((p) => (
          <div key={p.h} className="flex flex-col gap-[6px]">
            <p className="font-['Work_Sans'] text-[#666] text-[14px] sm:text-[16px] tracking-[0.42px]">{p.h}</p>
            <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{p.t}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function NorthStar() {
  const cols = [
    { h: "The north star", t: "One consistent filtering and sorting experience, with quick filters and a redesigned filter panel, that works across pages, devices and input methods. It now guides the new Xbox PC app." },
    { h: "What shipped in the existing PC app", t: "The old app didn't have the resources to build the full north star, so we shipped the redesigned header and the quick filters, without the new filter panel. Players got fast access to the filters they use most." },
  ];
  return (
    <Section>
      <Head label="The north star" title="A clear direction, and what could ship first." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {cols.map((c) => (
          <div key={c.h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[8px]`}>
            <p className="font-['Work_Sans'] text-[#666] text-[16px] sm:text-[16px] md:text-[18px] tracking-[0.42px]">{c.h}</p>
            <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{c.t}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[8px] w-full">
        <Shot id="shippedHeader" ratio="1600 / 1017" label="redesigned header, existing app" alt="The redesigned Library header with quick filters in the existing PC app" />
        <p className="font-['Work_Sans'] text-[#8c8c8c] text-[12px] sm:text-[12px] tracking-[0.42px]">The redesigned header and quick filters that shipped in the existing PC app</p>
      </div>
      <p className={`${BODY} w-full`}>
        Keeping the north star clear meant the header and quick filters were a real step toward it, not a one-off.
      </p>
    </Section>
  );
}

function Framed({ device, src, alt, max }: { device: typeof ROG; src: string; alt: string; max: string }) {
  const { frame, w, h, screen } = device;
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div className={`relative mx-auto w-full ${max}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className="absolute bg-black overflow-hidden"
        style={{ left: pct(screen.x - pad, w), top: pct(screen.y - pad, h), width: pct(screen.w + pad * 2, w), height: pct(screen.h + pad * 2, h) }}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" />
      </div>
      <img src={frame} alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

function PhoneFramed({ src, alt }: { src: string; alt: string }) {
  const W = 640, H = 1285, sc = { x: 43, y: 38, w: 554, h: 1207 };
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div className="relative mx-auto w-[150px] sm:w-[130px] md:w-[170px] lg:w-[190px]" style={{ aspectRatio: `${W} / ${H}` }}>
      <div
        className="absolute bg-[#131417] overflow-hidden"
        style={{ left: pct(sc.x - pad, W), top: pct(sc.y - pad, H), width: pct(sc.w + pad * 2, W), height: pct(sc.h + pad * 2, H) }}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" />
      </div>
      <img src={phoneFrame} alt="" width={W} height={H} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

function Devices() {
  const items: { icon: LucideIcon; who: string; text: string; span?: string; media: React.ReactNode }[] = [
    { icon: Monitor, who: "PC", span: "sm:col-span-2", text: "On PC, the filter button and quick filters sit in one row above the games.", media: <Framed device={LAPTOP} src={devicePcImg} alt="The new filter row in the Xbox PC app" max="max-w-[760px]" /> },
    { icon: Gamepad2, who: "Handheld", text: "On handheld, the same row is built for controller focus, with a clear highlight on the selected filter.", media: <Framed device={ROG} src={deviceHandheldImg} alt="The new filter row on a handheld" max="max-w-[620px]" /> },
    { icon: Smartphone, who: "Mobile", text: "On mobile, the filter button stays and the quick filters step aside so more games fit.", media: <PhoneFramed src={deviceMobileImg} alt="The new filter button on mobile" /> },
  ];
  return (
    <Section>
      <Head label="Across devices" title="One system, built for different screens and inputs." />
      <p className={`${BODY} w-full`}>
        The same patterns adapt to the screen size and how someone navigates. These screens show the new Xbox experience.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {items.map((d) => (
          <div key={d.who} className={`${PANEL} ${d.span ?? ''} p-[18px] sm:p-[22px] md:p-[26px] flex flex-col gap-[16px] sm:gap-[28px] justify-between`}>
            <div className="flex items-center gap-[10px]">
              <Icon icon={d.icon} tone="white" />
              <span className="font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px]">{d.who}</span>
            </div>
            <div className="flex-1 flex items-center justify-center w-full">{d.media}</div>
            <p className="font-['Work_Sans'] text-[#666] text-[14px] sm:text-[16px] leading-[1.35] tracking-[0.42px]">{d.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Collaboration() {
  const parts = [
    { h: "What I led", t: "The initial UX exploration for a unified filtering experience, including the interaction model for the redesigned filter panel." },
    { h: "What we refined together", t: "The framework was refined with design-system and engineering partners, then carried forward into the new PC app experience." },
    { h: "What Sanika took further", t: "Sanika Sahasrabuddhe built on that foundation, helped with the final touch-ups on the filter panel and adapted it for web, bringing her context from the Library gallery page. I gave feedback along the way." },
  ];
  return (
    <Section>
      <Head label="My process" title="A foundation others could build on." />
      <p className={`${BODY} w-full`}>
        I worked with product, engineering and design-system partners. Engineering helped me work through feasibility and edge cases, and the design system team helped me match the patterns to shared components. We went through many rounds of iteration and feedback.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[20px] sm:gap-[24px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px]">
        {parts.map((p) => (
          <div key={p.h} className="flex flex-col gap-[6px]">
            <p className="font-['Work_Sans'] text-[#666] text-[14px] sm:text-[16px] tracking-[0.42px]">{p.h}</p>
            <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] leading-[1.45] tracking-[0.42px]">{p.t}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Impact() {
  return (
    <ResultPanel
      icon={<Icon icon={BadgeCheck} />}
      label="The result"
      title="A consistent way to find and organize games, shipped to millions of players."
      points={[
        "Shipped a redesigned header and quick filters in the existing Xbox PC app, giving players fast access to the filters they use most.",
        "Set a north star for filtering and sorting that now guides the new Xbox PC app, extending the design beyond the original app.",
        "Helped create a reusable filtering and sorting foundation for multiple Xbox browsing and discovery experiences.",
      ]}
      reviews={'Reviewers of the new Xbox PC app, which follows this north star, called the library filters easier to use with a controller and more intuitive to navigate. GG.deals said the update "should start to address" a long-standing frustration with finding and sorting games.'}
    />
  );
}

// Press link row (same layout as the Task Switcher case study)
function PressLink({ outlet, title, snippet, url }: { outlet: string; title: string; snippet: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="group block w-full">
      <div className="flex flex-col gap-[6px] sm:gap-[8px] w-full py-[16px] sm:py-[20px] border-b border-[#ebebeb] group-hover:opacity-70 transition-opacity">
        <div className="flex items-center justify-between w-full">
          <p className="font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] md:text-[14px] not-italic tracking-[0.42px]">{outlet}</p>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#767676] shrink-0">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="font-['Work_Sans'] text-[#767676] text-[12px] sm:text-[14px] md:text-[18px] not-italic leading-[18px] sm:leading-[20px] md:leading-[22px]">{title}</p>
        <p className="font-['Work_Sans'] text-[#767676] text-[11px] sm:text-[12px] md:text-[14px] not-italic leading-[16px] sm:leading-[18px]">{snippet}</p>
      </div>
    </a>
  );
}

// Reception
function Reception() {
  const pressLinks = [
    {
      outlet: "GameTechPlanet",
      title: "Xbox PC App Insider Preview on the Xbox Ally X: First Impressions",
      snippet: "Said filtering installed games with a controller is much easier than in the old app, where the reviewer often ended up using the touchscreen, and that switching sort options feels quicker, with artwork repopulating \"super snappy.\"",
      url: "https://gametechplanet.com/articles/xbox-pc-app-insider-preview-xbox-ally-x-first-impressions",
    },
    {
      outlet: "YouTube · GameTechPlanet",
      title: "ROG Xbox Ally X Gets the New Xbox PC App! Insider Preview Hands-On",
      snippet: "Video version of the hands-on review.",
      url: "https://www.youtube.com/watch?v=rcQktaU7i8s",
    },
    {
      outlet: "Geeky Gadgets",
      title: "Updated Xbox PC App Brings Console Layout to ROG Xbox Ally X",
      snippet: "Said the filters for sorting games by last played, install size or alphabetical order are faster and more responsive, and that the updated filters make finding and organizing games faster.",
      url: "https://www.geeky-gadgets.com/xbox-app/",
    },
    {
      outlet: "GG.deals",
      title: "The newly refreshed Xbox PC app finally lets you filter by games you actually own",
      snippet: "Called finding and sorting games one of the app's more irritating elements \"since, well, forever,\" and said the update \"should start to address that issue\" with updated filters, more intuitive navigation and more ways to organize the library.",
      url: "https://gg.deals/gaming-news/the-newly-refreshed-xbox-pc-app-finally-lets-you-filter-by-games-you-actually-own/",
    },
    {
      outlet: "YouTube · Tech Based",
      title: "Video demo of the updated filters and library organization",
      snippet: "Demonstrated the update, calling out simpler navigation and updated filters that make it easier to browse your collection (around 3:47).",
      url: "https://www.youtube.com/watch?v=hmGWskLeojA&t=227s",
    },
  ];
  return (
    <Section>
      <Head label="The reception" title="Coverage of the redesigned filters and sorting" />
      <p className={`${BODY} w-full`}>The new filters and sorting are part of the redesigned Xbox PC app, which opened to Xbox Insiders in November 2026. Reviewers pointed to the library filters and sorting as easier to use with a controller and more intuitive to navigate.</p>
      <div className="w-full border-t border-[#ebebeb]">
        {pressLinks.map((link, i) => (
          <PressLink key={i} {...link} />
        ))}
      </div>
    </Section>
  );
}

interface FiltersPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

// Page mode only: the case study renders directly inside the page.
export function FiltersPopup({ isOpen }: FiltersPopupProps) {
  if (!isOpen) return null;
  return (
    <motion.div className="content-stretch flex flex-col tracking-[0.42px] gap-[80px] sm:gap-[120px] md:gap-[170px] items-stretch w-full max-w-[900px] mx-auto pb-[32px] sm:pb-[36px] md:pb-[40px]">
      <div className="flex flex-col gap-[20px] sm:gap-[28px] md:gap-[36px] w-full">
        <Reveal><Frame /></Reveal>
        <Reveal><Hero /></Reveal>
      </div>
      <Reveal><Overview /></Reveal>
      <Reveal><Problem /></Reveal>
      <Reveal><Approach /></Reveal>
      <Reveal><NorthStar /></Reveal>
      <Reveal><Decisions /></Reveal>
      <Reveal><AcrossPages /></Reveal>
      <Reveal><Devices /></Reveal>
      <Reveal><Collaboration /></Reveal>
      <Reveal><Impact /></Reveal>
      <Reveal><Reception /></Reveal>
      <Reveal><Learnings /></Reveal>
    </motion.div>
  );
}
