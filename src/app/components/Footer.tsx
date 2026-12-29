
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FooterBubbles } from './FooterBubbles';
import svgPaths from '../../imports/svg-m6bckdirl1';

export function Footer({ onScrollToTop, isRevealed }: { onScrollToTop: () => void; isRevealed: boolean }) {
  // Once the visitor has stayed on the footer for a few seconds, calm bubbles start to drift across it
  const [calm, setCalm] = useState(false);
  useEffect(() => {
    if (!isRevealed) { setCalm(false); return; }
    const t = setTimeout(() => setCalm(true), 2500);
    return () => clearTimeout(t);
  }, [isRevealed]);

  return (
    <motion.div
      className="w-full h-full relative overflow-hidden rounded-[12px] sm:rounded-[20px] flex flex-col items-center justify-center sm:[--c:400px] md:[--c:520px]" style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always', containerType: 'size' }}
      animate={{ backgroundColor: isRevealed ? '#5b8da3' : '#757575' }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >

      <style>{`
@media (max-width:639px){
.ft-vars{--u:min(calc(100cqw / 382),calc(100cqh / 800));--oy:calc(50% - 400 * var(--u));--dd:0px;--hf:56;--hs:44;--c:calc(280 * var(--u))}
.ft-ty{display:block}
@container (min-aspect-ratio: 7/10){
.ft-vars{--u:min(calc(100cqw / 382),calc(100cqh / 650));--oy:calc(50% - 325 * var(--u));--dd:calc(105 * var(--u));--hf:46;--hs:36}
.ft-ty{display:inline}
}}
`}</style>
      <div className="ft-vars absolute inset-0">
      {/* Circle Graphic - clickable, triggers color shift */}
      <motion.div
        className="absolute left-1/2 top-[calc(var(--oy)_+_385*var(--u)_-_var(--dd))] sm:top-1/2 -translate-x-1/2 -translate-y-1/2 w-[var(--c)] h-[var(--c)] select-none z-10 pointer-events-none"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isRevealed ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        {/* Gray circle (default) */}
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 602 602"
          fill="none"
          animate={{ opacity: isRevealed ? 0 : 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <circle cx="301" cy="301" r="301" fill="url(#footer_gray_grad)" />
          <defs>
            <linearGradient id="footer_gray_grad" x1="301" y1="-112.137" x2="301" y2="602" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C9C9C9" />
              <stop offset="1" stopColor="#757575" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Cream circle (activated) */}
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 602 602"
          fill="none"
          animate={{ opacity: isRevealed ? 1 : 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <circle cx="301" cy="301" r="301" fill="url(#footer_cream_grad)" />
          <defs>
            <linearGradient id="footer_cream_grad" x1="301" y1="-112.137" x2="301" y2="602" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F9F8D0" />
              <stop offset="1" stopColor="rgba(255,238,184,0)" />
            </linearGradient>
          </defs>
        </motion.svg>
      </motion.div>

      {/* Calm bubbles, behind the clouds and the small text */}
      <FooterBubbles active={calm} />

      {/* Left Cloud — slides in from left */}
      <motion.div
        className="absolute z-20 pointer-events-none w-[calc(180*var(--u))] sm:w-[240px] md:w-[280px] h-auto left-[calc(50%_-_92*var(--u))] top-[calc(var(--oy)_+_427*var(--u)_-_var(--dd))] sm:left-[26.5%] sm:top-[57.7%]"
        initial={false}
        animate={isRevealed ? { x: 0, opacity: 1 } : { x: '-120%', opacity: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: isRevealed ? 0.25 : 0 }}
      >
        {/* The SVG path draws the cloud upside-down; flip it */}
        <div className="w-full h-full" style={{ transform: 'scaleY(-1) rotate(180deg)' }}>
          <svg className="w-full h-auto" fill="none" viewBox="0 0 347 169" preserveAspectRatio="xMidYMid meet">
            <path d={svgPaths.p18eb9f80} fill="white" />
          </svg>
        </div>
      </motion.div>

      {/* Right Cloud — slides in from right */}
      <motion.div
        className="absolute z-20 pointer-events-none w-[calc(100*var(--u))] sm:w-[130px] md:w-[150px] h-auto left-[calc(50%_+_62*var(--u))] top-[calc(var(--oy)_+_357*var(--u)_-_var(--dd))] sm:left-[66%] sm:top-[41.9%]"
        initial={false}
        animate={isRevealed ? { x: 0, opacity: 1 } : { x: '220%', opacity: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: isRevealed ? 0.35 : 0 }}
      >
        <svg className="w-full h-auto" fill="none" viewBox="0 0 189 92" preserveAspectRatio="xMidYMid meet">
          <path d={svgPaths.p1b586800} fill="white" />
        </svg>
      </motion.div>

      {/* Main Text — gray (fades out) */}
      <motion.div
        className="absolute left-1/2 top-[calc(var(--oy)_+_165*var(--u)_-_0.8*var(--dd))] sm:top-[15%] -translate-x-1/2 -translate-y-1/2 z-0 text-center pointer-events-none select-none w-full px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: isRevealed ? 0 : 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0 }}
      >
        <h1 className="text-[length:calc(var(--hf)*var(--u))] sm:text-[clamp(48px,min(9vw,15vh),90px)] md:text-[clamp(56px,min(9vw,17vh),128px)] leading-tight font-black font-['Noto_Sans_SC'] text-transparent bg-clip-text bg-gradient-to-b from-[#d9d9d9] to-[#737373]">
          谢谢 <span className="ft-ty font-['Work_Sans'] italic font-extralight text-[length:calc(var(--hs)*var(--u))] sm:text-[clamp(48px,min(9vw,15vh),90px)] md:text-[clamp(56px,min(9vw,17vh),128px)] whitespace-nowrap">(thank you).</span>
        </h1>
      </motion.div>

      {/* Main Text — cream (fades in on activate) */}
      <motion.div
        className="absolute left-1/2 top-[calc(var(--oy)_+_165*var(--u)_-_0.8*var(--dd))] sm:top-[15%] -translate-x-1/2 -translate-y-1/2 z-0 text-center pointer-events-none select-none w-full px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: isRevealed ? 1 : 0, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0 }}
      >
        <h1 className="text-[length:calc(var(--hf)*var(--u))] sm:text-[clamp(48px,min(9vw,15vh),90px)] md:text-[clamp(56px,min(9vw,17vh),128px)] leading-tight font-black font-['Noto_Sans_SC'] text-transparent bg-clip-text bg-gradient-to-b from-[#fefed6] to-[rgba(243,238,190,0)]">
          谢谢 <span className="ft-ty font-['Work_Sans'] italic font-extralight text-[length:calc(var(--hs)*var(--u))] sm:text-[clamp(48px,min(9vw,15vh),90px)] md:text-[clamp(56px,min(9vw,17vh),128px)] whitespace-nowrap">(thank you).</span>
        </h1>
      </motion.div>

      {/* Footer Meta — bottom left */}
      <motion.div
        className="absolute top-[calc(var(--oy)_+_585*var(--u)_-_var(--dd))] sm:top-auto sm:bottom-8 md:bottom-12 left-1/2 sm:left-8 md:left-12 -translate-x-1/2 sm:translate-x-0 font-['Work_Sans'] text-[length:max(11px,calc(14*var(--u)))] sm:text-[16px] md:text-[20px] leading-normal w-[calc(200*var(--u))] sm:w-[180px] md:w-[200px] text-center sm:text-left z-20 pointer-events-auto"
        initial={{ opacity: 0, x: -20 }}
        animate={isRevealed ? { opacity: 1, x: 0, color: isRevealed ? '#fefed6' : '#cecece' } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
      >
        designed in claude and vs code.
      </motion.div>

      {/* Back to Top — bottom center, tight hitbox */}
      <motion.button
        onClick={onScrollToTop}
        className="absolute top-[calc(var(--oy)_+_668*var(--u)_-_var(--dd))] sm:top-auto sm:bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 inline-flex items-center gap-[6px] sm:gap-[8px] md:gap-[10px] z-20 pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
        style={{ width: 'max-content' }}
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="sm:w-[22px] sm:h-[22px] md:w-[24px] md:h-[24px]">
          <motion.path
            d="M12 19V5"
            animate={{ stroke: isRevealed ? '#fefed5' : '#cecece' }}
            transition={{ duration: 1.2 }}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M5 12L12 5L19 12"
            animate={{ stroke: isRevealed ? '#fefed5' : '#cecece' }}
            transition={{ duration: 1.2 }}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <motion.span
          className="font-['Work_Sans'] text-[length:max(11px,calc(14*var(--u)))] sm:text-[16px] md:text-[20px]"
          animate={{ color: isRevealed ? '#fefed5' : '#cecece' }}
          transition={{ duration: 1.2 }}
        >
          back to top
        </motion.span>
      </motion.button>

      {/* Thanks for visiting — bottom right */}
      <motion.div
        className="absolute top-[calc(var(--oy)_+_712*var(--u)_-_var(--dd))] sm:top-auto sm:bottom-8 md:bottom-12 left-1/2 sm:left-auto -translate-x-1/2 sm:translate-x-0 sm:right-8 md:right-12 font-['Work_Sans'] text-[length:max(11px,calc(14*var(--u)))] sm:text-[16px] md:text-[20px] leading-normal text-center sm:text-right z-20 pointer-events-auto"
        initial={{ opacity: 0, x: 20 }}
        animate={isRevealed ? { opacity: 1, x: 0, color: isRevealed ? '#fefed6' : '#cecece' } : { opacity: 0, x: 20 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
      >
        thanks for visiting!
      </motion.div>

      </div>
    </motion.div>
  );
}