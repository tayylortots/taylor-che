import { motion } from 'motion/react';
import { Reveal } from './Reveal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import imgPolaroid1 from "figma:asset/1cc8a2ee1d5d8f52b0d3f2c8b21e2d8e7cad3e1b.png";
import imgPolaroid2 from "figma:asset/4e80e88c3e88a6a86e833fb5db8c7ba3d4cf1c3a.png";
import svgPaths from "../../imports/svg-8dvhuk7ghz";

function Frame() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-2 sm:gap-space-3 items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Exhibit piece</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 734 1">
            <line stroke="var(--color-icon)" x2="734" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Bobs Entertainment</p>
    </div>
  );
}

function ExternalLink() {
  return (
    <a 
      href="https://bobs-ent.framer.website/"
      target="_blank"
      rel="noopener noreferrer"
      className="relative shrink-0 size-[24px] cursor-pointer hover:opacity-70 transition-opacity" 
      data-name="external-link"
      aria-label="Visit the Bobs Entertainment website (opens in a new tab)"
    >
      <svg aria-hidden="true" className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p1f4c3d00} stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15 3H21V9" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M10 14L21 3" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </a>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-space-6 sm:gap-space-7 items-start justify-center relative shrink-0">
      <div className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body whitespace-nowrap">
        <p className="mb-0">Bobs Entertainment.</p>
        <p className="mb-0">Web, projection, graphic, video.</p>
        <p>2024.</p>
      </div>
      <ExternalLink />
    </div>
  );
}

export function BobsEntertainmentPopup({ isOpen }: { isOpen: boolean }) {
  if (!isOpen) return null;
  return (
    <motion.div
      className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end w-full max-w-[900px] mx-auto pb-space-6 md:pb-space-7"
    >
      <Reveal><Frame /></Reveal>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-x-space-7 gap-y-space-4 md:gap-y-space-5 w-full">
        <Reveal className="relative shrink-0 w-full aspect-square max-w-[455px] md:col-start-1">
          <ImageWithFallback loading="lazy" decoding="async" alt="Bobs Entertainment exhibit piece" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPolaroid1} />
        </Reveal>

        <Reveal className="relative shrink-0 w-full aspect-square max-w-[455px] md:col-start-1">
          <ImageWithFallback loading="lazy" decoding="async" alt="Bobs Entertainment exhibit piece" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPolaroid2} />
        </Reveal>

        {/* Video with controls */}
        <Reveal className="relative shrink-0 w-full max-w-[455px] rounded-sm overflow-hidden bg-black md:col-start-1">
          <video
            controls
            className="w-full h-auto"
            playsInline
            preload="metadata"
          >
            <source src="/bobs_entertainment_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </Reveal>

        {/* Text and link: beside the first image on desktop, centered on it; below the media on small screens */}
        <div className="md:col-start-2 md:row-start-1 md:self-center mt-space-2 md:mt-0">
          <Reveal full={false} delay={0.15}><Frame4 /></Reveal>
        </div>
      </div>
    </motion.div>
  );
}
