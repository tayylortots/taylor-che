import type { ReactNode } from 'react';

// Shared pieces for the "result" content in the case studies (light, matches the site's panels).
type Stat = { n: string; t: string };

// Highlighted "The result" card used in the three-up summary at the top of a case study.
export function ResultHighlight({ icon, h, lead, t }: { icon?: ReactNode; h: string; lead: string; t: string }) {
  return (
    <div className="sm:col-span-2 mt-[48px] sm:mt-[80px] md:mt-[114px] flex flex-row gap-[14px] sm:gap-[18px] items-start bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px] p-[16px] sm:p-[20px] md:p-[24px] font-['Work_Sans'] tracking-[0.42px]">
      {icon}
      <div className="flex flex-col gap-[6px]">
        <p className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px]">{h}</p>
        <p className="text-[#666] text-[18px] sm:text-[22px] md:text-[28px] leading-[1.2]">{lead}</p>
        <p className="text-[#767676] text-[12px] sm:text-[14px] md:text-[16px] leading-[1.4]">{t}</p>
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
}: {
  label: string;
  title: string;
  body?: string[];
  stats?: Stat[];
  points?: string[];
  reviews?: string;
}) {
  return (
    <div className="bg-[#f9f8f8] rounded-[12px] sm:rounded-[16px] md:rounded-[20px] w-full p-[24px] sm:p-[36px] md:p-[49px] overflow-clip">
      <div className="flex flex-col font-['Work_Sans'] not-italic tracking-[0.42px] gap-[12px] sm:gap-[16px] md:gap-[20px]">
        <p className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-[#666] text-[12px] sm:text-[14px] md:text-[16px]">{label}</p>
        <p className="leading-[normal] text-[#767676] sm:text-[#8c8c8c] text-[18px] sm:text-[24px] md:text-[32px]">{title}</p>
        {stats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] sm:gap-[24px]">
            {stats.map((s) => (
              <div key={s.n}>
                <p className="text-[#666] text-[30px] sm:text-[38px] md:text-[48px] leading-[1.05]">{s.n}</p>
                <p className="text-[#767676] text-[13px] sm:text-[14px] md:text-[16px] mt-[4px]">{s.t}</p>
              </div>
            ))}
          </div>
        )}
        {body.map((b) => (
          <p key={b} className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">{b}</p>
        ))}
        {points.length > 0 && (
          <div className="flex flex-col border-t border-[#e6e4e4]">
            {points.map((p) => (
              <p key={p} className="py-[12px] sm:py-[14px] border-b border-[#e6e4e4] leading-[18px] sm:leading-[20px] md:leading-[22px] text-[#767676] text-[12px] sm:text-[14px] md:text-[16px]">{p}</p>
            ))}
          </div>
        )}
        {reviews && (
          <div className="flex flex-col gap-[6px] pt-[4px]">
            <p className="text-[#666] text-[11px] sm:text-[12px] md:text-[13px] uppercase">What reviewers said</p>
            <p className="leading-[18px] sm:leading-[20px] md:leading-[22px] text-[#666] text-[13px] sm:text-[15px] md:text-[17px]">{reviews}</p>
          </div>
        )}
      </div>
    </div>
  );
}
