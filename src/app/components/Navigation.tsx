import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { bubbleCursor } from './cursorSwitch';
import { intro } from './intro';

type Tab = 'work' | 'contact';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <motion.div
      initial={intro.on ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="absolute top-[40px] left-0 right-0 flex justify-center z-50 pointer-events-auto intro-menu"
    >
      <div className="relative" data-site-menu="">
      <div
        data-menu
        role="navigation"
        aria-label="Main"
        className="flex gap-[4px] items-center justify-center p-[5px] relative rounded-[60px] border border-[#e5e5e5] bg-white/50 backdrop-blur-sm"
        style={{
          backgroundImage: "linear-gradient(100.227deg, rgba(255, 255, 255, 0.2) 8.6627%, rgba(255, 255, 255, 0) 105.84%)"
        }}
      >
        <NavItem
          label="Work"
          isActive={activeTab === 'work'}
          onClick={() => onTabChange('work')}
        />
        <NavItem
          label="Contact"
          isActive={activeTab === 'contact'}
          onClick={() => onTabChange('contact')}
        />
      </div>
      <CursorSwitch />
      </div>
    </motion.div>
  );
}

// The cursor bubble in miniature. Its outline keeps drifting in place, and when the pointer comes near it leans over and swells
// a little on that side, on a soft spring. Switched off, a plain rounded pointer takes its place.
const POINTS = 8, REST = 7.1, NEAR = 130; // NEAR: px at which it starts to notice the pointer
function outline(t: number, lx: number, ly: number) { // t: time; lx, ly: which way it leans, up to about 1
  const pull = Math.hypot(lx, ly), to = Math.atan2(ly, lx);
  const p = Array.from({ length: POINTS }, (_, j) => {
    const a = (j / POINTS) * Math.PI * 2, side = Math.cos(a - to);
    const r = REST * (1 + 0.075 * Math.sin(2 * a + t * 0.9) + 0.055 * Math.sin(3 * a - t * 1.25 + 1) + pull * (0.16 * side - 0.07 * (1 - side * side)));
    return [10 + lx * 1.5 + Math.cos(a) * r, 10 + ly * 1.5 + Math.sin(a) * r];
  });
  const f = (n: number) => n.toFixed(2), at = (j: number) => p[(j + POINTS) % POINTS];
  return `M${f(p[0][0])} ${f(p[0][1])}` + p.map((b, j) => { const a = at(j - 1), c = at(j + 1), d = at(j + 2); return `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join('') + 'Z';
}
function SmallBubble({ on }: { on: boolean }) {
  const svg = useRef<SVGSVGElement>(null), path = useRef<SVGPathElement>(null), tint = useRef<SVGLinearGradientElement>(null);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches) return;
    let raf = 0, last = 0, T = 2, mx = -1e4, my = -1e4, x = 0, y = 0, vx = 0, vy = 0;
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; }, out = () => { mx = my = -1e4; };
    const frame = (t: number) => {
      const dt = Math.min(0.033, (t - last) / 1000); last = t;
      const r = svg.current!.getBoundingClientRect(), dx = mx - r.left - r.width / 2, dy = my - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1;
      const n = Math.max(0, 1 - d / NEAR), k = n * n * (3 - 2 * n) * Math.min(1, d / 14); // stronger the closer it is, and centered again right underneath it
      vx += (((dx / d) * k - x) * 90 - vx * 8) * dt; vy += (((dy / d) * k - y) * 90 - vy * 8) * dt; x += vx * dt; y += vy * dt;
      T += dt * (1 + n * 0.8);
      path.current!.setAttribute('d', outline(T, x, y)); tint.current!.setAttribute('gradientTransform', `rotate(${(T * 12) % 360} 10 10)`);
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); } }); // rests while scrolled away
    io.observe(svg.current!); window.addEventListener('pointermove', move, { passive: true }); document.documentElement.addEventListener('mouseleave', out);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('mouseleave', out); };
  }, [on]);
  return (
    <svg ref={svg} aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" fill="none" className="overflow-visible">
      <defs>
        {/* the cursor's tints, a shade darker so they read at this size */}
        <linearGradient ref={tint} id="switch-sheen" x1="3" y1="3" x2="17" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="hsl(330 38% 74%)" /><stop offset=".5" stopColor="hsl(270 38% 74%)" /><stop offset="1" stopColor="hsl(210 38% 72%)" />
        </linearGradient>
      </defs>
      {on
        ? <path ref={path} d={STILL} stroke="url(#switch-sheen)" strokeWidth="1.25" />
        : <path d="M3.63 6.80C2.56 3.76 3.76 2.56 6.80 3.63L14.86 6.47C17.55 7.42 17.62 8.75 15.04 9.97L13.95 10.49C12.49 11.18 11.18 12.49 10.49 13.95L9.97 15.04C8.75 17.62 7.42 17.55 6.47 14.86Z" stroke="#949494" strokeWidth="1.25" strokeLinejoin="round" />}
    </svg>
  );
}
const STILL = outline(2, 0, 0);

// Turns the bubble cursor on and off. Hangs off the menu's side so the menu itself stays centered; not there on touch screens, which have no cursor.
function CursorSwitch() {
  const [on, setOn] = useState(bubbleCursor.on);
  return (
    <button
      type="button"
      data-cursor-switch
      aria-label="Bubble cursor"
      aria-pressed={on}
      title={on ? 'Turn bubble cursor off' : 'Turn bubble cursor on'}
      onClick={() => { bubbleCursor.set(!on); setOn(!on); }}
      className="absolute left-full top-0 ml-[14px] h-full aspect-square rounded-full border border-[#e5e5e5] bg-white/50 hover:bg-[#f5f5f5] backdrop-blur-sm transition-colors duration-300 cursor-pointer hidden [@media(hover:hover)_and_(pointer:fine)]:flex items-center justify-center p-0"
    >
      <SmallBubble on={on} />
    </button>
  );
}

function NavItem({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'true' : undefined}
      className={`
        relative px-[16px] py-[7px] rounded-[60px] after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[7px] transition-all duration-300 cursor-pointer
        ${isActive
          ? 'bg-[#efefef] shadow-[inset_1px_-2px_11.2px_0px_rgba(0,0,0,0.04)]'
          : 'hover:bg-[#f5f5f5] bg-transparent'
        }
      `}
    >
      <span className={`font-['Work_Sans'] block leading-[normal] not-italic text-[14px] tracking-wide ${isActive ? 'text-[#686868]' : 'text-[#767676]'}`}>
        {label}
      </span>
    </button>
  );
}
