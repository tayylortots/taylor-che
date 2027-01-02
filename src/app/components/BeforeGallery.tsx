import { useEffect, useRef, useState } from 'react';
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
  // Focus moves into the view, stays there while it is open, and goes back to where it was after
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null, root = document.getElementById('root');
    box.current?.querySelector('button')?.focus();
    root?.setAttribute('inert', '');
    return () => { root?.removeAttribute('inert'); from?.focus({ preventScroll: true }); };
  }, []);
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const all = [...box.current!.querySelectorAll('button')], first = all[0], last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const btn = "touch pressable inline-flex items-center justify-center size-control-md rounded-full bg-bg/90 text-text hover:bg-bg hover:text-text-strong cursor-pointer focus-visible:outline-white";
  return createPortal(
    <div className="fixed inset-0 z-dialog bg-black/85 flex flex-col items-center justify-center gap-space-4 p-space-4 sm:p-space-6 font-['Work_Sans'] tracking-body" onClick={onClose} ref={box} onKeyDown={trap} role="dialog" aria-modal="true" aria-label="Before screens">
      <button type="button" aria-label="Close" onClick={onClose} className={`${btn} !absolute top-space-4 right-space-4 sm:top-space-5 sm:right-space-5`}><X className="size-icon-md" strokeWidth={1.5} /></button>
      <img src={cur.src} alt={`${cur.l}, ${cur.group}, before`} onClick={(e) => e.stopPropagation()} className="block max-w-full max-h-[78vh] w-auto h-auto rounded-sm object-contain" />
      <div className="flex items-center gap-space-4" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous screen" onClick={() => onChange((index - 1 + n) % n)} className={btn}><ChevronLeft className="size-icon-md" strokeWidth={1.5} /></button>
        <div aria-live="polite" className="text-center min-w-[200px] sm:min-w-[320px]">
          <p className="text-white text-small sm:text-body">{cur.group}, {cur.l}</p>
          <p className="text-white/70 text-caption sm:text-small">{cur.note}</p>
        </div>
        <button type="button" aria-label="Next screen" onClick={() => onChange((index + 1) % n)} className={btn}><ChevronRight className="size-icon-md" strokeWidth={1.5} /></button>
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
  const arrow = "touch pressable inline-flex items-center justify-center size-control-md rounded-full bg-bg text-text ring-1 ring-inset ring-black/[0.08] hover:bg-surface-strong hover:text-text-strong cursor-pointer";
  return (
    <div className="flex flex-col gap-space-4 w-full rounded-sm sm:rounded-md bg-surface p-space-4 md:p-space-5 box-border font-['Work_Sans'] tracking-body">
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge: ${cur.group}, ${cur.l}`} className="pressable-lg relative flex items-center justify-center w-full cursor-zoom-in rounded-sm">
        <img key={cur.src} src={cur.src} alt={`${cur.l}, ${cur.group}, before`} decoding="async" className={`block rounded-sm ring-1 ring-inset ring-black/[0.12] ${cur.tall ? 'h-[420px] sm:h-[520px] w-auto max-w-full' : 'w-full h-auto'}`} style={{ animation: 'beforeFade .25s ease' }} />
      </button>
      <div className="flex items-start justify-between gap-space-4">
        <div className="flex flex-col gap-space-1 min-w-0">
          <p className="text-text text-small md:text-body">{cur.group}, {cur.l}</p>
          <p className="text-text-muted text-caption sm:text-small leading-body">{cur.note}</p>
        </div>
        <div className="flex items-center gap-space-1 shrink-0">
          <span className="mr-space-2 text-text-muted text-caption sm:text-small tabular-nums">{i + 1} / {n}</span>
          <button type="button" aria-label="Previous screen" onClick={() => setI((i - 1 + n) % n)} className={arrow}><ChevronLeft className="size-icon-sm" strokeWidth={1.5} /></button>
          <button type="button" aria-label="Next screen" onClick={() => setI((i + 1) % n)} className={arrow}><ChevronRight className="size-icon-sm" strokeWidth={1.5} /></button>
        </div>
      </div>
      <div className={`grid grid-cols-3 ${cols} gap-space-2 sm:gap-space-3 w-full`}>
        {screens.map((b, k) => (
          <button key={b.src} type="button" onClick={() => setI(k)} aria-label={`${b.group}, ${b.l}`} aria-current={k === i} className="group pressable flex flex-col gap-space-2 text-left min-w-0 cursor-pointer rounded-sm">
            <img src={b.src} alt="" loading="lazy" decoding="async" className={`block w-full h-auto rounded-sm transition-opacity ${k === i ? 'ring-1 ring-black/[0.12] outline outline-2 outline-offset-2 outline-text' : 'ring-1 ring-black/[0.12] opacity-60 group-hover:opacity-100 group-focus-visible:opacity-100'}`} style={{ aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }} />
            <span className={`text-caption leading-heading ${k === i ? 'text-text' : 'text-text-muted group-hover:text-text-strong'}`}>{b.group}<br />{b.l}</span>
          </button>
        ))}
      </div>
      {open && <Lightbox screens={screens} index={i} onChange={setI} onClose={() => setOpen(false)} />}
      <style>{`@keyframes beforeFade{from{opacity:0}to{opacity:1}} @media (prefers-reduced-motion: reduce){img{animation:none!important}}`}</style>
    </div>
  );
}
