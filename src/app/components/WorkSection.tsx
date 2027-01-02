import { CAPTION, CARD_TEXT } from './CaseParts';
import { motion, useReducedMotion } from 'motion/react';
import { useState, useEffect, useRef, type ReactNode } from 'react';
import { HandheldPopup } from './HandheldPopup';
import { BobsEntertainmentPopup } from './BobsEntertainmentPopup';
import { XboxGameArtPopup } from './XboxGameArtPopup';
import { UclaLibraryPopup } from './UclaLibraryPopup';
import { GameModeTaskSwitcherPopup } from './GameModeTaskSwitcherPopup';
import { SettingsRedesignPopup } from './SettingsRedesignPopup';
import { FiltersPopup } from './FiltersPopup';
import { Reveal } from './Reveal';
import settingsFamily from '../../assets/settings_family.webp';
import rogTaskSwitcher from '../../assets/rog_task_switcher.webp';
import uclaMacbook from '../../assets/ucla_macbook.webp';
import bobsPolaroid from '../../assets/1cc8a2ee1d5d8f52b0d3f2c8b21e2d8e7cad3e1b.webp';
import rogHandheld from '../../assets/rog_handheld.webp';
import filtersCover from '../../assets/filters_cover.webp';
import { FiltersCoverAnim } from './FiltersCoverAnim';
import { TaskSwitcherCardMotion } from './CardMotion';

// Each card's glass is a soft gradient built from three colors sampled from its cover.
type Project = {
  title: string;
  label: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  colors: [string, string, string];
  // Padding around the preview inside the image panel (smaller = larger preview)
  imagePad: string;
  // Extra classes for the preview itself (rounded corners + shadow for flat photos)
  imageClass?: string;
  // Optional live preview (replaces the image). Sized by width/height.
  node?: ReactNode;
  problem?: string;
  statusDot?: boolean;
};

// The first two projects get the large cards; the rest are shown as a compact row.
const FEATURED = 1;

import { MahjongCoachPopup } from './MahjongCoachPopup';
import { MahjongTilesPlay } from './MahjongTilesPlay';
import mahjongMock from '../../assets/mj_game.webp';
import { quietFocus } from './quietFocus';
const projects: Project[] = [
  {
    title: "Redesigning Xbox Settings across every device",
    problem: "Defined one settings structure and navigation pattern across PC, Smart TV and web, replacing a different organization on every device.",
    label: 'Shipped',
    description: "Defined one settings structure and navigation pattern across PC, Smart TV and web, replacing a different organization on every device.",
    image: settingsFamily,
    alt: "Xbox Settings on a TV, a laptop, a handheld and a phone",
    width: 1762,
    height: 1005,
    colors: ['#c6e6cc', '#d3e1ee', '#e5ebe1'],
    imagePad: 'p-space-4',
  },
  {
    title: "Making Task Switcher a full-screen experience",
    problem: "As the first designer bridging Xbox and Windows, drove a controller-first Task Switcher for handhelds; the spec informed what shipped.",
    label: 'Shipped',
    description: "First designer to collaborate with Windows to make task switching a handheld-friendly experience.",
    image: rogTaskSwitcher,
    node: <TaskSwitcherCardMotion />,
    alt: "Xbox Ally task switcher shown on an ROG Xbox Ally",
    width: 1280,
    height: 535,
    colors: ['#bfe3cf', '#bfe9ef', '#dfe6e3'],
    imagePad: 'p-space-4 lg:p-space-6',
  },
  {
    title: "Unifying filtering and sorting across Xbox",
    problem: "Led design for unified filtering and sorting on the Xbox PC app, replacing inconsistent behavior across Store, Library and Game Pass.",
    label: 'Shipped',
    description: "A consistent way to find and organize games, from the header to a redesigned filter panel.",
    image: filtersCover,
    node: <FiltersCoverAnim className="block w-full h-full" />,
    alt: "Redesigned Xbox filter panel in the new PC app",
    width: 1166,
    height: 720,
    colors: ['#c3e3cd', '#cfe4ea', '#e0e8e2'],
    imagePad: 'p-space-4 lg:p-space-2',
  },
  {
    title: "Mahjong coach",
    problem: "Designed a Hong Kong mahjong trainer and its design system end to end, with Claude as engineer, around a coach that explains every move.",
    label: 'Shipped · ongoing',
    description: "A friendly AI coach that teaches Hong Kong mahjong to total beginners.",
    node: <MahjongTilesPlay />,
    image: mahjongMock,
    alt: "Mahjong tiles with a coach chat bubble",
    width: 1000,
    height: 620,
    colors: ['#f3c9c4', '#cfe8d3', '#f6e7b4'],
    imagePad: 'p-space-2',
  },
  {
    title: "Handheld Compatibility Program",
    problem: "Designed handheld compatibility ratings, a quick modal and a details panel so players know if a game will run well before they play.",
    label: 'Shipped',
    description: "Helping players understand how games perform on handheld systems.",
    image: rogHandheld,
    alt: "Handheld compatibility details shown on an ROG Xbox Ally",
    width: 1280,
    height: 535,
    colors: ['#cfe8d3', '#e3f1d2', '#dde9e1'],
    imagePad: 'p-space-4 lg:p-space-6',
  },
  {
    title: "Improving UCLA Library's search experience",
    problem: "As design lead, audited Primo search for 40,000+ students and designed guidance to advanced search when results fall short.",
    label: 'Concept',
    description: "Guiding students to advanced search when results fall short.",
    image: uclaMacbook,
    alt: "UCLA Library search shown on a laptop",
    width: 664,
    height: 384,
    colors: ['#b4d3ee', '#fff0b8', '#d5e4f3'],
    imagePad: 'p-space-4 lg:p-space-2',
  },
  // {
  //   title: "Xbox game art updater",
  //   description: "Accelerated designers' workflows by building a plugin that auto-updates game data through Twitch's API.",
  // },
  {
    title: "Bobs Entertainment",
    problem: "Created a satirical installation examining the legacy of gendered power dynamics in gaming.",
    label: 'Exhibit piece',
    description: "Satirical installation exploring the legacy of gendered power dynamics in gaming.",
    image: bobsPolaroid,
    alt: "Bobs Entertainment installation photo",
    width: 1000,
    height: 1000,
    colors: ['#f2c3e6', '#f1f6b8', '#e5d6f4'],
    imagePad: 'p-space-4 lg:p-space-5',
    imageClass: 'rounded-sm shadow-[0_8px_24px_rgba(0,0,0,0.12)]',
  },
];

