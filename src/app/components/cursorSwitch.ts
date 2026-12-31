// Whether the bubble cursor is on, set by the round button next to the menu and remembered on this device.
// Off: the normal pointer, nothing travels along with it. The bubbles that live on the page (hero words, footer links) carry on.
const KEY = 'bubble-cursor';
const saved = () => { try { return window.localStorage.getItem(KEY) !== 'off'; } catch { return true; } };

export const bubbleCursor = {
  on: typeof window === 'undefined' || saved(),
  set(on: boolean) { bubbleCursor.on = on; try { window.localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private browsing: it just isn't remembered */ } },
};
