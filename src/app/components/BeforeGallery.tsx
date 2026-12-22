import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// "Before" screens: one large viewer with a thumbnail strip, and a full-screen view on click.
export type BeforeScreen = { src: string; group: string; l: string; note: string; tall?: boolean };

function Lightbox({ screens, index, onChange, onClose }: { screens: BeforeScreen[]; index: number; onChange: (i: number) => void; onClose: () => void }) {
  const n = screens.length;
  const cur = screens[index];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % n);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, n, onChange, onClose]);
  const btn = "inline-flex items-center justify-center size-[40px] rounded-full bg-white/90 text-[#666] hover:bg-white transition-colors";
  return createPortal(
    <div className="fixed inset-0 z-[400] bg-black/85 flex flex-col items-center justify-center gap-[16px] p-[16px] sm:p-[32px] font-['Work_Sans'] tracking-[0.42px]" onClick={onClose} role="dialog" aria-modal="true" aria-label="Before screens">
      <button type="button" aria-label="Close" onClick={onClose} className={`${btn} absolute top-[16px] right-[16px] sm:top-[24px] sm:right-[24px]`}><X className="size-[18px]" strokeWidth={1.5} /></button>
      <img src={cur.src} alt={`${cur.l}, ${cur.group}, before`} onClick={(e) => e.stopPropagation()} className="block max-w-full max-h-[78vh] w-auto h-auto rounded-[8px] sm:rounded-[12px] object-contain" />
      <div className="flex items-center gap-[16px]" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous screen" onClick={() => onChange((index - 1 + n) % n)} className={btn}><ChevronLeft className="size-[18px]" strokeWidth={1.5} /></button>
        <div className="text-center min-w-[200px] sm:min-w-[320px]">
          <p className="text-white text-[14px] sm:text-[16px]">{cur.group}, {cur.l}</p>
          <p className="text-white/70 text-[12px] sm:text-[14px]">{cur.note}</p>
        </div>
        <button type="button" aria-label="Next screen" onClick={() => onChange((index + 1) % n)} className={btn}><ChevronRight className="size-[18px]" strokeWidth={1.5} /></button>
      </div>
    </div>,
    document.body
  );
}

export function BeforeGallery({ screens }: { screens: BeforeScreen[] }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = screens.length;
  const cur = screens[i];
  const cols = n === 5 ? 'sm:grid-cols-5' : 'sm:grid-cols-6';
  const arrow = "inline-flex items-center justify-center size-[32px] sm:size-[36px] rounded-full bg-white text-[#666] ring-1 ring-inset ring-black/[0.08] hover:bg-[#f1f1f1] transition-colors";
  return (
    <div className="flex flex-col gap-[16px] sm:gap-[20px] w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] p-[16px] sm:p-[20px] md:p-[24px] box-border font-['Work_Sans'] tracking-[0.42px]">
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge: ${cur.group}, ${cur.l}`} className="relative flex items-center justify-center w-full cursor-zoom-in">
        <img key={cur.src} src={cur.src} alt={`${cur.l}, ${cur.group}, before`} decoding="async" className={`block rounded-[8px] sm:rounded-[10px] md:rounded-[12px] ring-1 ring-inset ring-black/[0.12] ${cur.tall ? 'h-[420px] sm:h-[520px] w-auto max-w-full' : 'w-full h-auto'}`} style={{ animation: 'beforeFade .25s ease' }} />
      </button>
      <div className="flex items-start justify-between gap-[16px]">
        <div className="flex flex-col gap-[2px] min-w-0">
          <p className="text-[#666] text-[12px] sm:text-[14px] md:text-[16px]">{cur.group}, {cur.l}</p>
          <p className="text-[#767676] text-[12px] sm:text-[14px] leading-[1.4]">{cur.note}</p>
        </div>
        <div className="flex items-center gap-[10px] shrink-0">
          <span className="text-[#8c8c8c] text-[12px] sm:text-[14px] tabular-nums">{i + 1} / {n}</span>
          <button type="button" aria-label="Previous screen" onClick={() => setI((i - 1 + n) % n)} className={arrow}><ChevronLeft className="size-[16px]" strokeWidth={1.5} /></button>
          <button type="button" aria-label="Next screen" onClick={() => setI((i + 1) % n)} className={arrow}><ChevronRight className="size-[16px]" strokeWidth={1.5} /></button>
        </div>
      </div>
      <div className={`grid grid-cols-3 ${cols} gap-[8px] sm:gap-[12px] w-full`}>
        {screens.map((b, k) => (
          <button key={b.src} type="button" onClick={() => setI(k)} aria-label={`${b.group}, ${b.l}`} aria-current={k === i} className="flex flex-col gap-[6px] text-left min-w-0">
            <img src={b.src} alt="" loading="lazy" decoding="async" className={`block w-full h-auto rounded-[6px] sm:rounded-[8px] transition-opacity ${k === i ? 'ring-1 ring-black/[0.12] outline outline-2 outline-offset-2 outline-[#666]' : 'ring-1 ring-black/[0.12] opacity-60 hover:opacity-100'}`} style={{ aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }} />
            <span className={`text-[11px] sm:text-[12px] leading-[1.3] ${k === i ? 'text-[#666]' : 'text-[#8c8c8c]'}`}>{b.group}<br />{b.l}</span>
          </button>
        ))}
      </div>
      {open && <Lightbox screens={screens} index={i} onChange={setI} onClose={() => setOpen(false)} />}
      <style>{`@keyframes beforeFade{from{opacity:0}to{opacity:1}} @media (prefers-reduced-motion: reduce){img{animation:none!important}}`}</style>
    </div>
  );
}
