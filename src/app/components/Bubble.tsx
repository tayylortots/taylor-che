import { motion, usePresence } from 'motion/react';
import { useMemo, useEffect, useRef, RefObject, useState } from 'react';
import { burst, BURST_MS } from './BubbleCursor';

interface BubbleProps {
  text: string;
  x: number;
  y: number;
  delay: number;
  hasArrow?: boolean;
  constraintRef: RefObject<HTMLDivElement>;
  href?: string;
  slot?: number;
}

export function Bubble({ text, x, y, delay, hasArrow = false, constraintRef, href, slot = 0 }: BubbleProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isPresent, safeToRemove] = usePresence();
  const pillRef = useRef<HTMLDivElement>(null);

  // When the tag is removed it pops like the cursor bubble: a quick swell, then a ring, dashes and droplets burst out
  const removeRef = useRef(safeToRemove);
  removeRef.current = safeToRemove; // it changes identity on every re-render, so it's read through a ref
  const poppedRef = useRef(false);
  useEffect(() => {
    if (isPresent || poppedRef.current) return;
    poppedRef.current = true; // run the pop once, and never restart its timers when other tags re-render
    const reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !pillRef.current) { removeRef.current?.(); return; }
    const SWELL = 90;
    window.setTimeout(() => {
      const r = pillRef.current?.getBoundingClientRect();
      if (r) {
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        burst(cx, cy, r.width, r.height, r.height / 2, cx, cy);
      }
      if (pillRef.current) pillRef.current.style.visibility = 'hidden'; // the tag itself vanishes the instant it bursts
    }, SWELL);
    window.setTimeout(() => removeRef.current?.(), SWELL + BURST_MS + 40);
  }, [isPresent]);

  // Scale down initial bubble positions on small screens so they stay within bounds
  // On phones tags are centered on their spot (so they can't run off the right edge) and spread more vertically
  const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
  // Each tag gets its own slot down the screen (a loose zig-zag) so they never pile up, and the row beside the "is a..." button is skipped
  const XS = [-30, 28, -12, 34, -34, 8, 30, -26, 20, -32, 36, -8, 26, -30, 12, 32, -22, 30, -28, 18];
  const slotY = -205 + slot * 28;
  const mobileY = slotY >= 56 ? slotY + 70 : slotY;
  const scaledX = isSmall ? XS[slot % XS.length] : x;
  const scaledY = isSmall ? mobileY : y;
  
  // Randomize float range slightly for organic feel
  const { floatY, floatX, duration } = useMemo(() => ({
    floatY: 10 + Math.random() * 10,
    floatX: 5 + Math.random() * 5,
    duration: 6 + Math.random() * 4
  }), []);

  const handleClick = () => {
    // Only open link if user didn't drag
    if (href && !isDragging) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      drag
      dragMomentum={true}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 40, power: 0.2 }}
      dragConstraints={constraintRef}
      dragElastic={0}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => {
        // Reset dragging state after a brief delay to prevent click from firing
        setTimeout(() => setIsDragging(false), 100);
      }}
      initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      // pop: a quick swell here; the burst itself is drawn by the effect above
      exit={{ scale: 1.1, transition: { duration: 0.09, ease: 'easeOut' } }}
      transition={{
        opacity: { duration: 0.8, delay, ease: "easeOut" },
        scale: { duration: 0.8, delay, ease: "backOut" },
        rotate: { duration: 0.8, delay, ease: "backOut" },
      }}
      className="absolute z-20 pointer-events-auto"
      style={{ left: '50%', top: '50%', marginLeft: scaledX, marginTop: scaledY, ...(isSmall ? { translate: '-50% -50%' } : {}) }}
    >
      <motion.div
        ref={pillRef}
        animate={{
          y: [0, -floatY, 0],
          x: [0, floatX, 0, -floatX, 0],
        }}
        transition={{
          y: { duration: duration, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" },
          x: { duration: duration * 1.3, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" },
        }}
        onClick={handleClick}
        className={`px-6 py-3 rounded-full border border-white/40 flex items-center gap-2 group transition-shadow select-none ${
          href ? 'cursor-pointer hover:shadow-lg' : 'cursor-grab active:cursor-grabbing'
        }`}
        style={{
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)",
          backdropFilter: "blur(5px)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.07), inset 0 0 0 1px rgba(255, 255, 255, 0.3), inset 0 4px 6px rgba(255, 255, 255, 0.5)",
        }}
      >
        <span className="text-[#757575] font-['Work_Sans'] text-lg whitespace-nowrap pointer-events-none">
          {text}
        </span>
        {hasArrow && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#757575]">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </motion.div>
    </motion.div>
  );
}