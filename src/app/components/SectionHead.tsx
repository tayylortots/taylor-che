import type { ReactNode } from 'react';
import { BODY } from './CaseParts';

// The small label above a section title. On a gray panel, pass `onPanel`: the lightest gray only has enough contrast on white.
export function Eyebrow({ children, onPanel = false }: { children: ReactNode; onPanel?: boolean }) {
  return <p className={`leading-body shrink-0 ${onPanel ? 'text-text-muted' : 'text-text-faint'} text-small md:text-body font-['Work_Sans'] not-italic tracking-body`}>{children}</p>;
}

// Opens a case study section: label, title and, when there is one, the paragraph that belongs to the title. `note` is a second, short paragraph. `split` puts the paragraph beside the title on wider screens.
export function SectionHead({ label, title, note, split = false, children }: { label: string; title: string; note?: string; split?: boolean; children?: ReactNode }) {
  const head = (
    <>
      <Eyebrow>{label}</Eyebrow>
      <p role="heading" aria-level={2} className="leading-heading w-full text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading">{title}</p>
    </>
  );
  const gaps = 'flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4';
  return (
    <div className={`${gaps} font-['Work_Sans'] not-italic shrink-0 tracking-body w-full ${split ? 'sm:flex-row sm:gap-space-5 md:gap-space-6' : ''}`}>
      {split ? <div className={`${gaps} sm:flex-1 min-w-0`}>{head}</div> : head}
      {children && <p className={`${BODY} w-full ${split ? 'sm:flex-1' : ''}`}>{children}</p>}
      {note && <p className={`${BODY} w-full`}>{note}</p>}
    </div>
  );
}