const mix = (hex: string, t: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * t));
  return `rgb(${ch.join(',')})`;
};

// Resting state: mostly white glass with faint color near the corners
const restGlass = ([a, b, c]: Project['colors']) =>
  `linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.1) 55%),
   radial-gradient(120% 150% at 0% 0%, ${mix(a, 0.45)} 0%, transparent 50%),
   radial-gradient(110% 140% at 100% 5%, ${mix(b, 0.45)} 0%, transparent 48%),
   radial-gradient(130% 150% at 65% 115%, ${mix(c, 0.45)} 0%, transparent 50%),
   #f8f8f8`;

// Hover state: the same colors, fuller, fading in over the resting glass
const hoverGlass = ([a, b, c]: Project['colors']) =>
  `radial-gradient(120% 150% at 0% 0%, ${a} 0%, transparent 65%),
   radial-gradient(110% 140% at 100% 5%, ${b} 0%, transparent 62%),
   radial-gradient(130% 150% at 65% 115%, ${c} 0%, transparent 65%)`;

const EASE = 'ease-[cubic-bezier(0.2,0.7,0.2,1)]';

// Project card text steps down: title first, then the description, then the small label
const PROJECT_TITLE = "text-balance text-body md:text-lead leading-heading font-['Work_Sans'] tracking-body text-text";

