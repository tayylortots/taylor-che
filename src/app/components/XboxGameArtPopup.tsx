import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import imgGameArtUpdater1 from "figma:asset/00bcda6a058c32edefb1e79dc1d0e87fa730fd0f.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-2 sm:gap-space-3 items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Figma Plugin</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 712 1">
            <line stroke="var(--color-icon)" x2="712" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Xbox game art updater</p>
    </div>
  );
}

export function XboxGameArtPopup({ isOpen }: { isOpen: boolean }) {
  if (!isOpen) return null;
  return (
    <motion.div
      className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end w-full max-w-content mx-auto pb-space-6 md:pb-space-7"
    >
      <Reveal><Frame /></Reveal>
      <div className="flex flex-col lg:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 w-full items-start">
        <Reveal className="relative rounded-sm sm:rounded-md shrink-0 lg:shrink w-full lg:flex-[2] lg:min-w-0 h-[280px] sm:h-[400px] md:h-[560px]">
          <img loading="lazy" decoding="async" alt="Xbox Game Art Updater plugin interface" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-sm sm:rounded-md size-full" src={imgGameArtUpdater1} />
        </Reveal>
        <Reveal className="flex-1 font-['Work_Sans'] leading-heading not-italic text-text-muted text-small sm:text-body ">
          Accelerating personal workflow to update game cards within Figma.
        </Reveal>
      </div>
    </motion.div>
  );
}
