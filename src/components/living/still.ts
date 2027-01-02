// The "Pause motion" switch: one setting for the whole site, kept in this browser.
const KEY = 'frvrc-still';
let still: boolean | undefined;

export function isStill(): boolean {
  if (still === undefined) {
    try {
      still = localStorage.getItem(KEY) === '1';
    } catch {
      still = false; // Private windows can refuse storage. The switch still works on this page.
    }
  }
  return still;
}
export function setStill(on: boolean) {
  still = on;
  try {
    localStorage.setItem(KEY, on ? '1' : '0');
  } catch {
    // As above.
  }
  window.dispatchEvent(new Event(KEY));
}
export function onStill(fn: () => void) {
  window.addEventListener(KEY, fn);
  return () => window.removeEventListener(KEY, fn);
}