// The white tab in the image's bottom-right corner, with curved edges, that holds the arrow.
// The tab is page-white so it reads as a notch cut out of the image panel.
// The arrow uses the same hover animation as the links on the Contact page (a springy 45° turn).
function CornerNotch() {
  const reduceMotion = useReducedMotion();
  const fillet = 'radial-gradient(circle at 0 2px, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  const filletLeft = 'radial-gradient(circle at 2px 0, transparent calc(var(--r) - 1px), #fff calc(var(--r) - 0.3px))';
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div
        className="absolute right-[-1px] bottom-[-1px] bg-bg"
        style={{ width: 'calc(var(--t) + 2px)', height: 'calc(var(--t) + 2px)', borderTopLeftRadius: 'var(--r)' }}
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          variants={{ hover: reduceMotion ? {} : { rotate: 45 } }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <svg className="size-icon-lg" fill="none" viewBox="0 0 60 60">
            <path d="M17.5 42.5L42.5 17.5" stroke="var(--color-text-soft)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
            <path d="M17.5 17.5H42.5V42.5" stroke="var(--color-text-soft)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
          </svg>
        </motion.div>
      </div>
      <div
        className="absolute right-[-1px]"
        style={{ bottom: 'var(--t)', width: 'calc(var(--r) + 1px)', height: 'calc(var(--r) + 2px)', background: fillet }}
      />
      <div
        className="absolute bottom-[-1px]"
        style={{ right: 'var(--t)', width: 'calc(var(--r) + 2px)', height: 'calc(var(--r) + 1px)', background: filletLeft }}
      />
    </div>
  );
}

function ProjectCard({ project, index, href, onOpen }: { project: Project; index: number; href: string; onOpen: () => void }) {
  const flipped = index % 2 === 1;
  return (
    <div
      className={`flex flex-col-reverse gap-space-2 lg:gap-space-3 w-full lg:h-[220px] xl:h-[240px] ${
        flipped ? 'lg:flex-row-reverse' : 'lg:flex-row'
      }`}
    >
      {/* Text (not a link) */}
      <div className="lg:flex-[5] min-w-0 rounded-md bg-surface p-space-4 md:p-space-5 flex flex-col justify-between gap-space-4 font-['Work_Sans']">
        <p className={CAPTION}>{project.label}</p>
        <div className="flex flex-col gap-space-2">
          <p role="heading" aria-level={3} className={PROJECT_TITLE}>{project.title}</p>
          <p className={CARD_TEXT}>{project.description}</p>
        </div>
      </div>

      {/* Image: the only clickable part of the card */}
      <motion.a
        href={href}
        aria-label={`View case study: ${project.title}`}
        initial="initial"
        whileHover="hover"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          onOpen();
        }}
        className="group pressable-lg relative block lg:flex-[7] min-w-0 aspect-[16/10] md:aspect-[2/1] lg:aspect-auto overflow-hidden isolate cursor-pointer rounded-md [--t:50px] [--r:16px] md:[--t:60px] md:[--r:20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Resting glass: drifts slowly on hover */}
        <div
          className="absolute -inset-[12%] transition-transform duration-[1400ms] ease-out group-hover:-translate-x-[3%] group-hover:translate-y-[2%] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
          style={{ background: restGlass(project.colors) }}
        />
        {/* Color bloom on hover */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
          style={{ background: hoverGlass(project.colors) }}
        />
        {/* Preview grows a little on hover */}
        <div className={`absolute inset-0 flex items-center justify-center box-border ${project.imagePad}`}>
          {project.node ? (
            <div
              className={`block w-full h-full transition-transform duration-700 ${EASE} group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:transform-none`}
              role="img"
              aria-label={project.alt}
            >
              {project.node}
            </div>
          ) : (
          <img
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading="lazy"
            decoding="async"
            className={`block max-w-full max-h-full w-auto h-auto transition-transform duration-700 ${EASE} group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:transform-none ${project.imageClass ?? ''}`}
          />
          )}
        </div>
        <CornerNotch />
      </motion.a>
    </div>
  );
}

const arrowSpace = <span aria-hidden="true" className="inline-block w-[var(--t)]" />;

