import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from './Reveal';
import { ResultPanel } from './ResultPanel';
import { useState, useRef, useEffect } from 'react';
import svgPaths from "../../imports/svg-o69cactyx9";
import Maximize from "../../imports/Maximize2";
import Minimize from "../../imports/Minimize";
import imgHeroImage from "figma:asset/659f74717bdbad2f0b3a44a3ab16ca1c1fe66bd9.png";
import imgImage49 from "figma:asset/c5ae07c93e4115b01beb676f6d72701d2ae9498a.png";
import imgSearchSuggestions1 from "figma:asset/9f41fe3b12231a48e93731f866c75ea0379eae8e.png";
import imgChannel1 from "figma:asset/23b92187e10292f0894c530ae37fecb1a5618211.png";
import imgLibraryItemCard1 from "figma:asset/d5fb6d486121a06744f140a34a20937230623866.png";
import imgSearchResults211 from "figma:asset/e9d3487121a1c8cf5c91e0e955cead775d346bcb.png";
import imgFinalImage1 from "figma:asset/3f5678935f4f24f1a8e441f23e32591fd57ee466.png";
import imgDsButtons from "../../assets/ucla_ds_buttons.webp";
import imgDsLinks from "../../assets/ucla_ds_links.webp";
import imgDsDropdown from "../../assets/ucla_ds_dropdown.webp";
import imgDsControls from "../../assets/ucla_ds_controls.webp";
import imgDsCriteria from "../../assets/ucla_ds_criteria.webp";
import imgDsAccess from "../../assets/ucla_ds_access.webp";
import imgDsResults from "../../assets/ucla_ds_results.webp";

function Frame5() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-2 sm:gap-space-3 items-start sm:items-center relative shrink-0 w-full">
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">Redesign</p>
      <div className="h-0 relative flex-1 hidden sm:block">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg aria-hidden="true" className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 675 1">
            <line stroke="var(--color-icon)" x2="675" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p role="heading" aria-level={1} tabIndex={-1} data-page-title="" className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-body">UCLA Library search experience</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-surface-subtle h-[200px] sm:h-[280px] md:h-[336px] overflow-clip relative rounded-sm sm:rounded-md shrink-0 w-full flex items-center justify-center p-space-4 md:p-space-5">
      <div className="relative rounded-sm w-full max-w-[70%] sm:max-w-[60%] md:max-w-[473px] h-[70%] sm:h-[80%] md:h-[295px]" data-name="hero image">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm ">
          <img loading="lazy" decoding="async" alt="UCLA Library search interface" className="absolute h-[113.98%] left-0 max-w-none top-[-0.05%] w-full" src={imgHeroImage} />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 items-start not-italic relative shrink-0 text-small md:text-body tracking-[0.42px] w-full">
      <p role="heading" aria-level={2} className="leading-heading relative shrink-0 text-text">Overview</p>
      <p className="leading-body relative shrink-0 text-text-muted w-full">As designers for the UCLA Library, we spent the year identifying pain points in Primo, the search engine that supports over 40,000 students, to improve the library search experience.</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 items-start not-italic relative shrink-0 text-small md:text-body tracking-[0.42px] w-full">
      <p role="heading" aria-level={3} className="leading-heading relative shrink-0 text-text">Outcome</p>
      <p className="leading-body relative shrink-0 text-text-muted w-full">Over six months, I identified major areas for improvement and presented issues and recommendations for enhancing Primo to a UC board of 10+ representatives, receiving strong positive feedback.</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start justify-center relative w-full sm:flex-[1_0_0]">
      <Frame7 />
      <Frame8 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-space-2 items-start relative shrink-0 w-[80px] sm:w-[90px] md:w-[106px]">
      <p className="relative shrink-0 text-text">Role</p>
      <p className="relative shrink-0 text-text-muted">Design lead</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-space-2 items-start relative shrink-0 w-[80px] sm:w-[90px] md:w-[106px]">
      <p className="relative shrink-0 text-text">Year</p>
      <p className="relative shrink-0 text-text-muted">2023</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-5 sm:gap-space-6 items-start leading-heading not-italic relative shrink-0 text-small md:text-body tracking-[0.42px]">
      <Frame13 />
      <Frame14 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <Frame12 />
      <Frame10 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4 items-start relative w-full sm:flex-[1_0_0]">
      <p className="leading-body relative shrink-0 text-text text-small md:text-body">The problem</p>
      <p role="heading" aria-level={2} className="leading-heading relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">Search results lack relevance, context, and error support</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row font-['Work_Sans'] gap-space-4 sm:gap-space-5 md:gap-space-6 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <Frame23 />
      <p className="w-full sm:flex-[1_0_0] leading-[0] relative text-text-muted text-small md:text-body whitespace-pre-wrap">
        <span className="leading-body ">{`Users often encountered irrelevant search results and lacked enough context to quickly assess resource relevance. `}</span>
        <span className="leading-body text-text">The system did not support error prevention, accessibility prioritization, or efficient search refinement,</span>
        <span className="leading-body ">{` forcing users to take extra steps to find the right materials.`}</span>
      </p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-surface-subtle h-[180px] sm:h-[250px] md:h-[336px] overflow-clip relative rounded-sm sm:rounded-md shrink-0 w-full">
      <div className="absolute inset-[9.82%_21.93%_9.82%_21.83%] rounded-sm" data-name="image 49">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm">
          <img loading="lazy" decoding="async" alt="Search results example" className="absolute h-[116.38%] left-0 max-w-none top-[-10.34%] w-full" src={imgImage49} />
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-space-2 sm:gap-space-3 md:gap-space-4 items-start relative w-full sm:flex-[1_0_0]">
      <p className="leading-body relative shrink-0 text-text text-small md:text-body">User research</p>
      <p role="heading" aria-level={2} className="leading-heading relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">In fact, here are what users say about the current experience...</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col sm:flex-row font-['Work_Sans'] gap-space-4 sm:gap-space-5 md:gap-space-6 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <Frame22 />
      <p className="w-full sm:flex-[1_0_0] leading-[0] relative text-text-muted text-small md:text-body whitespace-pre-wrap">
        <span className="leading-body ">{`I interviewed `}</span>
        <span className="leading-body text-text">5 undergrad and 5 grad students</span>
        <span className="leading-body ">
          {` to assess find their resources and their overall feelings about the experience. `}
          <br aria-hidden="true" />
          <br aria-hidden="true" />
        </span>
      </p>
    </div>
  );
}

