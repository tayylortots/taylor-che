# Front-end rules

Follow these on every UI task. I'm a product designer who builds with AI agents, so explain tradeoffs in plain language and flag anything you couldn't follow.

## 1. Design tokens (CSS custom properties)
- Define all tokens as CSS variables in one file (`src/styles/tokens.css`) on `:root`. Keep the set small:
  - Color: `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-border`, `--color-success`, `--color-warning`, `--color-error`
  - Spacing: `--space-1` to `--space-8` = 4, 8, 12, 16, 24, 32, 48, 64px (in rem)
  - Type: a fixed scale of 5–7 sizes, 2–3 weights, and set line-heights
  - Radius: `--radius-sm`, `--radius-md`, `--radius-full`. Shadows: at most 2
- Components use only `var(--token)`. No raw hex, rgb or pixel values in component styles.
- If a design needs a value that doesn't exist, don't invent a one-off. Ask me, or propose adding a token and explain why.
- If using Tailwind, map the theme to these CSS variables and avoid arbitrary values like `bg-[#...]` or `p-[13px]`.
- Keep token names in the shipped CSS (no compiling them away) so they're visible in DevTools.

## 2. Accessibility (WCAG 2.2 AA)
- Use semantic HTML: `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>`, `<label>` for every input. Never make a clickable `<div>` or `<span>`.
- Headings go in order, with one `<h1>` per page.
- Contrast: 4.5:1 for normal text, 3:1 for large text and UI elements. Check every token pairing you use.
- Keyboard: everything interactive is reachable with Tab in a logical order, has a clearly visible `:focus-visible` style (never `outline: none` without a replacement), and works with Enter or Space. Modals trap focus, close with Esc, and return focus when closed.
- Screen readers: meaningful `alt` text (or `alt=""` for decorative images), `aria-label` on icon-only buttons, errors connected to fields and announced. Use ARIA only when no native element works.
- Never rely on color alone for meaning. Pair it with text or an icon.
- Wrap animations in `@media (prefers-reduced-motion: reduce)` with a calm fallback.
- Layout must still work at 200% zoom.

## 3. Responsive
- Mobile-first. Check at 375px, 768px and 1280px, and at widths in between.
- Use rem, %, flexbox and grid, not fixed pixel widths.
- Touch targets are at least 44×44px.
- No accidental horizontal scrolling. Long text wraps or truncates cleanly.

## 4. States
Every interactive element needs hover, focus-visible, active and disabled styles (and selected where relevant). Every data view needs empty, loading, error and success states. Test with very long text, missing images, zero items and many items.

## 5. Performance
- Images: compressed, correctly sized, `loading="lazy"` below the fold, WebP or AVIF where possible, with width and height set to avoid layout shift.
- Load only the font weights actually used, with `font-display: swap`.

## 6. Code quality
- Repeated UI becomes a reusable component. Don't copy and paste markup.
- Remove unused code, console logs and placeholder text before finishing.
- Use clear names for files, components and classes.

## Before you say a task is done
Check your work and report back briefly:
- [ ] No hard-coded colors or spacing in components (search for `#`, `rgb(` and raw `px` values)
- [ ] Keyboard-only walkthrough works, with focus visible throughout
- [ ] Contrast passes for the color pairs used
- [ ] Layout checked at 375, 768 and 1280px
- [ ] All states are covered
- [ ] Anything you couldn't follow, and why

If a rule conflicts with something I asked for, point out the conflict and ask. Don't silently pick one.

---

# Notes for this project

## Agreed exceptions
- **Clickable words in the hero** (`BubbleHero.tsx`) stay `<span>`s with a role, so the gray gradient runs through them. Never position them or give them opacity or a transform: Safari then drops them from the gradient and they vanish.
- **One-off picture sizes** can stay as plain values: a token only helps when a value is shared.
- **Bubble motion and drawing** (`PuddingCursor.tsx`, `BubbleCursor.tsx`, `FooterLinks.tsx`, `GlassEdge.tsx`, `headline.ts`, `sheen.ts`, `intro.ts`): sizes, springs and the colors drawn on canvas stay as named numbers in the code.

## Agreed tokens
- Added to the list above: `--color-surface-subtle`, `--color-surface-strong`, `--color-text-strong`, `--color-text-soft`, `--color-icon`, `--color-border-strong`.
- Status colors: `--color-success` #2e7d4f, `--color-warning` #8a5a00, `--color-error` #c62a2f. Always with words or an icon.
- `--color-text-soft` is for text of 24px and up, and for icons. Smaller text uses `--color-text-muted`, or `--color-text` on `--color-surface-strong`.
- `--color-text-faint` #767676 is for the small labels above section titles (eyebrows), which are 14px on every screen. It's the lightest gray that passes, and only on white. On gray panels use `--color-text-muted`.
- **Section headers** use `SectionHead` (label, title, and the paragraph as its children), so the paragraph sits close to its title. Use `Eyebrow` alone when the layout is different.
- **One style per role** lives in `CaseParts.tsx`. Use these in case studies instead of picking sizes and gaps again:
  - Gray card: `CARD`, with `<Item title="…">` inside (title 18, text 14, 8px apart). Statements and quotes use `CARD_TITLE`.
  - Items on the white page, under a line: `PLAIN_LIST` with the same `<Item title="…">`.
  - Grids of cards: `CARD_GRID`. Panels with several blocks: `BIG_PANEL`. Question pills: `CHIP`.
  - Paragraphs `BODY`, small headings `LABEL` (14px like the eyebrows, but darker: Overview, What I did, Role), picture captions and quote sources `CAPTION`.
  - Turning point on a gray panel: `Callout` (label, short title, details). Titles wrap with `text-balance` so no word sits alone. Title sizes are for one short sentence, never a paragraph. If a sentence lists things, make them cards. Press links: `Coverage`. Icon tiles: `Icon`, with `onPanel` on gray.
  - **Title or label?** Words that say something ("Consistency doesn't mean identical") are titles. Words that only name what follows (Overview, Role, The problem) are labels: `LABEL`, or `<Item label>` in the top summary.
  - Sentences that describe a picture in a card are captions, not titles: `LABEL` for its name (Handheld, Mobile), `CARD_TEXT` for the sentence. `CARD_TITLE` is for statements that stand on their own.
  - Title and paragraph side by side: `<SectionHead split>`.
  - Things that belong together (a line and the pills it introduces, a small heading and its cards, buttons and their picture): wrap them in `Group` (16px). Otherwise `Section` spaces them 48px apart.
  - Overview at the top: `<Intro overview facts>`. The text runs the full width, with the facts (Role, Team, Year) in a row under it, never beside it.
  - The short version at the top of a page: `<Summary items>` in `ResultPanel.tsx`. The item with a `lead` becomes the result card.