// Compact card for the smaller projects: same glass image panel (and hover), with the text beneath it.
// The whole card is the link, and the arrow notch is cut into the card's bottom-right corner.
function SmallCard({ project, href, onOpen }: { project: Project; href: string; onOpen: () => void }) {
  return (
    <motion.a
      href={href}
      aria-label={`View case study: ${project.title}`}
      initial="initial"
      whileHover="hover"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onOpen();
      }}
      className="group pressable-lg relative flex flex-col gap-space-2 md:gap-space-3 overflow-hidden isolate cursor-pointer rounded-md bg-surface p-space-2 font-['Work_Sans'] min-w-0 [--t:44px] [--r:16px] md:[--t:52px] md:[--r:20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="relative aspect-[16/10] overflow-hidden isolate rounded-sm ">
        <div
          className="absolute -inset-[12%] transition-transform duration-[1400ms] ease-out group-hover:-translate-x-[3%] group-hover:translate-y-[2%] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
          style={{ background: restGlass(project.colors) }}
        />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 motion-reduce:transition-none"
          style={{ background: hoverGlass(project.colors) }}
        />
        <div className="absolute inset-0 flex items-center justify-center box-border p-space-4 ">
          {project.node ? <div className="w-full h-full">{project.node}</div> : (
          <img
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading="lazy"
            decoding="async"
            className={`block max-w-full max-h-full w-auto h-auto transition-transform duration-700 ${EASE} group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:transform-none ${project.imageClass ?? ''}`}
          />
          )}
        </div>
      </div>
      {/* The text runs the full width. The space below keeps every line but the last above the arrow, and the spacer keeps the last one clear of it */}
      <div className="px-space-2 pt-space-1 pb-space-5 min-h-[68px] md:min-h-[84px] flex flex-col gap-space-1">
        <p className={CAPTION}>{project.label}</p>
        <p role="heading" aria-level={3} className={PROJECT_TITLE}>{project.title}{!project.problem && arrowSpace}</p>
        {project.problem && <p className={`mt-space-1 ${CARD_TEXT}`}>{project.problem}{arrowSpace}</p>}
      </div>
      <CornerNotch />
    </motion.a>
  );
}

const CASE_SLUGS: Record<string, string> = {
  "Redesigning Xbox Settings across every device": "settings-redesign",
  "Making Task Switcher a full-screen experience": "task-switcher",
  "Improving UCLA Library's search experience": "ucla-library",
  "Bobs Entertainment": "bobs-entertainment",
  "Unifying filtering and sorting across Xbox": "filters",
  "Xbox game art updater": "xbox-game-art",
  "Handheld Compatibility Program": "handheld-compatibility",
  "Mahjong coach": "mahjong-coach",
};

function slugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)/);
  return match ? match[1] : null;
}

// A link to a case study that doesn't exist (mistyped, or an old address)
function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div className="w-full max-w-content mx-auto pt-space-7 pb-space-section flex flex-col items-start gap-space-4 font-['Work_Sans'] tracking-body">
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading leading-heading">This page isn't here.</p>
      <p className="text-text-muted text-small md:text-body">The link may be mistyped, or the case study may have moved.</p>
      <button type="button" onClick={onBack} className="touch pressable h-control-md px-space-4 rounded-full border border-border-strong text-text text-small hover:border-icon hover:text-text-strong cursor-pointer">See all projects</button>
    </div>
  );
}