function QuoteBox({ quote, attribution }: { quote: string; attribution: string }) {
  return (
    <div className="content-stretch flex flex-col gap-space-2 md:gap-space-3 items-end justify-center relative shrink-0 w-full h-full">
      <div className="relative rounded-md shrink-0 w-full flex-1 flex items-center" style={{ backgroundImage: "linear-gradient(94.663deg, rgba(255, 255, 255, 0.2) 8.6627%, rgba(255, 255, 255, 0) 105.84%)" }}>
        <div aria-hidden="true" className="absolute border border-[#808080] border-solid inset-0 pointer-events-none rounded-md " />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-space-4 md:p-space-5 relative w-full">
            <p className="flex-[1_0_0] font-['Work_Sans'] leading-heading min-h-px min-w-px not-italic relative text-text-muted text-small md:text-lead whitespace-pre-wrap">{quote}</p>
          </div>
        </div>
      </div>
      <p className="font-['Work_Sans'] leading-heading not-italic relative shrink-0 text-text-muted text-small md:text-lead text-right w-full whitespace-pre-wrap">{attribution}</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <Frame17 />
      
      {/* 2x2 Quote Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-3 sm:gap-space-4 md:gap-space-5 w-full">
        <QuoteBox 
          quote={`"The search results often shows really unexpected results. Like, why does a dissertation about 'The Quality of Video Gaming Communities...' show when I type 'history of films'!?"`}
          attribution="-grad student"
        />
        <QuoteBox 
          quote="Maybe it's because I'm a film student, but it would be helpful for me to have the DVDs separated from the general search."
          attribution="-film student"
        />
        <QuoteBox 
          quote="Being able to read summaries before clicking into the item pages would be helpful."
          attribution="-grad student"
        />
        <QuoteBox 
          quote={`Availability is a big factor when deciding to click an article. It's frustrating when I find a good article, but it ends up not being available. `}
          attribution="-undergrad student"
        />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-surface-subtle min-h-[160px] sm:min-h-[220px] md:min-h-[280px] overflow-clip relative rounded-sm sm:rounded-md shrink-0 w-full p-space-4 md:p-space-5">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic tracking-[0.42px] whitespace-pre-wrap">
        <p role="heading" aria-level={2} className="leading-body relative shrink-0 text-text text-small md:text-body w-full">Balancing the needs of two audiences</p>
        <p className="leading-[0] relative text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">
          <span className="leading-heading text-text">Students</span>
          <span className="leading-heading">{` wanted a simple search experience, as if performing a Google Search, but`}</span>
          <span className="leading-heading text-text">{` librarians`}</span>
          <span className="leading-heading">{` and researchers want to maintain traditional research practices.`}</span>
        </p>
      </div>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className="leading-body relative shrink-0 text-text text-small md:text-body">Ideating</p>
      <p role="heading" aria-level={2} className="leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap">Initial proposed ideas</p>
      <p className="leading-[0] min-w-full relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">
        <span className="leading-body ">{`From looking at `}</span>
        <span className="leading-body text-text">11 different library sites</span>
        <span className="leading-body ">{` and user testing their search engines, I noted 3 reoccurring features that we lacked and might improve our own engine.`}</span>
      </p>
    </div>
  );
}

function IdeaRow({ image, number, title }: { image: string; number: string; title: string }) {
  return (
    <div className="content-stretch flex flex-col sm:flex-row gap-space-5 md:gap-space-7 items-start sm:items-center relative shrink-0 w-full">
      <div className="bg-[#3b3b3b] h-[180px] sm:h-[260px] md:h-[336px] overflow-clip relative rounded-sm shrink-0 w-full sm:w-[240px] md:w-[357px] flex items-center justify-center">
        <img loading="lazy" decoding="async" alt={`Mockup for ${number}`} className="max-w-[85%] max-h-[60%] object-contain pointer-events-none" src={image} />
      </div>
      <div className="content-stretch flex flex-col gap-space-2 items-start justify-center leading-body min-h-px min-w-px relative text-text-muted text-small md:text-body tracking-[0.42px] sm:flex-[1_0_0]">
        <p className="font-['Work_Sans'] font-regular relative shrink-0 text-text">{number}</p>
        <p role="heading" aria-level={3} className="font-['Work_Sans'] font-regular relative shrink-0">{title}</p>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <IdeaRow 
        image={imgSearchSuggestions1}
        number="Idea #1"
        title="Suggested search terms"
      />
      <IdeaRow 
        image={imgChannel1}
        number="Idea #2"
        title="Channels for suggested materials"
      />
      <IdeaRow 
        image={imgLibraryItemCard1}
        number="Idea #3"
        title="Redesigning the card component to surface key information that enables students to evaluate and select resources directly from the search page."
      />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <Frame47 />
      <Frame32 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-surface-subtle min-h-[180px] sm:min-h-[240px] md:min-h-[300px] overflow-clip relative rounded-sm sm:rounded-md shrink-0 w-full p-space-4 md:p-space-5">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic tracking-[0.42px] whitespace-pre-wrap">
        <p role="heading" aria-level={2} className="leading-body relative shrink-0 text-text text-small md:text-body w-full">A surprise constraint</p>
        <p className="leading-[0] relative text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-full">
          <span className="leading-heading">{`Primo, our back-end service, is very constrained. After reviewing the wireframes with our PM and developers, we determined that `}</span>
          <span className="leading-heading text-text">Primo's backend limitations would prevent the implementation of a "suggestions" feature</span>
          <span className="leading-heading">, requiring us to explore alternative solutions.</span>
        </p>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
      <p className="leading-body relative shrink-0 text-text text-small md:text-body">The solution</p>
      <p role="heading" aria-level={2} className="leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap">Prioritizing impact within a smaller design scope</p>
      <p className="leading-body min-w-full relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Returning to the drawing board, we focused on two shippable features that would still provide students with guidance when navigating Primo's search.</p>
    </div>
  );
}

function Frame38() {
  const captionText = "font-['Work_Sans'] leading-body not-italic text-text-muted text-caption lg:text-small tracking-[0.42px]";
  return (
    <div className="bg-surface-subtle overflow-clip relative rounded-sm w-full p-space-4 md:p-space-5">
      <div className="flex flex-col lg:flex-row gap-space-4 lg:gap-0">
        {/* Screenshot */}
        <div className="relative w-full lg:w-[62.7%] lg:shrink-0 rounded-sm overflow-hidden">
          <img loading="lazy" decoding="async" alt="Search results improvement" className="w-full h-auto object-contain pointer-events-none rounded-sm " src={imgSearchResults211} />
        </div>

        {/* Captions: under the screenshot on small screens, beside it (with leader lines) on large screens */}
        <div className="flex flex-row gap-space-4 sm:gap-space-5 lg:gap-0 lg:block lg:relative lg:flex-1 lg:ml-[3.6%]">
          {/* Bracket pointing at the result cards */}
          <div className="hidden lg:block absolute left-0 top-[0.6%] h-[44.7%] w-[14px] xl:w-[17px]">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5833 154.667">
              <path d={svgPaths.p2973cd00} fill="var(--color-icon)" />
            </svg>
          </div>
          <div className="flex-1 lg:flex-none">
            <p className={`${captionText} lg:absolute lg:left-[28px] xl:left-[30px] lg:right-0 lg:top-[10%]`}>Enhancing search result cards so users can quickly evaluate resources and see availability and key details when available.</p>
          </div>

          {/* Line pointing at the banner */}
          <div className="flex-1 lg:flex-none lg:absolute lg:left-0 lg:right-0 lg:top-[52.9%] lg:flex lg:items-center lg:gap-space-4 xl:gap-space-3">
            <svg className="hidden lg:block shrink-0 w-[14px] xl:w-[17px] h-auto rotate-180" fill="none" viewBox="0 0 18.3333 2.66667">
              <path d={svgPaths.p3a3b5d80} fill="var(--color-icon)" />
            </svg>
            <p className={captionText}>{`A graphic banner to provide ways users can refine their search, if the first 10 results don't show their desired material.`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 md:gap-space-7 items-start relative shrink-0 w-full">
      <Frame36 />
      <Frame38 />
    </div>
  );
}

function Frame40() {
  return (
    <ResultPanel
      plain
      label="The impact"
      title="Highly positive reception from the UC Library board and from usability tests"
      body={["The proposals were well received by the UC Library board and validated through 8 usability tests. UC Libraries are using our recommendations to work with Primo on back-end improvements. Success will be measured through repeated use, higher Advanced Search engagement, and increased user confidence in finding resources."]}
    />
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-space-5 sm:gap-space-6 items-center justify-center relative shrink-0 w-full">
      <Frame40 />
      <div className="h-auto max-h-[250px] sm:max-h-[320px] md:max-h-[376px] relative shrink-0 w-full max-w-[450px] sm:max-w-[550px] md:max-w-[656px]" data-name="final image 1">
        <img loading="lazy" decoding="async" alt="Final design solution" className="w-full h-auto max-w-none object-cover pointer-events-none" src={imgFinalImage1} />
      </div>
    </div>
  );
}

function DsTile({ src, alt, caption, label, className = '' }: { src: string; alt: string; caption: string; label: string; className?: string }) {
  const captionText = "font-['Work_Sans'] leading-body not-italic text-text-muted text-caption md:text-small tracking-[0.42px]";
  return (
    <div className={`flex flex-col gap-space-2 sm:gap-space-3 min-w-0 ${className}`}>
      <div className="bg-surface-subtle rounded-sm sm:rounded-md p-space-4 md:p-space-5 flex items-center justify-center flex-1">
        <img loading="lazy" decoding="async" alt={alt} className="w-full h-auto max-h-[520px] object-contain pointer-events-none" src={src} />
      </div>
      <div className="flex flex-col gap-space-1">
        <p className="font-['Work_Sans'] not-italic text-text text-caption md:text-small tracking-[0.42px]">{label}</p>
        <p className={captionText}>{caption}</p>
      </div>
    </div>
  );
}

function FrameDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-space-7 sm:gap-space-8 items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col font-['Work_Sans'] gap-space-2 sm:gap-space-3 md:gap-space-4 items-start not-italic relative shrink-0 tracking-[0.42px] w-full">
        <p className="leading-body relative shrink-0 text-text text-small md:text-body">Design system</p>
        <p role="heading" aria-level={2} className="leading-heading min-w-full relative shrink-0 text-text-muted sm:text-text-soft text-lead sm:text-title md:text-heading w-[min-content] whitespace-pre-wrap">Aligning Primo with the new UCLA Library design system</p>
        <p className="leading-body min-w-full relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Alongside the search features, I redesigned Primo's interface components to align more closely with the new UCLA Library web design system, so the search tool feels like part of the same library experience. I redrew the buttons, links, form controls, labels, and navigation actions with their default and hover states, then rebuilt the key screens with them.</p>
      </div>
      <div className="flex flex-col gap-space-4 md:gap-space-5 w-full">
        <p role="heading" aria-level={3} className="leading-body font-['Work_Sans'] text-text text-small md:text-body tracking-[0.42px]">Components</p>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-x-space-3 sm:gap-x-space-4 md:gap-x-space-5 gap-y-space-6 sm:gap-y-space-7 w-full">
        <DsTile className="md:col-span-3" src={imgDsButtons} alt="Primary button styles on desktop and mobile, default and hover, with and without an arrow" label="Buttons" caption="Primary buttons for desktop and mobile, default and hover." />
        <DsTile className="md:col-span-3" src={imgDsControls} alt="Toggle, checkbox, label and navigation bar button styles" label="Controls" caption="Toggle, checkbox, label, and nav bar button states." />
        <DsTile className="md:col-span-4" src={imgDsLinks} alt="Primary link styles for how to get it, journal contents, available online and check availability" label="Links" caption="Link styles for access and availability actions, with underlined hover states." />
        <DsTile className="md:col-span-2" src={imgDsDropdown} alt="Sort by drop-down in closed and open states" label="Drop-down" caption="Sort drop-down, closed and open." />
        </div>
      </div>
      <div className="flex flex-col gap-space-4 md:gap-space-5 w-full">
        <p role="heading" aria-level={3} className="leading-body font-['Work_Sans'] text-text text-small md:text-body tracking-[0.42px]">In context</p>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-x-space-3 sm:gap-x-space-4 md:gap-x-space-5 gap-y-space-6 sm:gap-y-space-7 w-full">
        <DsTile className="md:col-span-3" src={imgDsAccess} alt="Access Online and Request pop-up using the redesigned components" label="Access Online" caption="The access and request pop-up, rebuilt with the new buttons and links." />
        <DsTile className="md:col-span-3" src={imgDsCriteria} alt="Advanced Search modal using the redesigned form components" label="Advanced Search" caption="The Advanced Search form with the updated tabs, radio options, filter rows, and drop-downs." />
        <DsTile className="md:col-span-6" src={imgDsResults} alt="Search results page using the redesigned components" label="Search results" caption="The results page with the redesigned facets, result cards, and action buttons." />
        </div>
      </div>
    </div>
  );
}

