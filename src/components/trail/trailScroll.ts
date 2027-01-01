import { asset } from '@/lib/asset';
import { createLife, type Life } from '@/components/living/living';

/*
 * The walk up the ridge. The picture is one very large image. This moves a
 * window across it, like a camera, and lays a sharp close-up over the window
 * when it comes to rest at a step. The section only gets its pinned layout
 * (data-live) once the whole picture is ready, so a slow connection keeps the
 * plain stack of stills. While the camera rests, living.ts takes over the same
 * view, so the lanterns flicker and the cloud drifts.
 */

/** One row for each step: left, top, width and height, as fractions of the picture's width. */
type View = readonly [number, number, number, number];
const VIEWS: readonly View[] = [
  [0, 0.3074, 0.4568, 0.257], // the bench and the first lantern
  [0.4347, 0.2011, 0.2211, 0.1243], // the cabin with its lights on
  [0.5063, 0.1632, 0.3368, 0.1895], // the lit path above it
  [0.4632, 0.0316, 0.4211, 0.2368], // the top
];
const WHOLE: View = [0, 0, 1, 0.5642];

export function startTrail(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>('[data-trail-stage]');
  const canvas = stage?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  const top = stage?.querySelector<HTMLCanvasElement>('canvas[data-living]');
  if (!stage || !canvas || !ctx) return () => {};
  const stops = Array.from(root.querySelectorAll<HTMLElement>('[data-trail-stop]'));
  const close: (HTMLImageElement | undefined)[] = [];
  let whole: HTMLImageElement | undefined;
  let marks: number[] = [];
  let at = -1;
  let shown = -1;
  let raf = 0;
  let live = true;
  let life: Life | undefined;
  let rest = 0;

  const wake = () => {
    if (!raf && live) raf = requestAnimationFrame(draw);
  };

  async function load(name: string) {
    const im = new Image();
    im.src = asset(`/images/trail/${name}.avif`);
    try {
      await im.decode();
      return im;
    } catch {
      return undefined; // Without a close-up, the whole picture is shown, a little softer.
    }
  }

  async function loadAll() {
    whole = await load('whole');
    if (!live || !whole) return;
    // Turning on the pinned layout changes the height, so keep the reader's place.
    const before = root.getBoundingClientRect();
    root.dataset.live = 'true';
    if (before.bottom < 0) window.scrollBy({ top: root.getBoundingClientRect().height - before.height, behavior: 'instant' });
    measure();
    if (top) life = createLife(top, 'ridge');
    for (let i = 0; i < VIEWS.length && live; i += 1) {
      close[i] = await load(`stop-${i + 1}`);
      shown = -1;
      wake();
    }
  }

  function measure() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const h = stage!.clientHeight;
    canvas!.width = Math.round(stage!.clientWidth * dpr);
    canvas!.height = Math.round(h * dpr);
    const head = parseFloat(getComputedStyle(stage!).top) || 0;
    marks = stops.map((s) => {
      const r = s.getBoundingClientRect();
      return r.top + window.scrollY - head + (r.height - h) / 2;
    });
    shown = -1;
    wake();
  }

  function goal() {
    let i = 0;
    while (i < marks.length - 2 && window.scrollY > marks[i + 1]) i += 1;
    const t = Math.max(0, Math.min(1, (window.scrollY - marks[i]) / (marks[i + 1] - marks[i])));
    // The picture holds still while a step is being read, and moves between steps.
    const u = Math.max(0, Math.min(1, (t - 0.18) / 0.64));
    return i + u * u * (3 - 2 * u);
  }

  /** The part of a view that fits this screen's shape. The step is on the right of every view. */
  function fit([x, y, w, h]: View): View {
    const shape = canvas!.width / canvas!.height;
    const fw = shape > w / h ? w : h * shape;
    const fh = shape > w / h ? w / shape : h;
    return [x + (w - fw) * 0.85, y + (h - fh) / 2, fw, fh];
  }

  function put(im: HTMLImageElement, view: View, win: View, alpha: number) {
    const k = canvas!.width / win[2];
    ctx!.globalAlpha = alpha;
    ctx!.drawImage(im, (view[0] - win[0]) * k, (view[1] - win[1]) * k, view[2] * k, view[3] * k);
  }

  function paint() {
    const i = Math.min(Math.floor(at), VIEWS.length - 2);
    const t = at - i;
    const a = fit(VIEWS[i]);
    const b = fit(VIEWS[i + 1]);
    const win: View = [0, 1, 2, 3].map((n) => a[n] + (b[n] - a[n]) * t) as unknown as View;
    put(whole!, WHOLE, win, 1);
    for (const n of [i, i + 1]) {
      const im = close[n];
      const alpha = Math.max(0, Math.min(1, 1.5 - 3 * Math.abs(at - n)));
      if (im && alpha) put(im, VIEWS[n], win, alpha);
    }
  }

  function draw() {
    raf = 0;
    if (marks.length < 2 || !whole) return;
    const g = goal();
    const d = g - at;
    at = at < 0 || Math.abs(d) < 0.0015 ? g : at + d * 0.18;
    if (Math.abs(at - shown) > 0.0005) {
      life?.hide();
      paint();
      shown = at;
      clearTimeout(rest);
      rest = window.setTimeout(() => life?.show(canvas!), 260);
    }
    if (at !== g) wake();
  }

  window.addEventListener('scroll', wake, { passive: true });
  const resized = new ResizeObserver(measure);
  resized.observe(stage);
  resized.observe(document.body);
  void loadAll();
  return () => {
    live = false;
    cancelAnimationFrame(raf);
    clearTimeout(rest);
    life?.stop();
    delete root.dataset.live;
    window.removeEventListener('scroll', wake);
    resized.disconnect();
  };
}