function WorkContent({ isVisible, onPopupChange }: { isVisible: boolean; onPopupChange: (isOpen: boolean) => void }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(
    () => slugFromPath(window.location.pathname)
  );
  const prevSlugRef = useRef<string | null>(activeSlug);
  const savedScrollRef = useRef<number | null>(null);

  const openerRef = useRef<string | null>(null); // what the case study was opened from, to go back to it

  // The browser tab, and what a screen reader says first, name the page
  useEffect(() => {
    const title = Object.keys(CASE_SLUGS).find((t) => CASE_SLUGS[t] === activeSlug);
    document.title = title ? `${title} | Taylor Che` : activeSlug ? 'Page not found | Taylor Che' : 'Taylor Che';
  }, [activeSlug]);

  const getScroller = () => document.querySelector('.hide-scrollbar') as HTMLElement | null;

  // Show the case study that matches the current URL (or the index when none)
  const applyPath = (pathname: string) => {
    const slug = slugFromPath(pathname);
    const prev = prevSlugRef.current;
    if (slug === prev) return;

    const scroller = getScroller();
    if (slug && !prev && scroller) savedScrollRef.current = scroller.scrollTop;
    prevSlugRef.current = slug;
    if (slug && !prev) {
      const word = document.activeElement?.closest<HTMLElement>('[data-word]')?.dataset.word;
      openerRef.current = word ? `[data-word="${word}"]` : `a[href="/work/${slug}"]`;
    }
    const inMenu = !!document.activeElement?.closest('[data-site-menu]');

    setActiveSlug(slug);
    onPopupChange(slug !== null);

    // Don't touch scrolling when the user is leaving for another tab (e.g. /contact)
    if (!slug && pathname.startsWith('/contact')) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = getScroller();
      if (!el) return;
      const top = slug ? 0 : (savedScrollRef.current ?? el.clientHeight);
      el.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      // Opening moves on to the case study's title, which is then read out; going back returns to where it was opened
      if (slug) quietFocus(document.querySelector('[data-page-title]'));
      else if (!inMenu) quietFocus(openerRef.current ? document.querySelector(openerRef.current) : document.querySelector('[data-projects]'));
    }));
  };

  const openCase = (title: string) => {
    const slug = CASE_SLUGS[title];
    if (!slug) return;
    window.history.pushState({ case: true }, '', `/work/${slug}`);
    applyPath(window.location.pathname);
  };

  const closeCase = () => {
    if (window.history.state?.case) {
      // We pushed this entry ourselves, so going back restores the previous page
      window.history.back();
    } else {
      // Landed directly on a case study URL: swap it for the index
      window.history.replaceState({}, '', '/');
      applyPath('/');
    }
  };

  useEffect(() => {
    const onPopState = () => applyPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <div className="w-full">
      {activeSlug && !Object.values(CASE_SLUGS).includes(activeSlug) ? <NotFound onBack={closeCase} /> : activeSlug ? (
        <div className="w-full max-w-content mx-auto pt-space-6 sm:pt-0">
          <button
            onClick={closeCase}
            className="group touch pressable flex items-center gap-space-2 mb-space-5 sm:mb-space-6 font-['Work_Sans'] text-text-muted text-small sm:text-body md:text-lead hover:text-text-strong cursor-pointer"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-x-0.5">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span><span className="sr-only">Back to </span>index</span>
          </button>

          <HandheldPopup isOpen={activeSlug === 'handheld-compatibility'} />
          <BobsEntertainmentPopup isOpen={activeSlug === 'bobs-entertainment'} />
          <XboxGameArtPopup isOpen={activeSlug === 'xbox-game-art'} />
          <UclaLibraryPopup isOpen={activeSlug === 'ucla-library'} />
          <SettingsRedesignPopup isOpen={activeSlug === 'settings-redesign'} />
          <FiltersPopup isOpen={activeSlug === 'filters'} />
          <MahjongCoachPopup isOpen={activeSlug === 'mahjong-coach'} />
          <GameModeTaskSwitcherPopup isOpen={activeSlug === 'task-switcher'} />
        </div>
      ) : (
        <>
      {/* Index Title */}
      <motion.div
        className="flex flex-col gap-space-4 items-start relative w-full mb-space-4 sm:mb-space-5 md:mb-space-6 mt-space-7 sm:mt-space-8 "
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p role="heading" aria-level={2} tabIndex={-1} data-projects="" className="font-['Work_Sans'] leading-heading not-italic text-text-soft text-display w-full">
          Index
        </p>
      </motion.div>

      {/* Projects: each card fades in as it scrolls into view */}
      <div data-clear="" className="flex flex-col gap-space-6 sm:gap-space-3 w-full">
        {projects.slice(0, FEATURED).map((project, index) => {
          const slug = CASE_SLUGS[project.title];
          return (
            <Reveal key={project.title}>
              <ProjectCard
                project={project}
                index={index}
                href={slug ? `/work/${slug}` : '#'}
                onOpen={() => openCase(project.title)}
              />
            </Reveal>
          );
        })}
        {/* Smaller projects sit together in one row */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-6 sm:gap-space-3 w-full">
            {projects.slice(FEATURED).map((project) => {
              const slug = CASE_SLUGS[project.title];
              return (
                <SmallCard
                  key={project.title}
                  project={project}
                  href={slug ? `/work/${slug}` : '#'}
                  onOpen={() => openCase(project.title)}
                />
              );
            })}
          </div>
        </Reveal>
      </div>

        </>
      )}
    </div>
  );
}

export function WorkSection({ isVisible, onPopupChange }: { isVisible: boolean; onPopupChange: (isOpen: boolean) => void }) {
  return (
    <div className="w-full relative px-space-5 sm:px-space-7 md:px-space-8 pb-space-8 sm:pb-space-section pt-space-section bg-bg rounded-t-md">
      <WorkContent isVisible={isVisible} onPopupChange={onPopupChange} />
    </div>
  );
}