interface UclaLibraryPopupProps {
  isOpen: boolean;
  onClose: () => void;
  inline?: boolean;
}

export function UclaLibraryPopup({ isOpen, onClose, inline = false }: UclaLibraryPopupProps) {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (scrollContainer.scrollTop > 20 && !hasScrolled) {
        setHasScrolled(true);
      } else if (scrollContainer.scrollTop <= 20 && hasScrolled) {
        setHasScrolled(false);
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  // Prevent body scroll and hide main app scrollbar when modal is open
  useEffect(() => {
    if (inline) return;
    if (isOpen) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Find and hide scrolling on the main scroll container
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = 'hidden';
      }
      
      // Hide the custom scrollbar component
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = 'none';
      }
      
      // Hide the generate button
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = 'none';
      }
      
      // Hide the scroll indicator
      const scrollIndicator = document.querySelector('[data-scroll-indicator]') as HTMLElement;
      if (scrollIndicator) {
        scrollIndicator.style.display = 'none';
      }
    } else {
      document.body.style.overflow = '';
      
      // Restore the main scroll container
      const mainScrollContainer = document.querySelector('.hide-scrollbar') as HTMLElement;
      if (mainScrollContainer) {
        mainScrollContainer.style.overflow = '';
      }
      
      // Restore the custom scrollbar component
      const customScrollbar = document.querySelector('[data-custom-scrollbar]') as HTMLElement;
      if (customScrollbar) {
        customScrollbar.style.display = '';
      }
      
      // Restore the generate button
      const generateButton = document.querySelector('[data-generate-button]') as HTMLElement;
      if (generateButton) {
        generateButton.style.display = '';
      }
      
      // Restore the scroll indicator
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

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  // Page mode: render the case study directly inside the page (no modal)
  if (inline) {
    if (!isOpen) return null;
    return (
      <motion.div
        className="content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end w-full max-w-[900px] mx-auto pb-space-6 md:pb-space-7"
      >
<Reveal><Frame5 /></Reveal>
                
                <p className="font-['Work_Sans'] leading-heading min-w-full not-italic relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Encouraging students to refine their search when results fall short.</p>
                
                <Reveal><Frame2 /></Reveal>
                
                {/* All content sections */}
                <div className="content-stretch flex flex-col tracking-[0.42px] gap-space-section items-start relative shrink-0 w-full">
                  <Reveal><Frame6 /></Reveal>
                  <Reveal><Frame25 /></Reveal>
                  <Reveal><Frame44 /></Reveal>
                  <Reveal><Frame18 /></Reveal>
                  <Reveal><Frame19 /></Reveal>
                  <Reveal><Frame27 /></Reveal>
                  <Reveal><Frame28 /></Reveal>
                  <Reveal><FrameDesignSystem /></Reveal>
                  <Reveal><Frame39 /></Reveal>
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
            onClick={handleBackdropClick}
            className="fixed inset-0 bg-black/50 z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`fixed z-[100] bg-bg shadow-[0px_4px_27.1px_0px_rgba(200,200,200,0.08)] overflow-hidden
              ${isExpanded 
                ? 'inset-0 m-0' 
                : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88vw] sm:w-[88vw] md:w-[85vw] max-w-[900px] h-[75vh] sm:h-[92vh] md:h-[85vh] rounded-sm sm:rounded-md md:rounded-md lg:rounded-md'
              }`}
          >
            {/* Scrollable container inside */}
            <div 
              ref={scrollContainerRef}
              className={isExpanded ? 'h-full overflow-auto scrollbar-thin' : 'h-full overflow-auto scrollbar-thin'}
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(0,0,0,0.22) transparent',
              }}
            >
              <style>{`
                .scrollbar-thin::-webkit-scrollbar {
                  width: 8px;
                }
                .scrollbar-thin::-webkit-scrollbar-track {
                  background: transparent;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb {
                  background: rgba(0,0,0,0.22);
                  border-radius: 10px;
                  opacity: ${hasScrolled ? 1 : 0};
                  transition: opacity 0.3s ease;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb:hover {
                  background: rgba(0,0,0,0.3);
                }
              `}</style>
              
              {/* Content */}
              <div className={`content-stretch flex flex-col gap-space-4 md:gap-space-5 items-end pb-space-6 md:pb-space-7 pt-space-8 relative ${
                isExpanded ? 'px-space-5 sm:px-space-8 lg:px-space-section' : 'px-space-4 sm:px-space-7 md:px-space-8'
              }`}>
                
                <Frame5 />
                
                <p className="font-['Work_Sans'] leading-heading min-w-full not-italic relative shrink-0 text-text-muted text-small md:text-body w-[min-content] whitespace-pre-wrap">Encouraging students to refine their search when results fall short.</p>
                
                <Frame2 />
                
                {/* All content sections */}
                <div className="content-stretch flex flex-col tracking-[0.42px] gap-space-section items-start relative shrink-0 w-full">
                  <Frame6 />
                  <Frame25 />
                  <Frame44 />
                  <Frame18 />
                  <Frame19 />
                  <Frame27 />
                  <Frame28 />
                  <FrameDesignSystem />
                  <Frame39 />
                </div>
                
                {/* Expand/Minimize button */}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="absolute left-[24px] sm:left-[40px] md:left-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity"
                  aria-label={isExpanded ? "Minimize" : "Expand fullscreen"}
                >
                  {isExpanded ? <Minimize /> : <Maximize />}
                </button>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute right-[24px] sm:right-[40px] md:right-[60px] size-[24px] sm:size-[26px] md:size-[28px] top-[12px] sm:top-[14px] md:top-[16px] hover:opacity-70 transition-opacity"
                  aria-label="Close popup"
                >
                  <div className="relative size-full">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <g>
                        <rect fill="var(--color-surface-strong)" height="24" rx="12" width="24" />
                        <path d="M17 7L7 17" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        <path d="M7 7L17 17" stroke="var(--color-icon)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </g>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}