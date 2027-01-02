import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { ResultPanel, ResultHighlight } from './ResultPanel';
import { Shuffle, Compass, Rocket, Map as MapIcon, Scale, Users, Repeat, User, Bluetooth, Gamepad2, Monitor, Settings2, LayoutGrid, Accessibility, Tv, Smartphone, Globe, MousePointer2, Keyboard, Hand, Layers, Expand, Brain, Network } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import laptopImg from "../../assets/settings_laptop.webp";
import beforeMobile from "../../assets/settings_before_mobile.webp";
import beforeConsole from "../../assets/settings_before_console.webp";
import beforePc from "../../assets/settings_before_pc.webp";
import beforeWebapp from "../../assets/settings_before_webapp.webp";
import beforeWebsite from "../../assets/settings_before_website.webp";
import { BeforeGallery } from "./BeforeGallery";
import type { BeforeScreen } from "./BeforeGallery";
import { ROG, LAPTOP } from "./DeviceShot";
import handheldVideo from "../../assets/settings_handheld.mp4";
import handheldPoster from "../../assets/settings_handheld_poster.webp";
import pcVideo from "../../assets/settings_pc.mp4";
import pcPoster from "../../assets/settings_pc_poster.webp";
import designImg from "../../assets/settings_design.webp";
import phoneFrame from "../../assets/phone_frame.webp";
import mobileVideo from "../../assets/settings_mobile.mp4";
import mobilePoster from "../../assets/settings_mobile_poster.webp";

const LABEL = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative shrink-0 text-[#666] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] tracking-[0.42px]";
const BIG = "leading-[normal] min-w-full relative shrink-0 text-[#767676] sm:text-[#8c8c8c] text-[18px] sm:text-[24px] md:text-[32px] w-[min-content] whitespace-pre-wrap";
const BODY = "leading-[18px] sm:leading-[20px] md:leading-[22px] relative text-[#767676] text-[12px] sm:text-[14px] md:text-[16px] font-['Work_Sans'] not-italic tracking-[0.42px]";
const IMG = "block w-full h-auto rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";
const PANEL = "bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]";

function Head({ label, title }: { label: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[10px] sm:gap-[13px] md:gap-[16px] items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className={LABEL}>{label}</p>
      <p role="heading" aria-level={2} className={BIG}>{title}</p>
    </div>
  );
}

// Small rounded tile that holds a line icon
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

// Header breadcrumb
function Header() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-[8px] sm:gap-[12px] items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">Redesign</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 675 1">
            <line stroke="#989898" x2="675" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Work_Sans'] leading-[normal] not-italic relative shrink-0 text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">PC app, Smart TV and web</p>
    </div>
  );
}

// Hero: the shipped PC app settings on a laptop
function Hero() {
  return (
    <div className="relative w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] p-[16px] sm:p-[28px] md:p-[40px] box-border">
      <div className="mx-auto w-full max-w-[860px]">
        <img src={laptopImg} alt="The redesigned Xbox Settings in the PC app, with six categories in the left navigation" width={1109} height={609} className="block w-full h-auto" />
      </div>
    </div>
  );
}

// Overview + role
function Overview() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-[24px] sm:gap-[32px] md:gap-[40px] items-start relative shrink-0 w-full">
      <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-full sm:flex-[1_0_0]">
        <p role="heading" aria-level={2} className={LABEL}>Overview</p>
        <p className={`${BODY} w-full`}>I redesigned Xbox Settings for the PC app, Smart TV and web app, with handheld and mobile breakpoints in mind. With product and engineering partners, I defined one structure and navigation pattern that scales across devices and inputs, then refined it in working code.</p>
      </div>
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[24px] sm:gap-[30px] md:gap-[38px] items-start leading-[normal] not-italic relative shrink-0 text-[12px] sm:text-[14px] md:text-[16px] tracking-[0.42px]">
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
          <p className="text-[#666]">Role</p>
          <p className="text-[#767676]">Product Designer, Xbox</p>
        </div>
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
          <p className="text-[#666]">Platforms</p>
          <p className="text-[#767676]">PC app, Smart TV, web app</p>
        </div>
        <div className="flex flex-col gap-[6px] sm:gap-[7px] md:gap-[8px] items-start w-[140px] sm:w-[150px] md:w-[170px]">
          <p className="text-[#666]">Year</p>
          <p className="text-[#767676]">2026</p>
        </div>
      </div>
    </div>
  );
}

