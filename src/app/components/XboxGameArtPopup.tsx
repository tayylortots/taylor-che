import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from './Reveal';
import imgGameArtUpdater1 from "figma:asset/00bcda6a058c32edefb1e79dc1d0e87fa730fd0f.png";
import { useEffect } from 'react';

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

interface XboxGameArtPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

export function XboxGameArtPopup({ isOpen, onClose, inline = false }: XboxGameArtPopupProps) {
  // Hide main app scrollbar, generate button, and scroll indicator when modal is open
  useEffect(() => {
    if (inline) return;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = 'hidden';
      }
      
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = 'none';
      }
      
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = 'none';
      }
      
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = 'none';
      }
    } else {
      document.body.style.overflow = '';
      
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = '';
      }
      
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = '';
      }
      
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = '';
      }
      
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = '';
      }
    }
    
    return () => {
      document.body.style.overflow = '';
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = '';
      }
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = '';
      }
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = '';
      }
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = '';
      }
    };
  }, [isOpen]);

  // Page mode: render the case study directly inside the page (no modal)
  if (inline) {
    if (!isOpen) return null;
    return (
      <motion.div
        className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end w-full max-w-[900px] mx-auto pb-space-6 md:pb-space-7"
      >
        <Reveal><Frame /></Reveal>
        <div className="flex flex-col md:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 w-full items-start">
          <Reveal className="relative rounded-sm sm:rounded-md shrink-0 w-full md:w-[574px] h-[280px] sm:h-[400px] md:h-[560px]">
            <img loading="lazy" decoding="async" alt="Xbox Game Art Updater plugin interface" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-sm sm:rounded-md size-full" src={imgGameArtUpdater1} />
          </Reveal>
          <Reveal className="flex-1 font-['Work_Sans'] leading-heading not-italic text-text-muted text-small sm:text-body ">
            Accelerating personal workflow to update game cards within Figma.
          </Reveal>
        </div>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100]"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] w-[92vw] sm:w-[85vw] max-w-[900px] h-[92vh] sm:h-[85vh]"
          >
            <div className="bg-bg h-full content-stretch flex flex-col items-start relative rounded-md ">
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-md shadow-[0px_4px_27.1px_0px_rgba(200,200,200,0.08)]" />
              
              {/* Fixed header section */}
              <div className="w-full pt-space-7 sm:pt-space-8 px-space-5 sm:px-space-7 md:px-space-8 pb-space-4 md:pb-space-5">
                <Frame />
              </div>
              
              {/* Content area - flex column on mobile, row on desktop */}
              <div className="flex flex-col md:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 px-space-5 sm:px-space-7 md:px-space-8 pb-space-5 sm:pb-space-6 md:pb-space-7 flex-1 overflow-auto w-full items-center">
                {/* Image */}
                <div className="relative rounded-sm sm:rounded-md shrink-0 w-full md:w-[574px] h-[280px] sm:h-[400px] md:h-[560px]">
                  <img loading="lazy" decoding="async" alt="Xbox Game Art Updater plugin interface" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-sm sm:rounded-md size-full" src={imgGameArtUpdater1} />
                </div>
                
                {/* Text */}
                <div className="flex-1 font-['Work_Sans'] leading-heading not-italic text-text-muted text-small sm:text-body ">
                  Accelerating personal workflow to update game cards within Figma.
                </div>
              </div>
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute right-[24px] sm:right-[40px] md:right-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity z-30"
                aria-label="Close popup"
              >
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
                  <g>
                    <rect fill="var(--color-surface-strong)" height="28" rx="14" width="28" />
                    <path d="M19 9L9 19" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M9 9L19 19" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}