import type { ReactNode } from 'react';
import { BadgeCheck } from 'lucide-react';

// Same icon tile the summary rows use, so "The result" looks the same everywhere.
export function ResultIcon() {
  return (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] size-[34px] sm:size-[40px] bg-surface-strong text-text-soft">
      <BadgeCheck className="size-[17px] sm:size-[20px]" strokeWidth={1.5} />
    </span>
  );
}


// Shared pieces for the "result" content in the case studies (light, matches the site's panels).
type Stat = { n: string; t: string };

// Highlighted "The result" card used in the three-up summary at the top of a case study.
export function ResultHighlight({ icon, h, lead, t }: { icon?: ReactNode; h: string; lead: string; t: string }) {
  return (
    <div className="sm:col-span-2 mt-[48px] sm:mt-[80px] md:mt-[114px] flex flex-row gap-[14px] sm:gap-[18px] items-start bg-surface-subtle rounded-[12px] sm:rounded-[16px] md:rounded-[20px] p-[16px] sm:p-[20px] md:p-[24px] font-['Work_Sans'] tracking-[0.42px]">
      {icon}
      <div className="flex flex-col gap-[6px]">
        <p role="heading" aria-level={3} className="text-text text-[12px] sm:text-[14px] md:text-[16px]">{h}</p>
        <p className="text-text-muted md:text-text-soft text-[18px] sm:text-[22px] md:text-[28px] leading-[1.2]">{lead}</p>
        <p className="text-text-muted text-[12px] sm:text-[14px] md:text-[16px] leading-[1.4]">{t}</p>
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
    <div className={plain ? 'w-full' : 'bg-surface-subtle rounded-[12px] sm:rounded-[16px] md:rounded-[20px] w-full p-[16px] sm:p-[20px] md:p-[24px] overflow-clip'}>
      <div className="flex flex-row gap-[14px] sm:gap-[18px] items-start">
      {!plain && (icon ?? <ResultIcon />)}
      <div className="flex flex-col min-w-0 flex-1 font-['Work_Sans'] not-italic tracking-[0.42px] gap-[12px] sm:gap-[16px] md:gap-[20px]">
        <p className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-text text-[12px] sm:text-[14px] md:text-[16px]">{label}</p>
        <p role="heading" aria-level={2} className="leading-[normal] text-text-muted sm:text-text-soft text-[18px] sm:text-[24px] md:text-[32px]">{title}</p>
        {stats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] md:gap-[24px]">
            {stats.map((s) => (
              <div key={s.n}>
                <p className="text-text-muted sm:text-text-soft text-[30px] sm:text-[38px] md:text-[48px] leading-[1.05]">{s.n}</p>
                <p className="text-text-muted text-[12px] sm:text-[14px] md:text-[16px] mt-[4px]">{s.t}</p>
              </div>
            ))}
          </div>
        )}
        {body.map((b) => (
          <p key={b} className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-text-muted text-[12px] sm:text-[14px] md:text-[16px]">{b}</p>
        ))}
        {points.length > 0 && (
          <ul className="flex flex-col gap-[8px] sm:gap-[10px] pl-[18px] sm:pl-[20px] list-disc marker:text-text-soft">
            {points.map((p) => (
              <li key={p} className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-text-muted text-[12px] sm:text-[14px] md:text-[16px]">{p}</li>
            ))}
          </ul>
        )}
        {reviews && (
          <div className="flex flex-col gap-[6px] border-t border-border pt-[12px] sm:pt-[16px]">
            <p className="text-text text-[11px] sm:text-[12px] md:text-[14px]">What reviewers said</p>
            <p className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-text-muted text-[12px] sm:text-[14px] md:text-[16px]">{reviews}</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