function Summary() {
  const items: { icon: LucideIcon; h: string; t: string; lead?: string }[] = [
    { icon: Shuffle, h: "The problem", t: "Settings was organized differently on every device." },
    { icon: Compass, h: "What I did", t: "Designed one structure that scales across devices and inputs." },
    { icon: Rocket, h: "The result", lead: "Shipped to millions of players", t: "On PC, web and Smart TV, with one structure that scales across devices. NoobFeed and Geeky Gadgets called the reorganized Settings an improvement." },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[20px] sm:gap-x-[24px] gap-y-[32px] sm:gap-y-[40px] md:gap-y-[56px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px] font-['Work_Sans'] tracking-[0.42px]">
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
  );
}

function OverviewGroup() {
  return (
    <div className="flex flex-col gap-[32px] sm:gap-[40px] md:gap-[56px] w-full">
      <Overview />
      <Summary />
    </div>
  );
}

const SETTINGS_BEFORE: BeforeScreen[] = [
  { src: beforeMobile, tall: true, group: "Mobile", l: "Settings", note: "A long list of rows, organized its own way." },
  { src: beforeConsole, group: "Console", l: "Settings", note: "A sidebar of categories with a grid of tiles." },
  { src: beforePc, group: "PC app", l: "Settings", note: "A different category list and dense checkbox rows." },
  { src: beforeWebapp, group: "Web app", l: "Settings", note: "Its own sidebar and option cards." },
  { src: beforeWebsite, group: "Website", l: "Settings", note: "A separate web page with a quick-links list." },
];

// The problem
function Problem() {
  return (
    <Section>
      <Head label="The problem" title="Settings lived in a different place on every device." />
      <p className={`${BODY} w-full`}>Each surface had its own design system, structure and inputs. A player who knew Settings on one device had to relearn where things lived on the next.</p>
      <BeforeGallery screens={SETTINGS_BEFORE} />
    </Section>
  );
}

