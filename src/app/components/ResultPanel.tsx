import type { ReactNode } from 'react';
import { BadgeCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BODY, CARD_GRID, EYEBROW, PANEL, PLAIN_LIST, Icon, Item } from './CaseParts';
import { CountUp } from './CountUp';
import { Eyebrow } from './SectionHead';

// Same icon tile the summary rows use, so "The result" looks the same everywhere.
function ResultIcon() {
  return (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-sm size-control-sm sm:size-control-md bg-bg text-text-soft">
      <BadgeCheck className="size-icon-sm sm:size-icon-md" strokeWidth={1.5} />
    </span>
  );
}


// Shared pieces for the "result" content in the case studies (light, matches the site's panels).
type Stat = { n: string; t: string };

type SummaryItem = { icon?: LucideIcon; h: string; t: string; lead?: string };

// The short version at the top of a case study: two or three items, then the result on its own card.
// The item with a `lead` is the result. It gets the same gap above as the next section has below it.
export function Summary({ items }: { items: SummaryItem[] }) {
  const result = items.find((i) => i.lead);
  const rest = items.filter((i) => i !== result);
  return (
    <div className="flex flex-col gap-space-section w-full">
      <div className={`${PLAIN_LIST} grid-cols-1 ${rest.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {rest.map((i) => (
          <div key={i.h} className="flex sm:flex-col gap-space-4 items-start">
            {i.icon && <Icon icon={i.icon} />}
            <Item label title={i.h}>{i.t}</Item>
          </div>
        ))}
      </div>
      {result && (
        <div className={`${PANEL} flex gap-space-4 items-start p-space-4 md:p-space-5 font-['Work_Sans'] tracking-body`}>
          {result.icon ? <Icon icon={result.icon} onPanel /> : <ResultIcon />}
          <div className="flex flex-col gap-space-2">
            <p role="heading" aria-level={3} className={`${EYEBROW} text-text-muted`}>{result.h}</p>
            <p className="text-text-muted sm:text-text-soft text-lead sm:text-title leading-heading">{result.lead}</p>
            <p className={BODY}>{result.t}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// The full result / impact section further down the page.
export function ResultPanel({
  label,
  title,
  body = [],
  stats = [],
  points = [],
  reviews,
  icon,
  plain = false,
}: {
  label: string;
  title: string;
  body?: string[];
  stats?: Stat[];
  points?: string[];
  reviews?: string;
  icon?: ReactNode;
  plain?: boolean;
}) {
  return (
    <div className={plain ? 'w-full' : 'bg-surface-subtle rounded-sm sm:rounded-md w-full p-space-4 md:p-space-5 overflow-clip'}>
      <div className="flex flex-row gap-space-4 items-start">
      {!plain && (icon ?? <ResultIcon />)}
      <div className="flex flex-col min-w-0 flex-1 font-['Work_Sans'] not-italic tracking-body gap-space-2 sm:gap-space-3 md:gap-space-4">
        <Eyebrow onPanel={!plain}>{label}</Eyebrow>
        <p role="heading" aria-level={2} className="text-balance leading-heading text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading">{title}</p>
        {body.map((b) => (
          <p key={b} className={BODY}>{b}</p>
        ))}
        {points.length > 0 && (
          <ul className="flex flex-col gap-space-2 pl-space-4 list-disc marker:text-text-soft">
            {points.map((p) => (
              <li key={p} className={BODY}>{p}</li>
            ))}
          </ul>
        )}
        {reviews && (
          <div className="flex flex-col gap-space-2 border-t border-border pt-space-3 sm:pt-space-4">
            <p className="text-text text-small">What reviewers said</p>
            <p className={BODY}>{reviews}</p>
          </div>
        )}
      </div>
      </div>
      {stats.length > 0 && (
        <div className={`${CARD_GRID} grid-cols-1 sm:grid-cols-2 pt-space-5 md:pt-space-6 text-center font-['Work_Sans'] tracking-body`}>
          {stats.map((s) => (
            <div key={s.n} className="flex flex-col gap-space-1">
              <p className="text-text-muted sm:text-text-soft text-heading leading-heading"><CountUp value={s.n} /></p>
              <p className="leading-body text-text-muted text-small md:text-body">{s.t}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
