// Moves the keyboard's and a screen reader's place on the page without scrolling to it, and without an outline for people using a mouse.
let keys = false;
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', () => { keys = true; }, true);
  window.addEventListener('pointerdown', () => { keys = false; }, true);
}
export function quietFocus(el: Element | null) {
  (el as HTMLElement | null)?.focus({ preventScroll: true, focusVisible: keys } as FocusOptions);
}
