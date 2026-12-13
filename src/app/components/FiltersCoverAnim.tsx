// Generic row-and-drawer wireframe, dark theme for the Filters index card.
// An original, simplified sketch of the pattern: quick-filter row, drawer, one selected option, a chip, then close.
// Pure SVG + CSS keyframes (8s loop), so it stays sharp at any card size and sits on the card's gradient.
const CSS = `
.fca *{transform-box:fill-box}
@keyframes fca-cursor{0%{transform:translate(720px,470px)}12%{transform:translate(92px,102px)}16%{transform:translate(92px,102px)}30%{transform:translate(200px,391px)}34%{transform:translate(200px,391px)}41%{transform:translate(324px,262px)}46%{transform:translate(324px,262px)}60%{transform:translate(784px,198px)}64%{transform:translate(784px,198px)}80%{transform:translate(720px,470px)}100%{transform:translate(720px,470px)}}
@keyframes fca-btn{0%,14%{opacity:0}16%,66%{opacity:1}69%,100%{opacity:0}}
@keyframes fca-drawer{0%,18%{opacity:0;transform:scale(.96) translateY(-6px)}25%,64%{opacity:1;transform:none}69%,100%{opacity:0;transform:scale(.97) translateY(-6px)}}
@keyframes fca-rows{0%,32%{opacity:1}36%,100%{opacity:0}}
@keyframes fca-pills{0%,33%{opacity:0}37%,64%{opacity:1}69%,100%{opacity:0}}
@keyframes fca-sel{0%,42%{opacity:0}45%,100%{opacity:1}}
@keyframes fca-chip{0%,46%{opacity:0;transform:translateY(8px)}51%,100%{opacity:1;transform:none}}
@keyframes fca-countA{0%,46%{opacity:1}48%,100%{opacity:0}}
@keyframes fca-countB{0%,46%{opacity:0}48%,100%{opacity:1}}
@keyframes fca-ghost{0%,46%{opacity:0}54%,86%{opacity:1}97%,100%{opacity:0}}
@keyframes fca-gbars{0%,46%{opacity:1}54%,86%{opacity:0}97%,100%{opacity:1}}
@keyframes fca-genre{0%,66%{opacity:0}70%,90%{opacity:1}97%,100%{opacity:0}}
@keyframes fca-press{0%,13%{transform:scale(1)}14.5%{transform:scale(.9)}16%,100%{transform:scale(1)}}
.fca .a{animation-duration:8s;animation-iteration-count:infinite;animation-timing-function:cubic-bezier(.4,0,.2,1);animation-fill-mode:both}
@media (prefers-reduced-motion:reduce){.fca .a{animation:none!important}
.fca [style*="fca-rows"],.fca [style*="fca-countA"],.fca [style*="fca-gbars"],.fca [style*="fca-genre"]{opacity:0!important}
.fca [style*="fca-cursor"]{transform:translate(324px,262px)!important}}
`;

const INK = '#e9edea';
const LINE = 'rgba(255,255,255,.1)';
const BAR = 'rgba(255,255,255,.2)';
const WHITE = '#1b1e1c';

