// A link to an article or video about the work
export function PressLink({ outlet, title, snippet, url }: { outlet: string; title: string; snippet: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="group pressable-lg block w-full">
      <div className="flex flex-col gap-space-2 w-full py-space-4 border-b border-border group-hover:border-icon transition-colors">
        <div className="flex items-center justify-between w-full">
          <p className="font-['Work_Sans'] text-text text-caption md:text-small not-italic tracking-body">{outlet}</p>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-text-muted group-hover:text-text-strong transition-colors shrink-0">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="font-['Work_Sans'] text-text-muted group-hover:text-text-strong transition-colors text-small md:text-lead not-italic leading-body">{title}<span className="sr-only"> (opens in a new tab)</span></p>
        <p className="font-['Work_Sans'] text-text-muted text-caption md:text-small not-italic leading-body ">{snippet}</p>
      </div>
    </a>
  );
}
