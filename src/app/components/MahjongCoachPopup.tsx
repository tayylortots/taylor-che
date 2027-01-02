import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Reveal } from './Reveal';
import { TileArt } from './MahjongTileFace';
import gameShot from '../../assets/mj_game.webp';
import openingClip from '../../assets/opening4.mp4';
import openingWebm from '../../assets/opening4.webm';
import { LOGOS } from './mahjongLogos';
import exaLogo from '../../assets/exa_logo.png';
import { PromptDemo, ClipPlayer, SocialProof, type PromptCase, type Post } from './MahjongProductDemo';
import bpClip from '../../assets/breakpoints.mp4';
import bpWebm from '../../assets/breakpoints.webm';
import playClip from '../../assets/play.mp4';
import playWebm from '../../assets/play.webm';
import whyPost1 from '../../assets/why_post1.webp';
import whyPost2 from '../../assets/why_post2.webp';
import compHk from '../../assets/comp_hk_table.webp';
import compM4fGame from '../../assets/comp_m4f_game.webp';
import compM4fGuide from '../../assets/comp_m4f_guide.webp';
import baDirB from '../../assets/ba_direction_before.webp';
import baDirA from '../../assets/ba_direction_after.webp';
import baTilB from '../../assets/ba_tiles_before.webp';
import baTilA from '../../assets/ba_tiles_after.webp';
import baOpenB from '../../assets/ba_open_before.webp';
import baOpenA from '../../assets/ba_open_after.webp';
import baDiscB from '../../assets/ba_disc_before.webp';
import baDiscA from '../../assets/ba_disc_after.webp';
import baChatB from '../../assets/ba_chat_before.webp';
import baChatA from '../../assets/ba_chat_after.webp';
import { Play, Brain, Languages, Hourglass, LayoutGrid, MousePointerClick, Palette, Rocket, Compass, Layers, GitCommitHorizontal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const LABEL = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative shrink-0 text-[#666] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] tracking-[0.42px]";
const BIG = "leading-[normal] min-w-full relative shrink-0 text-[#767676] sm:text-[#8c8c8c] text-[18px] sm:text-[24px] md:text-[32px] w-[min-content] whitespace-pre-wrap";
const BODY = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative text-[#767676] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] not-italic tracking-[0.42px]";
const PANEL = "bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";
const IMG = "block w-full h-auto rounded-[10px] sm:rounded-[14px]";
const FONT = "font-['Work_Sans'] tracking-[0.42px]";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className={`flex flex-col ${FONT} gap-[10px] sm:gap-[13px] md:gap-[16px] items-start not-italic relative shrink-0 w-full`}>
      <p className={LABEL}>{label}</p>
      <p role="heading" aria-level={2} className={BIG}>{title}</p>
    </div>
  );
}
function Icon({ icon: I }: { icon: LucideIcon }) {
  return (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] size-[34px] sm:size-[40px] bg-[#f1f1f1] text-[#8c8c8c]">
      <I className="size-[17px] sm:size-[20px]" strokeWidth={1.5} />
    </span>
  );
}
function Section({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-[24px] sm:gap-[32px] md:gap-[40px] w-full">{children}</div>;
}

// ---------- header + hero ----------
function Frame() {
  return (
    <div className="flex flex-col sm:flex-row gap-[8px] sm:gap-[12px] items-start sm:items-center relative shrink-0 w-full">
      <p className={`${FONT} flex items-center gap-[8px] leading-[normal] text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]`}>Shipped · ongoing</p>
      <div className="h-px bg-[#989898] flex-1 hidden sm:block" />
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className={`${FONT} leading-[normal] text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]`}>Mahjong coach</p>
    </div>
  );
}
const LIVE_URL = 'https://mahjong-coach.space/';

// The page-white tab in the panel's bottom-right corner, with curved edges, that holds the arrow.
// Same notch and springy 45° arrow as the index cards.
function CornerNotch({ hovered }: { hovered: boolean }) {
  const reduceMotion = useReducedMotion();
  const fillet = 'radial-gradient(circle at 0 2px, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  const filletLeft = 'radial-gradient(circle at 2px 0, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div className="absolute right-[-1px] bottom-[-1px] bg-white" style={{ width: 'calc(var(--t) + 2px)', height: 'calc(var(--t) + 2px)', borderTopLeftRadius: 'var(--r)' }}>
        <motion.div className="absolute inset-0 flex items-center justify-center" animate={{ rotate: hovered && !reduceMotion ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
          <svg className="size-[24px] md:size-[28px]" fill="none" viewBox="0 0 60 60">
            <path d="M17.5 42.5L42.5 17.5" stroke="#8c8c8c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
            <path d="M17.5 17.5H42.5V42.5" stroke="#8c8c8c" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
          </svg>
        </motion.div>
      </div>
      <div className="absolute right-[-1px]" style={{ bottom: 'var(--t)', width: 'calc(var(--r) + 1px)', height: 'calc(var(--r) + 2px)', background: fillet }} />
      <div className="absolute bottom-[-1px]" style={{ right: 'var(--t)', width: 'calc(var(--r) + 2px)', height: 'calc(var(--r) + 1px)', background: filletLeft }} />
    </div>
  );
}

// The live app, playable in the page. The arrow tab opens it full page in a new tab.
function Hero() {
  const [hovered, setHovered] = useState(false);
  const [live, setLive] = useState(false);
  return (
    <div className="relative isolate overflow-hidden w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] box-border [--t:44px] [--r:12px] sm:[--r:16px] md:[--t:52px] md:[--r:20px]">
      <div className="p-[10px] sm:p-[14px] md:p-[18px] pb-0">
        <div className="relative w-full h-[560px] sm:h-auto sm:aspect-[16/10] overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#f2ebdb]">
          <img src={gameShot} alt="The Mahjong coach table: three bots, the discard pond, your hand with the coach's pick tagged, and the coach's tips on the right" className="absolute inset-0 size-full object-cover object-top" width={1600} height={1000} loading="eager" />
          {live ? (
            <iframe src={LIVE_URL} title="Mahjong coach, the live app" allow="fullscreen" referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups" className="absolute inset-0 size-full border-0 bg-transparent" />
          ) : (
            <button type="button" onClick={() => setLive(true)} aria-label="Play it here: the Mahjong coach, in this page"
              className="absolute inset-0 grid place-items-center bg-black/10 hover:bg-black/15 transition-colors cursor-pointer">
              <span className="inline-flex items-center gap-[8px] rounded-full bg-white px-[18px] py-[10px] text-[#666] text-[14px] sm:text-[14px] shadow-[0_2px_12px_rgba(0,0,0,.18)] font-['Work_Sans'] tracking-[0.42px]">
                <Play className="size-[16px]" strokeWidth={2} fill="currentColor" />Play it here
              </span>
            </button>
          )}
        </div>
      </div>
      <div className="flex items-center pl-[14px] sm:pl-[18px] md:pl-[22px] pr-[calc(var(--t)+12px)] font-['Work_Sans'] tracking-[0.42px]" style={{ height: 'var(--t)' }}>
        <span className="text-[#8c8c8c] text-[11px] sm:text-[12px] md:text-[14px] leading-[normal]">Playable demo. Start it here, or open it full page.</span>
      </div>
      <CornerNotch hovered={hovered} />
      <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the Mahjong coach full page (opens in a new tab)"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
        className="absolute right-0 bottom-0 z-10 rounded-tl-[var(--r)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4a4a4a]" style={{ width: 'var(--t)', height: 'var(--t)' }} />
    </div>
  );
}

// ---------- overview ----------
function Overview() {
  const meta: [string, string][] = [
    ["Role", "Designer, end to end: product direction, design system, UI"],
    ["Team", "Me, with Claude as PM and engineer"],
    ["Started", "December 2026"],
    ["Status", "Shipped, still iterating"],
  ];
  const items: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: Compass, h: "The problem", t: "Hong Kong mahjong is hard to learn from a rulebook." },
    { icon: Palette, h: "What I did", t: "Designed a game and a design system around a coach that explains every move." },
    { icon: Rocket, h: "What it is", t: "A playable game against three bots, built and iterated on in 3 days." },
  ];
  return (
    <div className="flex flex-col gap-[32px] sm:gap-[40px] md:gap-[56px] w-full">
      <div className="flex flex-col lg:flex-row gap-[24px] sm:gap-[32px] md:gap-[40px] items-start w-full">
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-full lg:flex-[1_0_0]">
          <p role="heading" aria-level={2} className={LABEL}>Overview</p>
          <p className={`${BODY} w-full`}>
            I'm designing and shipping a Hong Kong mahjong trainer for total beginners. You play a hand against three bots while a coach explains each decision, with Traditional Chinese and English side by side. I own the product direction, the design system, the tiles and every screen. Claude acts as PM and engineer: I direct it with design specs, review what it builds in the browser, and decide what ships.
          </p>
          <p className={`${BODY} w-full`}>
            It's a side project and a deliberately scrappy one. I wanted to see how far one designer can take an idea from first sketch to a working product with AI and code, keeping design quality as the constraint.
          </p>
        </div>
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${FONT} gap-x-[24px] md:gap-x-[32px] gap-y-[20px] sm:gap-y-[24px] items-start leading-[normal] text-[12px] sm:text-[14px] md:text-[16px] lg:w-[360px]`}>
          {meta.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px]">
              <p className="text-[#666]">{k}</p>
              <p className="text-[#767676]">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-3 gap-[20px] sm:gap-[24px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px] ${FONT}`}>
        {items.map((i) => (
          <div key={i.h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[12px] sm:gap-[14px] ${FONT}`}>
            <Icon icon={i.icon} />
            <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] md:text-[18px] leading-[normal] m-0">{i.h}</p>
            <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] md:leading-[22px] m-0">{i.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- how I work ----------
function Process() {
  const steps: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: Compass, h: "Direct", t: "I write the design intent as a spec: layout, states, spacing, motion." },
    { icon: Layers, h: "Build", t: "Claude implements it in React and the shared tokens." },
    { icon: MousePointerClick, h: "Review", t: "I open the running build, look at real screens and send corrections." },
    { icon: GitCommitHorizontal, h: "Ship", t: "Every change is a small commit, so any direction can be compared or undone." },
  ];
  return (
    <Section>
      <Head label="My process" title="From idea to a working game, in a tight loop." />
      <p className={`${BODY} w-full`}>
        The project has 69 commits in its first three days. The rhythm is the point: short specs, a running build to react to, and small reversible steps. It's how I work when there's no team, no tickets and no handoff.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {steps.map((s) => (
          <div key={s.h} className={`${PANEL} p-[16px] sm:p-[20px] flex flex-col gap-[10px] sm:gap-[12px] ${FONT}`}>
            <Icon icon={s.icon} />
            <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] leading-[normal]">{s.h}</p>
            <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px]">{s.t}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------- design system ----------
const SWATCHES: { name: string; hex: string; use: string; ink?: boolean }[] = [
  { name: "Signboard green", hex: "#1f6e4a", use: "Primary, structure", ink: true },
  { name: "Vermilion", hex: "#c62a2f", use: "Your turn, win, coach pick", ink: true },
  { name: "Maroon", hex: "#7a1f2b", use: "Flowers", ink: true },
  { name: "Paper", hex: "#f2ebdb", use: "Background" },
];

function Sw({ s }: { s: (typeof SWATCHES)[number] }) {
  return (
    <div className="flex flex-col gap-[8px] min-w-0">
      <div className="h-[56px] sm:h-[72px] rounded-[10px] sm:rounded-[12px] border border-[#00000010]" style={{ background: s.hex }} />
      <div className={`${FONT} flex flex-col gap-[2px]`}>
        <p className="text-[#666] text-[12px] sm:text-[14px] leading-[normal]">{s.name}</p>
        <p className="text-[#8c8c8c] text-[11px] sm:text-[12px] leading-[normal]">{s.hex} · {s.use}</p>
      </div>
    </div>
  );
}

const TS_VARS = { '--hk-green': '#1f6e4a', '--hk-red': '#c62a2f', '--suit-dots': '#23457a', '--tile-face': '#fffaf0' } as React.CSSProperties;

function TileChip({ tile, w }: { tile: number; w: number }) {
  return (
    <span className="inline-block rounded-[6px] border border-[#cdbf9f] bg-[#fffaf0] p-[2px] shadow-[0_3px_0_#cdbf9f]" style={{ width: w, height: Math.round(w * 1.34) }}>
      <TileArt tile={tile} className="size-full" />
    </span>
  );
}


// ---------- action signs (redrawn from the game's pong / chow / flower / win bursts) ----------
const INK = '#c62a2f', CREAM = '#fbf6ea', GREEN = '#1f6e4a', MAROON = '#7a1f2b';
const SERIF = "'Noto Serif TC','Songti TC','Noto Serif CJK TC','PMingLiU',serif";
function starPoints(cx: number, cy: number, rx: number, ry: number, spikes = 18) {
  const jitter = [1, 0.9, 1.05, 0.94, 1, 0.88, 1.04, 0.96, 1, 0.92, 1.06, 0.9, 1, 0.95, 1.03, 0.9, 1, 0.94];
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    const k = i % 2 === 0 ? jitter[(i / 2) % jitter.length] : 0.72;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return pts.join(' ');
}
function ActionSign({ kind, zh, en }: { kind: 'banner' | 'oval' | 'burst'; zh: string; en: string }) {
  const txt = kind === 'burst' ? INK : CREAM;
  const vb = kind === 'burst' ? '0 0 232 172' : kind === 'banner' ? '0 0 232 118' : '0 0 212 120';
  const cx = kind === 'burst' ? 113 : kind === 'banner' ? 110 : 100;
  const cy = kind === 'burst' ? 86 : kind === 'banner' ? 54 : 55;
  const star = starPoints(113, 86, 104, 74);
  return (
    <figure className={`m-0 flex flex-col items-center gap-[8px] ${FONT}`}>
      <svg viewBox={vb} role="img" aria-label={`${en} sign`} className={kind === 'burst' ? 'w-[150px] sm:w-[170px]' : 'w-[130px] sm:w-[150px]'}>
        {kind === 'burst' && (<><polygon points={star} fill={INK} transform="translate(6 6)" /><polygon points={star} fill={CREAM} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></>)}
        {kind === 'banner' && (<>
          <path d="M24 14 H196 Q182 34 196 54 Q182 74 196 94 H24 Q38 74 24 54 Q38 34 24 14 Z" fill={INK} opacity=".35" transform="translate(5 5)" />
          <path d="M24 14 H196 Q182 34 196 54 Q182 74 196 94 H24 Q38 74 24 54 Q38 34 24 14 Z" fill={MAROON} stroke={MAROON} strokeWidth="2" strokeLinejoin="round" />
          <path d="M36 22 H184 Q173 38 184 54 Q173 70 184 86 H36 Q47 70 36 54 Q47 38 36 22 Z" fill="none" stroke={CREAM} strokeWidth="2" strokeLinejoin="round" />
        </>)}
        {kind === 'oval' && (<>
          <ellipse cx="105" cy="60" rx="92" ry="48" fill={INK} opacity=".3" />
          <ellipse cx="100" cy="55" rx="92" ry="48" fill={GREEN} />
          <ellipse cx="100" cy="55" rx="83" ry="40" fill="none" stroke={CREAM} strokeWidth="2" />
        </>)}
        <text x={cx} y={cy + (kind === 'burst' ? 4 : 2)} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={kind === 'burst' ? 54 : 34} fill={txt}>{zh}</text>
        <text x={cx} y={cy + (kind === 'burst' ? 30 : 24)} textAnchor="middle" fontFamily="'Work Sans',sans-serif" fontWeight={800} fontSize={kind === 'burst' ? 17 : 14} letterSpacing=".6" fill={txt}>{en.toUpperCase()}</text>
      </svg>
    </figure>
  );
}
function ActionSigns() {
  return (
    <div className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[16px] ${FONT}`}>
      <div className="flex flex-col gap-[8px]">
        <p role="heading" aria-level={3} className={LABEL}>Action signs</p>
        <p className={`${BODY} w-full`}>When someone claims a tile, a sign stamps onto the table, borrowed from Hong Kong shopfront boards. A maroon banner for pong and kong, a green oval for chow and flower, and a red starburst with a print shadow for a win. Each is bilingual and plays for under half a second.</p>
      </div>
      <div className="flex flex-wrap items-end gap-x-[24px] gap-y-[16px]">
        <ActionSign kind="banner" zh="碰" en="Pong!" />
        <ActionSign kind="banner" zh="槓" en="Kong!" />
        <ActionSign kind="oval" zh="上" en="Chow!" />
        <ActionSign kind="oval" zh="花" en="Flower!" />
        <ActionSign kind="burst" zh="食糊" en="Win!" />
      </div>
    </div>
  );
}

function DesignSystem() {
  const steps = [4, 8, 12, 16];
  const rules: [string, string][] = [
    ["4px grid", "Spacing uses only 4, 8, 12 and 16. No one-off values."],
    ["Bilingual labels", "Every tile, action and pattern pairs Traditional Chinese with English."],
    ["Short motion", "0.3 to 0.45s, one idea at a time, off under reduced motion."],
    ["Visible, never hidden", "Disabled buttons stay on screen at reduced opacity."],
  ];
  return (
    <Section>
      <Head label="Design system" title="A look taken from Hong Kong signboards." />
      <p className={`${BODY} w-full`}>
        The system is built on shadcn/ui and customized into a Hong Kong signage look: cream paper, signboard green, vermilion, double-rule frames, round seals and a circle lattice. I defined the tokens and motifs, then wrote the rules down as a short spec that Claude reads before it touches any UI, so each new screen is checked against the same system.
      </p>
      <div className={`${PANEL} p-[16px] sm:p-[24px] md:p-[32px] flex flex-col gap-[28px] sm:gap-[36px]`} style={TS_VARS}>
        <div className="flex flex-col gap-[12px]">
          <p role="heading" aria-level={3} className={LABEL}>Color</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[12px] sm:gap-[16px] md:gap-[24px]">{SWATCHES.map((s) => <Sw key={s.name} s={s} />)}</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[28px] sm:gap-[36px]">
          <div className="flex flex-col gap-[12px]">
            <p role="heading" aria-level={3} className={LABEL}>Tiles</p>
            <p className={`${BODY} w-full`}>Flat vector faces redrawn in the palette, in four sizes: hand, pond, melds and inline in text.</p>
            <div className="flex items-end gap-[8px] flex-wrap">
              <TileChip tile={18} w={46} /><TileChip tile={13} w={46} /><TileChip tile={25} w={46} /><TileChip tile={33} w={46} />
              <TileChip tile={13} w={28} /><TileChip tile={25} w={22} />
              <span className="inline-block rounded-[6px] border border-[#2f7d57] bg-[#2f7d57] shadow-[0_3px_0_#cdbf9f]" style={{ width: 46, height: 62 }} />
            </div>
          </div>
          <div className="flex flex-col gap-[12px]">
            <p role="heading" aria-level={3} className={LABEL}>Spacing</p>
            <p className={`${BODY} w-full`}>A 4px grid with four steps. One exception is documented: 20px above the hand so a lifted tile and its coach tag aren't clipped.</p>
            <div className="flex items-end gap-[16px]">
              {steps.map((s) => (
                <div key={s} className={`flex flex-col items-center gap-[6px] ${FONT} text-[#8c8c8c] text-[12px]`}>
                  <span className="block bg-[#1f6e4a] rounded-[3px]" style={{ width: s * 2, height: s * 2 }} />{s}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[28px] sm:gap-[36px]">
          <div className="flex flex-col gap-[12px]">
            <p role="heading" aria-level={3} className={LABEL}>Motifs</p>
            <p className={`${BODY} w-full`}>A round seal marks seats and turns. A double-rule frame is the signboard, and a red one marks the active turn.</p>
            <div className="flex items-center gap-[16px] flex-wrap">
              <span className="inline-flex items-center justify-center size-[44px] rounded-full bg-[#c62a2f] text-[#fbf6ea] text-[20px] font-bold" style={{ boxShadow: 'inset 0 0 0 2px #fbf6ea, 0 0 0 1.5px #c62a2f' }}>東</span>
              <span className="inline-flex items-center justify-center size-[44px] rounded-full bg-[#1f6e4a] text-[#fbf6ea] text-[20px] font-bold" style={{ boxShadow: 'inset 0 0 0 2px #fbf6ea, 0 0 0 1.5px #1f6e4a' }}>南</span>
              <span className="inline-block w-[120px] h-[44px] rounded-[4px] bg-[#fffaf0] border-[1.5px] border-[#1f6e4a]" style={{ boxShadow: 'inset 0 0 0 3px #fffaf0, inset 0 0 0 4.5px #1f6e4a' }} />
              <span className="inline-block w-[120px] h-[44px] rounded-[4px] bg-[#fffaf0] border-[1.5px] border-[#c62a2f]" style={{ boxShadow: 'inset 0 0 0 3px #fffaf0, inset 0 0 0 4.5px #c62a2f' }} />
            </div>
          </div>
          <div className="flex flex-col gap-[12px]">
            <p role="heading" aria-level={3} className={LABEL}>Type</p>
            <p className={`${BODY} w-full`}>Noto Serif TC for large Chinese display, Noto Sans TC for tiles and labels, Archivo for English display and Inter for body text.</p>
          </div>
        </div>
      </div>
      <ActionSigns />
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full`}>
        {rules.map(([h, t]) => (
          <div key={h} className={`${PANEL} p-[16px] sm:p-[20px] flex flex-col gap-[6px] ${FONT}`}>
            <p className="text-[#666] text-[14px] sm:text-[16px] leading-[normal]">{h}</p>
            <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px]">{t}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[12px] w-full">
        <Head label="Responsive" title="One system, every breakpoint." />
        <p className={`${BODY} w-full`}>Tiles, panels and the coach scale from a wide desktop down to a phone. The table reflows, the sidebar becomes a menu and the whole board stays readable at a glance.</p>
        <ClipPlayer src={bpClip} webm={bpWebm} label="Screen recording of the game resizing from 1920 pixels down to 390 pixels" caption="The same game resized from 1920px down to 390px, with the breakpoint named as it changes." />
      </div>
    </Section>
  );
}

// ---------- decisions ----------

// ---------- why ----------
// Add your own screenshots: import them and set `src`. Blur usernames first.
const POSTS: Post[] = [
  { src: whyPost1, source: 'Reddit · r/Mahjong', caption: 'A beginner asking for a guide that takes the rules little by little.', alt: 'Reddit post titled "can you explain to me like in 5 how to play?"' },
  { src: whyPost2, source: 'Reddit · r/Mahjong', caption: 'Someone drawn to Hong Kong style but stuck on the scoring.', alt: 'Reddit post titled "Thinking about Hong Kong Mahjong but struggling with scoring"' },
];
const QUOTES: [string, string][] = [
  ["none of the youtube videos ive watched explain how to play", "r/Mahjong"],
  ["I am looking for a simple explanation of the scoring so I don't give up learning it just because I can't understand it.", "r/Mahjong"],
  ["Are there any mahjong classes in SF?", "r/AskSF"],
];
const COMPS: { src: string; source: string; caption: string; alt: string }[] = [
  { src: compHk, source: 'mahjonggame.hk · Training mode', caption: 'Hong Kong rules with tile hints each turn, built around multiplayer and tournaments.', alt: 'A Hong Kong mahjong web app table with a green felt board and the player hand at the bottom' },
  { src: compM4fGame, source: 'Mahjong 4 Friends · Single player', caption: 'Play against bots, with Scoring, Undo, Proceed and Call buttons.', alt: 'A single-player mahjong table with Proceed and Call buttons' },
  { src: compM4fGuide, source: 'Mahjong 4 Friends · Learn', caption: 'Rules live in separate written guides, away from the table.', alt: 'A long written guide titled How to Play Chinese Mahjong' },
];
const GAPS: [string, string][] = [
  ["Learning means reading", "Guides sit apart from the game, so you read first and play later."],
  ["Hints without reasons", "You can see what to discard or call, with little on why."],
  ["The opening is skipped", "Seats, dice and the deal can shape your faan, but they're rarely explained."],
  ["No glossary at the table", "Terms like pong and chow aren't defined beside the board, when you need them."],
  ["Built for winning", "Tournaments, leaderboards and win rate come first. Learning comes second."],
];
function Why() {
  return (
    <Section>
      <Head label="Why a mahjong AI coach?" title="People want to learn, and nothing teaches them." />
      <p className={`${BODY} w-full`}>
        Hong Kong style mahjong is having a moment, and a lot of people in my city want to learn it. The same question shows up across Reddit and social media: how do I even start? Rules are passed down at the table, and most beginners don't have a table. And even if you're familiar with mahjong, there's still a biiig learning curve. It takes a couple of games before the rules and the hand combinations start to feel familiar.
      </p>
      <SocialProof posts={POSTS} cols={2} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {QUOTES.map(([q, src]) => (
          <figure key={q} className={`${PANEL} p-[16px] sm:p-[20px] m-0 flex flex-col justify-between gap-[12px] ${FONT}`}>
            <blockquote className="m-0 text-[#666] text-[14px] sm:text-[14px] leading-[22px] sm:leading-[24px]">“{q}”</blockquote>
            <figcaption className="text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px]">{src}</figcaption>
          </figure>
        ))}
      </div>
      <div className="flex flex-col gap-[16px] w-full">
        <p role="heading" aria-level={3} className={LABEL}>What exists today</p>
        <p className={`${BODY} w-full`}>A few web apps already teach Hong Kong style. From my own review of them, they leave the same gaps.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
          {COMPS.map((c) => (
            <figure key={c.source} className={`${PANEL} bg-[#f6f6f6] p-[10px] sm:p-[12px] m-0 flex flex-col gap-[8px] ${FONT}`}>
              <img src={c.src} alt={c.alt} className="block w-full h-auto rounded-[10px]" loading="lazy" />
              <figcaption className="text-[#767676] text-[11px] sm:text-[12px] px-[2px]"><span className="text-[#8c8c8c] tracking-[0.42px] text-[11px] sm:text-[11px]">{c.source}</span><br />{c.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
          {GAPS.map(([h, t]) => (
            <div key={h} className={`${PANEL} p-[14px] sm:p-[18px] flex flex-col gap-[6px] ${FONT}`}>
              <p className="m-0 text-[#666] text-[14px] sm:text-[14px] leading-[normal]">{h}</p>
              <p className="m-0 text-[#767676] text-[12px] sm:text-[12px] leading-[18px] sm:leading-[20px]">{t}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] w-full">
        <p role="heading" aria-level={3} className={LABEL}>Why I built it this way</p>
        <p className={`${BODY} w-full`}>
          Those gaps pointed me toward a game you play rather than a guide you read. You sit at a table against three bots while a coach explains each move as it happens, so you learn by playing instead of reading first, every suggestion arrives with its reason, the opening is part of the game, and terms open beside the board right when you need them. I also built it around learning instead of ranking, since that is the part the existing apps leave out.
        </p>
      </div>
      <p className={`${BODY} w-full text-[11px] sm:text-[12px]`}>
        Press has been tracking the revival too: {' '}
        <a className="underline decoration-dotted" href="https://www.scmp.com/postmag/culture/article/3342450/how-mahjong-keeps-finding-new-tables-one-tile-time" target="_blank" rel="noreferrer">SCMP PostMag</a>,{' '}
        <a className="underline decoration-dotted" href="https://ctvnews.ca/lifestyle/article/how-mahjong-a-centuries-old-chinese-game-is-gaining-new-fans-in-canada" target="_blank" rel="noreferrer">CTV News</a> and{' '}
        <a className="underline decoration-dotted" href="https://restofworld.org/2026/mahjong-san-fancisco-tech-chinese-culture/" target="_blank" rel="noreferrer">Rest of World</a>.
      </p>
    </Section>
  );
}

// ---------- product in motion ----------
function InMotion() {
  return (
    <Section>
      <Head label="The product" title="A tour of how it plays." />
      <div className="grid grid-cols-1 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        <ClipPlayer src={playClip} webm={playWebm} label="Screen recording of a turn" caption="A turn: pick the coach's tile, discard, and a bot calls pong. The coach explains each move." />
      </div>
    </Section>
  );
}

function Decisions() {
  const items: { icon: LucideIcon; h: string; change: string; why: string; img?: boolean; wide?: boolean }[] = [
    { icon: Palette, h: "Choose a direction by trying four", change: "Built four looks in one day, then settled on Hong Kong signage.", why: "Comparing real builds beat debating mockups." },
    { icon: Brain, h: "The coach explains, the engine calculates", change: "A tested rules engine does the math. The language model only explains it.", why: "Beginners can't spot a wrong coach, so the numbers must be right." },
    { icon: Languages, h: "Chinese and English together", change: "Every tile and action is bilingual. Terms open a plain-English definition on click.", why: "Learners need the real terms before they can read them." },
    { icon: LayoutGrid, h: "The whole table in one glance", change: "The desktop layout never scrolls, and tiles scale with window height.", why: "Mahjong is read as a whole table, and scrolling breaks that." },
    { icon: MousePointerClick, h: "Show the next step, don't hide it", change: "Discard is always visible, disabled until you pick a tile. The coach's pick is tagged.", why: "Beginners shouldn't hunt for what to do next.", wide: true },
    { icon: Hourglass, h: "An opening that teaches the table", change: "A new game starts with drawing winds, washing tiles, dice and the deal.", why: "It teaches seats and dealing at the reader's pace.", img: true },
  ];
  return (
    <Section>
      <Head label="Design decisions" title="The choices that shaped it." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {items.map((i) => (
          <div key={i.h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex ${i.img ? 'flex-col md:flex-row md:col-span-2 gap-[16px] md:gap-[24px] md:items-center' : `flex-col gap-[12px] sm:gap-[14px] ${i.wide ? 'md:col-span-2' : ''}`} ${FONT}`}>
            <div className={`flex flex-col gap-[12px] sm:gap-[14px] ${i.img ? 'md:w-[38%] shrink-0' : ''}`}>
              <Icon icon={i.icon} />
              <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] md:text-[18px] leading-[normal] m-0">{i.h}</p>
              <div className="flex flex-col gap-[4px]">
                <p className="text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px] leading-[normal] m-0">What I changed</p>
                <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] md:leading-[22px] m-0">{i.change}</p>
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px] leading-[normal] m-0">Why</p>
                <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] md:leading-[22px] m-0">{i.why}</p>
              </div>
            </div>
            {i.img && (
              <div className="w-full md:flex-1 min-w-0"><ClipPlayer src={openingClip} webm={openingWebm} label="Screen recording of the four opening steps: drawing seats, washing the tiles, rolling the dice, dealing" caption="The four steps: draw seats, wash the tiles, roll the dice, deal." /></div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------- stack ----------
// Brand marks that aren't in the icon set are shipped as images.
const IMAGE_LOGOS: Record<string, string> = { Exa: exaLogo };
function Logo({ name }: { name: string }) {
  const l = LOGOS[name];
  const img = IMAGE_LOGOS[name];
  if (!l && img) {
    return (
      <div className={`flex flex-col items-center gap-[8px] ${FONT}`} title={name}>
        <span className="inline-flex size-[56px] sm:size-[64px] items-center justify-center rounded-[14px] bg-white">
          <img src={img} alt={name} className="size-[28px] sm:size-[32px] object-contain" />
        </span>
        <span className="text-[#767676] text-[11px] sm:text-[12px] leading-[normal] text-center">{name}</span>
      </div>
    );
  }
  return (
    <div className={`flex flex-col items-center gap-[8px] ${FONT}`} title={name}>
      <span className="inline-flex size-[56px] sm:size-[64px] items-center justify-center rounded-[14px] bg-white">
        <svg viewBox="0 0 24 24" role="img" aria-label={name} className="size-[28px] sm:size-[32px]" fill={l.hex === '#000000' ? '#1a1a1a' : l.hex}><path d={l.path} /></svg>
      </span>
      <span className="text-[#767676] text-[11px] sm:text-[12px] leading-[normal] text-center">{name}</span>
    </div>
  );
}
function Stack() {
  const groups: { h: string; logos: string[]; note?: string }[] = [
    { h: "Front end", logos: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "Lucide"] },
    { h: "Design", logos: ["Figma"], note: "Illustrations, moodboarding and a competitive audit of other apps' components." },
    { h: "Rules engine", logos: ["JavaScript"], note: "Plain JavaScript with no dependencies, covered by unit tests." },
    { h: "Research", logos: ["Exa", "ChatGPT"], note: "Exa and ChatGPT for competitive analysis and cross-checking the rules." },
    { h: "Coach", logos: ["Claude"], note: "Explains what the engine finds, using tools for hand status, discards, claims and scoring." },
    { h: "Workflow", logos: ["GitHub"], note: "Small commits, with each design iteration pinned by commit." },
  ];
  return (
    <Section>
      <Head label="Tech stack" title="Plain, small and testable." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {groups.map((g) => (
          <div key={g.h} className={`${PANEL} p-[16px] sm:p-[20px] flex flex-col gap-[14px] ${FONT} ${g.logos.length > 3 ? 'sm:col-span-2' : ''}`}>
            <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] leading-[normal] m-0">{g.h}</p>
            <div className="flex flex-wrap gap-x-[16px] sm:gap-x-[22px] gap-y-[14px]">
              {g.logos.map((n) => <Logo key={n} name={n} />)}
            </div>
            {g.note && <p className="m-0 text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px]">{g.note}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------- prompts ----------
const CASES: PromptCase[] = [
  {
    area: 'Visual direction',
    prompt: "Restyle the product as Hong Kong street signage. Use a jade green primary and a signal red accent on a paper background. Set display type in a Chinese serif and pair every Chinese label with English. Frame panels as double-rule signboards, and use seals for seats and turn markers.",
    before: baDirB, after: baDirA, beforeLabel: 'Before', afterLabel: 'After',
    caption: 'From generic warm neutrals to a look that comes from where the game comes from.',
    alt: 'Before: warm neutral UI. After: Hong Kong signage look with green board and red accents.',
  },
  {
    area: 'Tile design',
    prompt: "Replace text-only tiles with flat vector faces: dots, bamboo, bird, framed white dragon, flowers and seasons. Keep honors as serif glyphs, and keep suit colors consistent with the palette.",
    before: baTilB, after: baTilA, beforeLabel: 'Before', afterLabel: 'After',
    caption: 'Suits are recognizable at a glance, which matters most for beginners.',
    alt: 'Before: tiles with Chinese characters and English captions only. After: flat illustrated suit faces.',
  },
  {
    area: 'The opening',
    prompt: "When a new game starts, run the table ritual as a guided sequence: draw seat winds, wash the tiles, roll three dice, deal. Caption each step in plain English and explain why it matters, such as how your seat wind sets who deals first. Advance on Next and keep Skip available.",
    before: baOpenB, after: baOpenA, beforeLabel: 'Before', afterLabel: 'After',
    caption: 'Before the first tile, players see how a table is set up and why their seat matters.',
    alt: 'Before: the game starts straight on the board. After: a step-by-step opening explaining how seats are drawn.',
  },
  {
    area: 'Coach with glossary and visuals',
    prompt: "Replace plain-text coach tips with visual ones: show example tiles inline instead of characters. Underline mahjong terms with a dotted rule, and open a plain-English definition with example tiles on click.",
    before: baChatB, after: baChatA, beforeLabel: 'Before', afterLabel: 'After',
    caption: 'Example tiles replace characters, and every term opens a plain-English definition.',
    alt: 'Before: coach text with characters only. After: inline tiles and a Pong definition popover.',
  },
  {
    area: 'Discards',
    prompt: "The discard pile gets crowded fast, and it was getting hard to read. Fit each player's pile to the space they have, show a +N chip when tiles overflow, and add an All discards button that opens the full list by player or by tile.",
    before: baDiscB, after: baDiscA, beforeLabel: 'Before', afterLabel: 'After',
    caption: 'Piles stay readable as the game goes on, and every discard is one click away.',
    alt: 'Before: discard piles crowd the board. After: piles fit their space with +N chips and an All discards button.',
  },
];
const MORE: [string, string][] = [
  ["Interaction", "Change glossary disclosure from hover to click so definitions behave identically on pointer and touch devices. Keep terms visibly interactive with a dotted underline."],
  ["Motion", "Add signboard-style bursts for pong, kong, chow, flower and win. Keep durations between 0.3 and 0.45s with ease-out easing, and disable all motion under prefers-reduced-motion."],
];
function Prompts() {
  return (
    <Section>
      <Head label="Prompt to product" title="How I brief the engineer." />
      <p className={`${BODY} w-full`}>
        I write prompts as short design specs, using the vocabulary I'd use with a developer: tokens, states, hierarchy, breakpoints and motion timing. Each one below is paraphrased from a real change, shown with the screens before and after. Drag the handle to compare.
      </p>
      <div className="flex flex-col gap-[16px] w-full">
        {CASES.map((c) => <PromptDemo key={c.area} c={c} />)}
      </div>
      <div className="flex flex-col gap-[12px] w-full">
        {MORE.map(([h, t]) => (
          <div key={h} className={`${PANEL} p-[16px] sm:p-[20px] md:p-[24px] flex flex-col gap-[10px] ${FONT}`}>
            <p className="text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px] leading-[normal]">{h}</p>
            <p className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px] leading-[20px] sm:leading-[22px] md:leading-[24px]">“{t}”</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Next() {
  const rows: [string, string][] = [
    ["Test with all kinds of players", "Stay scrappy: put it in front of complete beginners, casual players and people who grew up at the table, and watch where each one gets stuck."],
    ["Tune the hand-holding", "Use that feedback to find the balance between learning and enjoyment, and the right amount of guidance for each level."],
  ];
  const build: string[] = [
    "Danger warnings when a discard could feed an opponent, and a first-game tutorial.",
    "A review after each game, and drills for the hands players get wrong most.",
  ];
  return (
    <Section>
      <Head label="Next steps" title="What I'd consider next." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {rows.map(([h, t]) => (
          <div key={h} className={`${PANEL} p-[16px] sm:p-[20px] flex flex-col gap-[6px] ${FONT}`}>
            <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] leading-[normal] m-0">{h}</p>
            <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] m-0">{t}</p>
          </div>
        ))}
        <div className={`${PANEL} p-[16px] sm:p-[20px] sm:col-span-2 flex flex-col gap-[12px] ${FONT}`}>
          <p role="heading" aria-level={3} className="text-[#666] text-[14px] sm:text-[16px] leading-[normal] m-0">What to build</p>
          <ul className="m-0 pl-[20px] flex flex-col gap-[6px] list-disc marker:text-[#8c8c8c]">
            {build.map((t) => (
              <li key={t} className="text-[#767676] text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px]">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

interface Props { isOpen: boolean; onClose: () => void; inline?: boolean }

export function MahjongCoachPopup({ isOpen, inline = false }: Props) {
  if (!isOpen || !inline) return null;
  return (
    <div className="content-stretch flex flex-col tracking-[0.42px] gap-[80px] sm:gap-[120px] md:gap-[170px] items-start relative shrink-0 w-full">
      <div className="flex flex-col gap-[24px] sm:gap-[32px] w-full">
        <Reveal><Frame /></Reveal>
        <Reveal><Hero /></Reveal>
        <div className="mt-[16px] sm:mt-[24px] md:mt-[32px]"><Reveal><Overview /></Reveal></div>
      </div>
      <Reveal><Why /></Reveal>
      <Reveal><InMotion /></Reveal>
      <Reveal><Process /></Reveal>
      <Reveal><DesignSystem /></Reveal>
      <Reveal><Decisions /></Reveal>
      <Reveal><Stack /></Reveal>
      <Reveal><Prompts /></Reveal>
      <Reveal><Next /></Reveal>
    </div>
  );
}