- **Text steps down by size and color:** title 18 dark, description 14 muted, label 12 muted. A label is never darker or wider-spaced than the text it introduces.
- **One gap, one owner.** Space between blocks comes from the parent's `gap`. Don't add a margin on top of it, or the two add up.

- Type: `--text-caption` 12, `--text-small` 14, `--text-body` 16, `--text-lead` 18, `--text-title` 24, `--text-heading` 32, `--text-display` 60–128. Case study body text is `text-small md:text-body`, so never under 14px on phones. Line heights: `--leading-body` 1.5, `--leading-heading` 1.25.
- Weights: regular and bold only. Medium isn't loaded.
- Spacing: `--space-1` to `--space-8`, plus `--space-section` (64px on phones to 120px on desktop) between big sections.
- Radius: `--radius-sm` 12, `--radius-md` 20, `--radius-full`.
- Classes: `text-body`, `p-space-4`, `gap-space-3`, `mt-space-section`, `rounded-md`, `text-text-muted`, `bg-surface`. Use `space-4`, not Tailwind's plain `4`: they aren't the same size.
- Letter spacing: `--tracking-body` (`tracking-body`) for Work Sans text.
- Control heights: `--control-sm` 32 (inside a bar, like the menu), `--control-md` 40 (buttons, pills, arrows, icon tiles), `--control-touch` 44. Any control under 44px gets the `touch` class, which adds an invisible 44px tap area.
- Icons: `--icon-sm` 16, `--icon-md` 20, `--icon-lg` 24, `--icon-xl` 32. Classes: `size-icon-sm`, `size-control-md`.
- Container widths: `--container-page` 1829, `content` 768 (case studies: 12 columns with 24px gaps. Text, cards and pictures all fill it, so don't cap text on its own), `media` 760, `text` 640, `narrow` 450. Classes: `max-w-content`. The card's tallest height is `--page-height`.
- Layers: `z-content`, `z-raised`, `z-edge`, `z-nav`, `z-skip`, `z-dialog`, and `--layer-cursor` on top. Never type a z-index number.
- **Positions don't get their own tokens.** Build them from layout (flex, grid, centering) and spacing tokens: `top-space-6`, or `calc(var(--space-6) + var(--control-md))` when something has to clear a control.

## States
- **Hover** darkens text (`hover:text-text-strong`) or fills the background. Never fade text with opacity: it drops below 4.5:1.
- **Pressed and disabled:** add `pressable` to buttons and links, `pressable-lg` to cards and big pictures. Both have a reduced-motion version.
- **Focus** comes from the base style. On dark backgrounds add `focus-visible:outline-white`. If the focused element is invisible (the before/after slider), put the ring on its frame with `has-[:focus-visible]`.
- **The bubble only wraps what's in `CLICKABLE`** (`PuddingCursor.tsx`). When something clickable gets a new role or element, check it's on that list, and hover all four hero words after touching them. It pops the moment its outline touches the edge of the card, with no allowance.
- **Selected** uses `aria-pressed` or `aria-current` plus a shape or fill, never color alone.
- **Floating over pictures:** the menu sits on `bg-bg/97` with `text-text`, so the text passes 4.5:1 and the selected pill still shows, even over black. Don't make it more see-through or lighten its text.
- **Overlays** (`BeforeGallery.tsx`) move focus in, keep it in, close with Esc and give it back.
- **Broken pictures** show their alt text on a quiet panel, so always write one. Unknown `/work/` links show "This page isn't here."

## Proposed, not decided yet
- Colors inside artwork and product demos (the mahjong palette, project card gradients, app screens) are still hard-coded, because they belong to the work being shown.

## Where the move to tokens stands
- Done: the site's grays, type, spacing, corners, controls, icons, container widths and layers. Unused code is removed.
- Still in pixels on purpose: the sizes of specific pictures and mockups (they follow the image), panel minimum heights, 1px overlaps that hide seams, and the mahjong artwork.
- `src/assets` holds only files the site uses. Images imported as `figma:asset/name.png` load the `.webp` with the same name, so the `.png` itself may not exist.

## Good to know
- Headings in case studies are `<p role="heading" aria-level>` so the theme's default heading styles don't change how they look.
- `main` goes live through Vercel. Work on a branch and let me merge.
- Scrolling by hand is the browser's own, at normal speed, on every page. Don't slow it down or smooth it. Only the menu and "Back to top" glide, through `goTo` in `App.tsx`. Don't add CSS smooth scrolling to the scroller: it fights `goTo`.
- Anything that floats over the page must let scrolling through. `passScroll` in `App.tsx` handles whatever sits outside the scroller.
- `react` and `react-dom` must stay under `dependencies`. As optional peers, newer npm skips them and the Vercel deployment fails.