// Research and auditing
function Research() {
  const work: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: Network, h: "IA mapping audits", t: "Every setting, on every surface." },
    { icon: Scale, h: "Competitive analysis", t: "Windows, Steam and Nintendo Switch." },
    { icon: Users, h: "User research", t: "Findings from 5+ studies." },
    { icon: Repeat, h: "Iteration", t: "Many rounds of IA and design." },
  ];
  const questions = [
    "Where does this belong?",
    "Can players understand its location?",
    "Does that logic hold on another device?",
    "Can new capabilities fit without a restructure?",
  ];
  return (
    <Section>
      <Head label="Research and auditing" title="Every new capability forced us to answer the same questions." />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {work.map((w) => (
          <div key={w.h} className={`${PANEL} p-[14px] sm:p-[18px] md:p-[22px] flex flex-col gap-[14px] sm:gap-[22px]`}>
            <Icon icon={w.icon} tone="white" />
            <div className="flex flex-col gap-[4px] font-['Work_Sans'] tracking-[0.42px]">
              <p role="heading" aria-level={3} className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px] leading-[1.25]">{w.h}</p>
              <p className="text-[#767676] text-[11px] sm:text-[12px] md:text-[14px] leading-[1.35]">{w.t}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-[8px] sm:gap-[10px]">
        {questions.map((q) => (
          <span key={q} className="font-['Work_Sans'] text-[#666] text-[12px] sm:text-[14px] md:text-[16px] tracking-[0.42px] border border-[#e6e6e6] rounded-full px-[14px] py-[8px]">{q}</span>
        ))}
      </div>
      <p className={`${BODY} w-full`}>The real question wasn't how Settings should look on one device. It was what the underlying model should be, wherever it appears.</p>
    </Section>
  );
}

// The design
function Design() {
  const cats: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: User, h: "Account", t: "Your identity and your Xbox" },
    { icon: Bluetooth, h: "Devices & connections", t: "Bluetooth, devices, Wi-Fi" },
    { icon: Settings2, h: "System", t: "The app, software or site itself" },
    { icon: Gamepad2, h: "Play & social", t: "How you play" },
    { icon: LayoutGrid, h: "Apps", t: "Third-party and Xbox extensions" },
    { icon: Accessibility, h: "Accessibility", t: "Easier to see, hear and use" },
  ];
  const principles: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: Brain, h: "A predictable mental model", t: "Reuse what already works." },
    { icon: Expand, h: "Room to expand", t: "Six categories for every endpoint." },
    { icon: Layers, h: "Consistent, not identical", t: "Same groupings, adaptive content." },
  ];
  return (
    <Section>
      <Head label="The design" title="Six top-level categories that work on every device." />
      <img src={designImg} alt="The redesigned Xbox Settings in the PC app, showing the six top-level categories" width={1600} height={1020} loading="lazy" decoding="async" className={IMG} />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {cats.map((c) => (
          <div key={c.h} className={`${PANEL} p-[14px] sm:p-[20px] md:p-[24px] flex flex-col gap-[14px] sm:gap-[26px]`}>
            <Icon icon={c.icon} tone="white" />
            <div className="flex flex-col gap-[4px] font-['Work_Sans'] tracking-[0.42px]">
              <p role="heading" aria-level={3} className="text-[#666] text-[12px] sm:text-[16px] md:text-[18px] leading-[1.2]">{c.h}</p>
              <p className="text-[#767676] text-[11px] sm:text-[12px] md:text-[14px] leading-[1.35]">{c.t}</p>
            </div>
          </div>
        ))}
      </div>
      <p className={`${BODY} w-full`}>The hardest part was aligning teams on what earns top-level placement. When one team wanted their feature at the top, we weighed the contexts where that made sense. Audits, competitive analysis and scenario testing settled it.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] sm:gap-[24px] w-full border-t border-[#ebebeb] pt-[20px] sm:pt-[24px] font-['Work_Sans'] tracking-[0.42px]">
        {principles.map((p) => (
          <div key={p.h} className="flex gap-[12px] items-start">
            <Icon icon={p.icon} />
            <div className="flex flex-col gap-[4px]">
              <p role="heading" aria-level={3} className={LABEL}>{p.h}</p>
              <p className={BODY}>{p.t}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Across devices
function Devices() {
  const devices: { icon: LucideIcon; h: string }[] = [
    { icon: Monitor, h: "PC app" },
    { icon: Tv, h: "Smart TV" },
    { icon: Globe, h: "Web app" },
    { icon: Gamepad2, h: "Handheld" },
    { icon: Smartphone, h: "Mobile" },
  ];
  const inputs: { icon: LucideIcon; h: string }[] = [
    { icon: Hand, h: "Tap" },
    { icon: Keyboard, h: "Keyboard" },
    { icon: MousePointer2, h: "Mouse" },
    { icon: Gamepad2, h: "Controller" },
  ];
  return (
    <Section>
      <Head label="Across devices" title="Same groupings everywhere. The content inside adapts." />
      <div className={`${PANEL} p-[16px] sm:p-[28px] md:p-[36px] flex flex-col gap-[20px] sm:gap-[28px]`}>
        <div className="flex flex-wrap gap-[6px] sm:gap-[8px]">
          {["Account", "Devices & connections", "System", "Play & social", "Apps", "Accessibility"].map((c) => (
            <span key={c} className="font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] bg-white rounded-full px-[12px] py-[6px] tracking-[0.42px]">{c}</span>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-[12px] sm:gap-[16px] md:gap-[24px]">
          {devices.map((d) => (
            <div key={d.h} className="flex flex-col items-center gap-[8px] sm:gap-[10px]">
              <span aria-hidden className="w-full aspect-[4/3] rounded-[10px] sm:rounded-[14px] bg-white flex items-center justify-center text-[#8c8c8c]">
                <d.icon className="size-[20px] sm:size-[30px]" strokeWidth={1.25} />
              </span>
              <span className="font-['Work_Sans'] text-[#767676] text-[11px] sm:text-[12px] tracking-[0.42px] text-center leading-[1.2]">{d.h}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[8px] sm:gap-[10px] pt-[16px] sm:pt-[20px] border-t border-[#ececec]">
          <span className="font-['Work_Sans'] text-[#767676] text-[11px] sm:text-[12px] tracking-[0.42px] mr-[4px]">Every device supports the inputs it has:</span>
          {inputs.map((i) => (
            <span key={i.h} className="inline-flex items-center gap-[6px] font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] bg-white rounded-full pl-[10px] pr-[12px] py-[6px] tracking-[0.42px]">
              <i.icon className="size-[14px] text-[#8c8c8c]" strokeWidth={1.5} aria-hidden />{i.h}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        <div className="flex gap-[12px] items-start font-['Work_Sans'] tracking-[0.42px]">
          <Icon icon={Monitor} />
          <div className="flex flex-col gap-[4px]"><p className={LABEL}>PC app</p><p className={BODY}>A lower-density Xbox mode that also shifts Windows toward a gaming-friendly experience.</p></div>
        </div>
        <div className="flex gap-[12px] items-start font-['Work_Sans'] tracking-[0.42px]">
          <Icon icon={Globe} />
          <div className="flex flex-col gap-[4px]"><p className={LABEL}>Web app</p><p className={BODY}>Fullscreen Mode and Desktop Mode instead, since it isn't tied to Windows.</p></div>
        </div>
      </div>
    </Section>
  );
}

// Video inside a phone frame (frame image has a transparent screen; video sits underneath)
function PhoneVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const W = 640, H = 1285, sc = { x: 43, y: 38, w: 554, h: 1207 };
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div className="relative mx-auto w-[150px] sm:w-[130px] md:w-[170px] lg:w-[190px]" style={{ aspectRatio: `${W} / ${H}` }}>
      <div
        className="absolute bg-[#131417] overflow-hidden"
        style={{ left: pct(sc.x - pad, W), top: pct(sc.y - pad, H), width: pct(sc.w + pad * 2, W), height: pct(sc.h + pad * 2, H) }}
      >
        <video
          src={src}
          poster={poster}
          aria-label={alt}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-x-0 bottom-0 w-full h-auto pointer-events-none"
        />
      </div>
      <img src={phoneFrame} alt="" width={W} height={H} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

// Video inside the ROG Ally frame (frame image has a transparent screen; video sits underneath)
function HandheldVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const { frame, w, h, screen } = ROG;
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div className="relative mx-auto w-full max-w-[620px]" style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className="absolute bg-black overflow-hidden"
        style={{ left: pct(screen.x - pad, w), top: pct(screen.y - pad, h), width: pct(screen.w + pad * 2, w), height: pct(screen.h + pad * 2, h) }}
      >
        <video src={src} poster={poster} aria-label={alt} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-contain pointer-events-none" />
      </div>
      <img src={frame} alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

// Video inside the laptop frame (frame image has a transparent screen; video sits underneath)
function LaptopVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const { frame, w, h, screen } = LAPTOP;
  const pad = 2;
  const pct = (v: number, t: number) => `${(v / t) * 100}%`;
  return (
    <div className="relative mx-auto w-full max-w-[760px]" style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className="absolute bg-black overflow-hidden"
        style={{ left: pct(screen.x - pad, w), top: pct(screen.y - pad, h), width: pct(screen.w + pad * 2, w), height: pct(screen.h + pad * 2, h) }}
      >
        <video src={src} poster={poster} aria-label={alt} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      </div>
      <img src={frame} alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}

// Scenarios
function Scenarios() {
  const scenarios: { icon: LucideIcon; who: string; text: string; span?: string; media?: React.ReactNode }[] = [
    {
      icon: Gamepad2, who: "Handheld", text: "I'm a handheld user preparing for offline play before a flight.", span: "sm:col-span-2",
      media: <HandheldVideo src={handheldVideo} poster={handheldPoster} alt="Turning on offline play in Xbox Settings on a handheld" />,
    },
    {
      icon: Smartphone, who: "Mobile", text: "I'm a low-vision mobile user looking to turn on high-contrast mode.",
      media: <PhoneVideo src={mobileVideo} poster={mobilePoster} alt="Turning on high-contrast mode in Xbox mobile Settings" />,
    },
    { icon: Monitor, who: "PC", text: "I'm a PC user looking to configure my Cloud Gaming settings.", span: "sm:col-span-3", media: <LaptopVideo src={pcVideo} poster={pcPoster} alt="Configuring Cloud Gaming settings in the Xbox PC app" /> },
  ];
  return (
    <Section>
      <Head label="Testing the design" title="Example scenarios used to test the design." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full">
        {scenarios.map((s) => (
          <div key={s.who} className={`${PANEL} ${s.span ?? ''} p-[18px] sm:p-[22px] md:p-[26px] flex flex-col gap-[16px] sm:gap-[32px] justify-between`}>
            <div className="flex items-center gap-[10px]">
              <Icon icon={s.icon} tone="white" />
              <span className="font-['Work_Sans'] text-[#666] text-[11px] sm:text-[12px] tracking-[0.42px]">{s.who}</span>
            </div>
            {s.media && <div className="flex-1 flex items-center justify-center w-full">{s.media}</div>}
            <p className="font-['Work_Sans'] text-[#666] text-[14px] sm:text-[16px] md:text-[18px] leading-[1.35] tracking-[0.42px]">{s.text}</p>
          </div>
        ))}
      </div>
      <p className={`${BODY} w-full`}>I prototyped in working code, tested early versions with internal employees, and refined through peer crits.</p>
    </Section>
  );
}

// AI workflow
function Workflow() {
  const Flow = ({ title, steps, accent }: { title: string; steps: string[]; accent?: boolean }) => (
    <div className="flex flex-col gap-[10px] sm:gap-[12px] w-full">
      <p role="heading" aria-level={2} className={LABEL}>{title}</p>
      <div className="flex flex-wrap items-center gap-x-[6px] gap-y-[8px]">
        {steps.map((st, i) => (
          <div key={st} className="flex items-center gap-[6px]">
            <span className={`font-['Work_Sans'] text-[11px] sm:text-[12px] md:text-[14px] tracking-[0.42px] rounded-full px-[12px] py-[6px] ${accent ? 'bg-[#e9f2ec] text-[#4f6a58]' : 'bg-white text-[#767676]'}`}>{st}</span>
            {i < steps.length - 1 && <span className="text-[#b5b5b5] text-[12px]" aria-hidden>→</span>}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <Section>
      <Head label="How I worked" title="Using AI to shorten the feedback loop, not to replace design judgment." />
      <div className={`${PANEL} p-[20px] sm:p-[32px] md:p-[40px] flex flex-col gap-[24px] sm:gap-[28px]`}>
        <Flow title="Before" steps={["Feedback", "Redesign in Figma", "Document behavior", "Engineering handoff", "Implementation", "Design QA", "Revisions"]} />
        <Flow title="Now" accent steps={["Feedback", "Working prototype", "Test", "Debug", "PR", "Engineering review"]} />
      </div>
      <p className={`${BODY} w-full`}>I turned design decisions into working code, tested them in context, and fixed visual bugs through pull requests that engineering reviewed. I still owned the UX decisions and evaluated every output.</p>
    </Section>
  );
}

// Impact
function Impact() {
  return (
    <ResultPanel
      icon={<Icon icon={Rocket} />}
      label="The impact"
      title="A settings model shipped to millions of players."
      body={[
        "Settings moved from endpoint-specific solutions to a shared IA that stays consistent across current and future Xbox experiences. It shipped on PC, web and Smart TV to glowing feedback from peers.",
        "Next time, I'd add Search and Recommended pages so settings surface in context. Limited engineering time and shifting deadlines kept them out of this release.",
      ]}
      reviews={'NoobFeed listed the new Settings among the app\'s improvements, and Geeky Gadgets said the reorganized menu is "for better usability."'}
    />
  );
}

// Learnings
function Learnings() {
  const learn: { icon: LucideIcon; h: string; t: string }[] = [
    { icon: Network, h: "Design the system, not the endpoint.", t: "I stepped back from adapting existing patterns to define an IA that fits any device, density and future need." },
    { icon: Layers, h: "Consistency doesn't mean identical.", t: "The IA stays recognizable while the interaction adapts to context." },
    { icon: Brain, h: "AI shortens the loop. It doesn't replace judgment.", t: "It got decisions into working code fast, and I still owned the UX calls." },
  ];
  return (
    <Section>
      <Head label="Overall learnings" title="Three takeaways." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] sm:gap-[16px] md:gap-[24px] w-full font-['Work_Sans'] tracking-[0.42px]">
        {learn.map((l) => (
          <div key={l.h} className="flex flex-col gap-[12px] sm:gap-[16px] border-t border-[#ebebeb] pt-[16px] sm:pt-[20px]">
            <Icon icon={l.icon} />
            <p role="heading" aria-level={3} className="leading-[1.25] text-[#666] text-[14px] sm:text-[16px] md:text-[18px]">{l.h}</p>
            <p className={BODY}>{l.t}</p>
          </div>
        ))}
      </div>
    </Section>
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
      outlet: "NoobFeed",
      title: "XBOX App Redesign Makes XBOX Mode 60% Faster",
      snippet: "Listed Settings among the app's improvements and walked through the reordered menu: Account, Device & Connections, System, Apps and Accessibility.",
      url: "https://www.noobfeed.com/articles/xbox-app-redesign-xbox-mode-faster",
    },
    {
      outlet: "Geeky Gadgets",
      title: "Updated Xbox PC App Brings Console Layout to ROG Xbox Ally X",
      snippet: "Gave the new Settings its own section, saying the menu was reorganized \"for better usability\" and that it simplifies configuring cloud gaming, remote play and system options.",
      url: "https://www.geeky-gadgets.com/xbox-app/",
    },
    {
      outlet: "YouTube · Windows Central Gaming",
      title: "TESTED: New Xbox Ally interface for 2026",
      snippet: "Hands-on demo of an early build of the new Xbox Ally interface, including its Settings menu.",
      url: "https://www.youtube.com/watch?v=YOizdnFwTcI",
    },
  ];
  return (
    <div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-[10px] sm:gap-[13px] md:gap-[16px] items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
        <p className={LABEL}>The reception</p>
        <p role="heading" aria-level={2} className={BIG}>Coverage of the redesigned Xbox app</p>
        <p className={`${BODY} min-w-full w-[min-content] whitespace-pre-wrap`}>The new Settings is part of the redesigned Xbox PC app, which opened to Xbox Insiders in November 2026. Outlets and creators covered the redesign, and the reorganized Settings was described as an improvement in their write-ups.</p>
      </div>
      <div className="w-full border-t border-[#ebebeb]">
        {pressLinks.map((link, i) => (
          <PressLink key={i} {...link} />
        ))}
      </div>
    </div>
  );
}

interface SettingsRedesignPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

export function SettingsRedesignPopup({ isOpen }: SettingsRedesignPopupProps) {
  if (!isOpen) return null;
  return (
    <motion.div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-end w-full max-w-[900px] mx-auto pb-[32px] sm:pb-[36px] md:pb-[40px]">
      <Reveal><Header /></Reveal>

      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-[normal] min-w-full not-italic relative shrink-0 text-[#767676] text-[12px] sm:text-[14px] md:text-[16px] w-[min-content] whitespace-pre-wrap">Redesigning Xbox Settings across every device</p>

      <Reveal><Hero /></Reveal>

      <div className="content-stretch flex flex-col tracking-[0.42px] gap-[80px] sm:gap-[120px] md:gap-[170px] items-start relative shrink-0 w-full">
        <Reveal><OverviewGroup /></Reveal>
        <Reveal><Problem /></Reveal>
        <Reveal><Research /></Reveal>
        <Reveal><Design /></Reveal>
        <Reveal><Devices /></Reveal>
        <Reveal><Scenarios /></Reveal>
        <Reveal><Workflow /></Reveal>
        <Reveal><Impact /></Reveal>
        <Reveal><Reception /></Reveal>
        <Reveal><Learnings /></Reveal>
      </div>
    </motion.div>
  );
}
