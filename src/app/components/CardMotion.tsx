import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ROG } from './DeviceShot';
import taskSwitcher from '../../assets/task_switcher_card.mp4';
import taskSwitcherPoster from '../../assets/task_switcher_card_poster.webp';

// Looping muted clips that only play while the card is on screen (and not at all with reduced motion).
function Clip({ src, poster, style }: { src: string; poster: string; style: React.CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden className="absolute pointer-events-none" style={{ objectFit: 'cover', objectPosition: 'top', ...style }} />;
}

const pct = (v: number, t: number) => `${(v / t) * 100}%`;

// Fits a fixed-ratio stage inside whatever space the card gives it.
function Stage({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ containerType: 'size' }}>
      <div className="relative" style={{ width: `min(100cqw, calc(100cqh * ${w / h}))`, aspectRatio: `${w} / ${h}` }}>
        {children}
      </div>
    </div>
  );
}

// Task Switcher card: the ROG frame with the case-study clip playing on its screen.
export function TaskSwitcherCardMotion() {
  const { frame, w, h, screen } = ROG;
  const pad = 2;
  return (
    <Stage w={w} h={h}>
      <Clip
        src={taskSwitcher}
        poster={taskSwitcherPoster}
        style={{ left: pct(screen.x - pad, w), top: pct(screen.y - pad, h), width: pct(screen.w + pad * 2, w), height: pct(screen.h + pad * 2, h), objectPosition: 'center' }}
      />
      <img src={frame} alt="" aria-hidden width={w} height={h} decoding="async" className="absolute inset-0 w-full h-full select-none pointer-events-none" />
    </Stage>
  );
}
