import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

// One style per role, shared by every case study. Change it here and it changes everywhere.
const FONT = "font-['Work_Sans'] not-italic tracking-body";
const ROUND = 'rounded-sm sm:rounded-md';

export const BODY = `text-pretty leading-body text-text-muted text-small md:text-body ${FONT}`;      // paragraphs, and text under a plain item
export const LABEL = `leading-body text-text text-small ${FONT}`;                        // small headings above paragraphs, lists and facts. 14px, like the eyebrows, but darker
export const CARD_TITLE = `text-balance leading-heading text-text text-small sm:text-body md:text-lead ${FONT}`; // item titles and statements
export const CARD_TEXT = `text-pretty leading-body text-text-muted text-small ${FONT}`;              // text under an item title. 14px on every screen
export const EYEBROW = `leading-body text-small ${FONT}`;                                // small label above a large title. Add the color: faint on white, muted on gray
export const CAPTION = `leading-body text-text-muted text-caption ${FONT}`;              // under pictures, and quote sources

export const PANEL = `bg-surface-subtle ${ROUND}`;
export const CARD = `${PANEL} p-space-4 md:p-space-5 flex flex-col gap-space-4`;         // one idea
export const BIG_PANEL = `${PANEL} p-space-4 sm:p-space-5 md:p-space-7 flex flex-col gap-space-5 sm:gap-space-6`; // several blocks
export const CHIP = `text-text text-small ${FONT} border border-border rounded-full px-space-4 py-space-2`;

export const CARD_GRID = 'grid gap-space-3 sm:gap-space-4 md:gap-space-5 w-full';        // add the columns: `grid-cols-1 sm:grid-cols-3`
export const PLAIN_LIST = 'grid gap-space-5 w-full border-t border-border pt-space-4 sm:pt-space-5'; // items under a line, no cards

// A case study section. The head, pictures and text inside sit one step apart.
export function Section({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 w-full">{children}</div>;
}

// Opens a case study: the overview across the full width, then the facts (role, team, year…) side by side under it. Two per row on phones.
const FACT_COLUMNS: Record<number, string> = { 2: 'grid-cols-2', 3: 'grid-cols-2 sm:grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-4' };
export function Intro({ overview, outcome, facts }: { overview: string[]; outcome?: string; facts: [name: string, value: string][] }) {
  return (
    <div className="flex flex-col gap-space-5 sm:gap-space-6 w-full">
      <div className="flex flex-col gap-space-2">
        <p role="heading" aria-level={2} className={LABEL}>Overview</p>
        {overview.map((text) => <p key={text} className={BODY}>{text}</p>)}
      </div>
      {outcome && <Item label title="Outcome">{outcome}</Item>}
      <dl className={`m-0 grid gap-space-5 w-full ${FACT_COLUMNS[facts.length]}`}>
        {facts.map(([name, value]) => (
          <div key={name} className="flex flex-col gap-space-2 min-w-0">
            <dt className={LABEL}>{name}</dt>
            <dd className={`m-0 ${BODY}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Things that belong together inside a section: a line and the pills it introduces, a small heading and its cards, buttons and the picture they change
export function Group({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-space-4 w-full">{children}</div>;
}

// Small rounded tile that holds a line icon. White on gray cards, gray on the white page.
export function Icon({ icon: I, onPanel = false }: { icon: LucideIcon; onPanel?: boolean }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-sm size-control-sm sm:size-control-md ${onPanel ? 'bg-bg' : 'bg-surface-strong'} text-text-soft`}>
      <I className="size-icon-sm sm:size-icon-md" strokeWidth={1.5} />
    </span>
  );
}

// A title with a line or two under it, the same on gray cards and on the white page.
// `label` swaps the title for a small label. Use it only when the words name what follows ("The problem"), not when they say something.
export function Item({ title, children, label = false }: { title: string; children: ReactNode; label?: boolean }) {
  return (
    <div className="flex flex-col gap-space-2 min-w-0">
      <p role="heading" aria-level={3} className={label ? LABEL : CARD_TITLE}>{title}</p>
      <p className={label ? BODY : CARD_TEXT}>{children}</p>
    </div>
  );
}

// A turning point in the story, on a gray panel: label, one short title, and the details at reading size
export function Callout({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className={`${PANEL} w-full p-space-4 md:p-space-5 flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4`}>
      <p className={`${EYEBROW} text-text-muted`}>{label}</p>
      <p role="heading" aria-level={2} className={`text-balance leading-heading text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading ${FONT}`}>{title}</p>
      <p className={BODY}>{children}</p>
    </div>
  );
}

// Articles and videos, under the paragraph that introduces them
export function Coverage({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-space-4 md:gap-space-5 w-full">{children}</div>;
}
