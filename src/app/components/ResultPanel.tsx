import type { ReactNode } from 'react';
import { BadgeCheck } from 'lucide-react';
import { EYEBROW } from './CaseParts';
import { Eyebrow } from './SectionHead';

// Same icon tile the summary rows use, so "The result" looks the same everywhere.
export function ResultIcon() {
  return (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-sm size-control-sm sm:size-control-md bg-bg text-text-soft">
      <BadgeCheck className="size-icon-sm sm:size-icon-md" strokeWidth={1.5} />
    </span>
  );
}


// Shared pieces for the "result" content in the case studies (light, matches the site's panels).
type Stat = { n: string; t: string };

// Highlighted "The result" card used in the three-up summary at the top of a case study.
export function ResultHighlight({ icon, h, lead, t }: { icon?: ReactNode; h: string; lead: string; t: string }) {
  return (
    <div className="sm:col-span-2 mt-space-7 sm:mt-space-section flex flex-row gap-space-4 items-start bg-surface-subtle rounded-sm sm:rounded-md p-space-4 md:p-space-5 font-['Work_Sans'] tracking-body">
      {icon}
      <div className="flex flex-col gap-space-2">
        <p role="heading" aria-level={3} className={`${EYEBROW} text-text-muted`}>{h}</p>
        <p className="text-text-muted md:text-text-soft text-lead sm:text-title leading-heading">{lead}</p>
        <p className="text-text-muted text-small md:text-body leading-body">{t}</p>
      </div>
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
        <p role="heading" aria-level={2} className="leading-heading text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading">{title}</p>
        {stats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-3 sm:gap-space-4 md:gap-space-5">
            {stats.map((s) => (
              <div key={s.n}>
                <p className="text-text-muted sm:text-text-soft text-heading leading-heading">{s.n}</p>
                <p className="text-text-muted text-small md:text-body mt-space-1">{s.t}</p>
              </div>
            ))}
          </div>
        )}
        {body.map((b) => (
          <p key={b} className="leading-body text-text-muted text-small md:text-body">{b}</p>
        ))}
        {points.length > 0 && (
          <ul className="flex flex-col gap-space-2 pl-space-4 list-disc marker:text-text-soft">
            {points.map((p) => (
              <li key={p} className="leading-body text-text-muted text-small md:text-body">{p}</li>
            ))}
          </ul>
        )}
        {reviews && (
          <div className="flex flex-col gap-space-2 border-t border-border pt-space-3 sm:pt-space-4">
            <p className="text-text text-small">What reviewers said</p>
            <p className="leading-body text-text-muted text-small md:text-body">{reviews}</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
