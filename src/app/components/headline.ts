// The headline type, shared by the hero sentence and the footer links so they always match: font, size, spacing and grays.
// Sizes follow the width of the card (its container) and the height of the window.
export const INK: [number, string][] = [[0, '#5a5a5a'], [0.5, '#6f6f6f'], [1, '#8c8c8c']]; // left to right

export const HEADLINE = `
.headline{font-family:'Instrument Sans','Work Sans',sans-serif;font-weight:400;font-size:clamp(24px,7cqw,38px);line-height:1.26;letter-spacing:-.022em;font-kerning:normal;font-feature-settings:'liga','kern'}
@media(min-width:640px){.headline{font-size:clamp(24px,min(max(3.6cqw,min(4.4cqw,32px)),7.4vh),66px);line-height:1.3;letter-spacing:-.028em}}
`;
