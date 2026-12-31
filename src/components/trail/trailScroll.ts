import { asset } from '@/lib/asset';

/*
 * Swaps the pinned picture as the steps scroll past it. Ten frames to a step,
 * every second one rendered, and the two nearest are blended. The section only
 * gets its pinned layout (data-live) once the first frame is on the canvas, so
 * a slow connection keeps the plain stack of stills.
 */
const STEP = 10;
const GAP = 2;

export function startTrail(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>('[data-trail-stage]');
  const canvas = stage?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  if (!stage || !canvas || !ctx) return () => {};
  const stops = Array.from(root.querySelectorAll<HTMLElement>('[data-trail-stop]'));
  const last = STEP * (stops.length - 1);
  const frames = new Map<number, HTMLImageElement>();
  let marks: number[] = [];
  let at = -1;
  let shown = -1;
  let raf = 0;
  let live = true;

  const wake = () => {
    if (!raf && live) raf = requestAnimationFrame(draw);
  };

  async function load(n: number) {
    const im = new Image();
    im.src = asset(`/images/trail/${String(n).padStart(3, '0')}.avif`);
    try {
      await im.decode();
    } catch {
      return; // The nearest frame that did load is shown instead.
    }
    if (!live) return;
    frames.set(n, im);
    shown = -1;
    wake();
  }

  async function loadAll() {
    const list: number[] = [];
    for (let n = 0; n <= last; n += STEP) list.push(n);
    await Promise.all(list.map(load));
    if (!live || frames.size === 0) return;
    // Turning on the pinned layout changes the height, so keep the reader's place.
    const before = root.getBoundingClientRect();
    root.dataset.live = 'true';
    if (before.bottom < 0) window.scrollBy({ top: root.getBoundingClientRect().height - before.height, behavior: 'instant' });
    measure();
    const rest: number[] = [];
    for (let n = 0; n <= last; n += GAP) if (n % STEP) rest.push(n);
    while (rest.length && live) await Promise.all(rest.splice(0, 4).map(load));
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
    // It always comes to rest on a rendered frame, never on a blend of two.
    return Math.round(((i + Math.max(0, Math.min(1, (t - 0.18) / 0.64))) * STEP) / GAP) * GAP;
  }

  function near(n: number, dir: 1 | -1) {
    for (let k = n; k >= 0 && k <= last; k += dir) if (frames.has(k)) return k;
    return -1;
  }

  function paint(im: HTMLImageElement, alpha: number) {
    const k = Math.max(canvas!.width / im.naturalWidth, canvas!.height / im.naturalHeight);
    const w = im.naturalWidth * k;
    const h = im.naturalHeight * k;
    ctx!.globalAlpha = alpha;
    // Right-aligned: the stop is on the right of every frame, the words on the left.
    ctx!.drawImage(im, canvas!.width - w, (canvas!.height - h) / 2, w, h);
  }

  function draw() {
    raf = 0;
    if (marks.length < 2) return;
    const g = goal();
    const d = g - at;
    at = at < 0 || Math.abs(d) < 0.02 ? g : at + d * 0.2;
    if (Math.abs(at - shown) > 0.01) {
      let a = near(Math.floor(at), -1);
      let b = near(Math.ceil(at), 1);
      if (a < 0) a = b;
      if (b < 0) b = a;
      if (a >= 0) {
        paint(frames.get(a)!, 1);
        if (b > a) paint(frames.get(b)!, Math.max(0, Math.min(1, (at - a) / (b - a))));
        shown = at;
      }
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
    delete root.dataset.live;
    window.removeEventListener('scroll', wake);
    resized.disconnect();
  };
}
