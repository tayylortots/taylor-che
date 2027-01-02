import type { ReactNode } from 'react';

// The small label above a section title. On a gray panel, pass `onPanel`: the lightest gray only has enough contrast on white.
export function Eyebrow({ children, onPanel = false }: { children: ReactNode; onPanel?: boolean }) {
  return <p className={`leading-body shrink-0 ${onPanel ? 'text-text-muted' : 'text-text-faint'} text-small md:text-body font-['Work_Sans'] not-italic tracking-body`}>{children}</p>;
}

// Opens a case study section: label, title and, when there is one, the paragraph that belongs to the title. `note` is a second, short paragraph.
export function SectionHead({ label, title, note, children }: { label: string; title: string; note?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic shrink-0 tracking-body w-full">
      <Eyebrow>{label}</Eyebrow>
      <p role="heading" aria-level={2} className="leading-heading w-full text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading">{title}</p>
      {children && <p className="leading-body w-full text-text-muted text-small md:text-body">{children}</p>}
      {note && <p className="leading-body w-full text-text-muted text-small md:text-body">{note}</p>}
    </div>
  );
}