function Bar({ x, y, w, h = 12, o = 1 }: { x: number; y: number; w: number; h?: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={BAR} opacity={o} />;
}
function Chevron({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 7}l7 7-7 7`} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;
}

export function FiltersCoverAnim({ className = '' }: { className?: string }) {
  const cols = [60, 424, 788];
  const rowsY = [170, 414];
  return (
    <svg className={`fca ${className}`} viewBox="0 0 1166 720" role="img" aria-label="Animated sketch: a filter button opens a drawer, one option is selected, a chip appears and the drawer closes" xmlns="http://www.w3.org/2000/svg">
      <style>{CSS}</style>
      <defs>
        <filter id="fca-sh" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#1e2a24" floodOpacity=".35" />
        </filter>
      </defs>

      {/* results grid */}
      {rowsY.map((y, r) =>
        cols.map((x, c) => {
          const dim = r === 1 || c === 2;
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width="318" height="190" rx="16" fill={WHITE} />
              {dim && <rect className="a" x={x} y={y} width="318" height="190" rx="16" fill="#2d312e" style={{ animationName: 'fca-ghost' }} />}
              <g className={dim ? 'a' : ''} style={dim ? { animationName: 'fca-gbars' } : undefined}>
                <Bar x={x} y={y + 206} w={210} />
                <Bar x={x} y={y + 228} w={130} h={10} o={0.6} />
              </g>
            </g>
          );
        })
      )}

      {/* quick-filter row */}
      <rect x="60" y="70" width="64" height="64" rx="18" fill={WHITE} stroke={LINE} />
      <g stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinecap="round"><path d="M80 94h24M86 102h12M91 110h2" /></g>
      <rect className="a" x="60" y="70" width="64" height="64" rx="18" fill={INK} style={{ animationName: 'fca-btn' }} />
      <g className="a" stroke="#1b1e1c" strokeWidth="3" strokeLinecap="round" style={{ animationName: 'fca-btn' }}><path d="M80 94h24M86 102h12M91 110h2" /></g>

      <rect x="136" y="70" width="150" height="64" rx="32" fill={WHITE} stroke={LINE} />
      <Bar x="162" y="96" w="64" />
      <Chevron x="262" y="104" />
      <g className="a" style={{ animationName: 'fca-genre' }}>
        <rect x="136" y="70" width="150" height="64" rx="32" fill={INK} />
        <rect x="162" y="96" width="64" height="12" rx="6" fill="rgba(20,24,22,.55)" />
        <circle cx="244" cy="102" r="11" fill="#1b1e1c" />
      </g>
      <rect x="298" y="70" width="200" height="64" rx="32" fill={WHITE} stroke={LINE} />
      <Bar x="324" y="96" w="100" />
      <Chevron x="474" y="104" />
      <rect x="510" y="70" width="190" height="64" rx="32" fill={WHITE} stroke={LINE} />
      <Bar x="536" y="96" w="90" />
      <Chevron x="676" y="104" />

      {/* drawer */}
      <g className="a" style={{ animationName: 'fca-drawer', transformOrigin: '60px 146px' }}>
        <rect x="60" y="146" width="760" height="480" rx="26" fill="#252927" filter="url(#fca-sh)" />
        <rect x="60" y="146" width="760" height="480" rx="26" fill="none" stroke={LINE} />
        <Bar x="92" y="184" w="86" h="14" />
        <rect x="460" y="184" width="1.5" height="420" fill={LINE} />

        {/* category list */}
        <g className="a" style={{ animationName: 'fca-rows' }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              {i === 2 && <rect x="84" y={236 + i * 62} width="360" height="54" rx="12" fill="rgba(255,255,255,.07)" />}
              <Bar x="108" y={256 + i * 62} w={[150, 190, 110, 170, 130][i]} h="13" />
              <Chevron x="414" y={263 + i * 62} />
            </g>
          ))}
        </g>

        {/* options for one category */}
        <g className="a" style={{ animationName: 'fca-pills' }}>
          <path d="M104 198l-7 7 7 7" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [92, 236, 150], [254, 236, 140],
            [92, 300, 110], [214, 300, 116], [342, 300, 100],
            [92, 364, 130], [234, 364, 90], [336, 364, 106],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height="48" rx="24" fill="rgba(255,255,255,.06)" stroke={LINE} />
              <Bar x={x + 20} y={y + 18} w={w - 40} h="12" />
            </g>
          ))}
          <g className="a" style={{ animationName: 'fca-sel' }}>
            <rect x="254" y="236" width="140" height="48" rx="24" fill={INK} />
            <rect x="274" y="254" width="100" height="12" rx="6" fill="rgba(20,24,22,.55)" />
          </g>
        </g>

        {/* results pane */}
        <g className="a" style={{ animationName: 'fca-countA' }}><Bar x="500" y="184" w="120" h="16" /></g>
        <g className="a" style={{ animationName: 'fca-countB' }}><Bar x="500" y="184" w="76" h="16" /></g>
        <Bar x="500" y="222" w="110" h="10" o={0.6} />
        <g className="a" style={{ animationName: 'fca-chip' }}>
          <rect x="500" y="258" width="150" height="44" rx="22" fill="rgba(255,255,255,.07)" stroke={LINE} />
          <Bar x="518" y="274" w="64" h="12" />
          <path d="M620 274l12 12m0-12l-12 12" stroke="rgba(255,255,255,.5)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <path d="M772 190l24 24m0-24l-24 24" stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinecap="round" />
        <rect x="500" y="548" width="290" height="44" rx="12" fill="rgba(255,255,255,.1)" />
        <Bar x="596" y="564" w="98" h="12" o={0.9} />
      </g>

      {/* cursor */}
      <g className="a" style={{ animationName: 'fca-cursor' }}>
        <path d="M0 0l0 30 8-7 6 13 6-3-6-13 11-1z" fill="#fff" stroke="#1b1e1c" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
