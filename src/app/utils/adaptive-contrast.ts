export type ContrastTone = 'light' | 'dark' | 'complex';

const imageCanvasCache = new WeakMap<HTMLImageElement, CanvasRenderingContext2D | null>();

function srgbToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(r: number, g: number, b: number): number {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function parseRgba(color: string): [number, number, number, number] | null {
  const match = color.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
  if (!match) return null;
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    match[4] !== undefined ? Number(match[4]) : 1,
  ];
}

function sampleImageLuminance(img: HTMLImageElement, clientX: number, clientY: number): number | null {
  if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return null;

  let ctx = imageCanvasCache.get(img);
  if (ctx === undefined) {
    try {
      const canvas = document.createElement('canvas');
      const w = Math.min(img.naturalWidth, 64);
      const h = Math.min(img.naturalHeight, 64);
      canvas.width = w;
      canvas.height = h;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (context) {
        context.drawImage(img, 0, 0, w, h);
      }
      ctx = context;
    } catch {
      ctx = null;
    }
    imageCanvasCache.set(img, ctx);
  }

  if (!ctx) return null;

  const rect = img.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;

  const u = Math.min(0.99, Math.max(0, (clientX - rect.left) / rect.width));
  const v = Math.min(0.99, Math.max(0, (clientY - rect.top) / rect.height));
  const px = Math.floor(u * ctx.canvas.width);
  const py = Math.floor(v * ctx.canvas.height);

  try {
    const data = ctx.getImageData(px, py, 1, 1).data;
    return relativeLuminance(data[0], data[1], data[2]);
  } catch {
    return null;
  }
}

function sampleElementLuminance(el: Element, clientX: number, clientY: number): number {
  if (el instanceof HTMLImageElement) {
    const imgLum = sampleImageLuminance(el, clientX, clientY);
    if (imgLum !== null) return imgLum;
  }

  let current: Element | null = el;
  const layers: [number, number, number, number][] = [];

  while (current) {
    const style = getComputedStyle(current);
    const rgba = parseRgba(style.backgroundColor);
    if (rgba && rgba[3] > 0.01) {
      layers.push(rgba);
      if (rgba[3] >= 0.99) break;
    }
    current = current.parentElement;
  }

  // Composite from bottom (page default) up to top
  const pageColor = document.documentElement.classList.contains('dark')
    ? ([14, 34, 48] as const)
    : ([236, 234, 228] as const);
  let [r, g, b] = pageColor;

  for (let i = layers.length - 1; i >= 0; i--) {
    const [lr, lg, lb, a] = layers[i];
    r = lr * a + r * (1 - a);
    g = lg * a + g * (1 - a);
    b = lb * a + b * (1 - a);
  }

  return relativeLuminance(r, g, b);
}

/**
 * Samples background brightness behind `overlayEl` at 3 horizontal points
 * and returns `'light'`, `'dark'`, or `'complex'` for adaptive text contrast.
 */
export function detectBackgroundContrast(overlayEl: HTMLElement): ContrastTone {
  const rect = overlayEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height / 2));
  const xs = [rect.left + rect.width * 0.2, rect.left + rect.width * 0.5, rect.left + rect.width * 0.8];
  const samples: number[] = [];

  for (const x of xs) {
    const stack = document.elementsFromPoint(x, y);
    const underlying = stack.find((node) => !overlayEl.contains(node) && node !== overlayEl);
    if (underlying) {
      samples.push(sampleElementLuminance(underlying, x, y));
    }
  }

  if (samples.length === 0) {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  const minL = Math.min(...samples);
  const maxL = Math.max(...samples);
  const avgL = samples.reduce((sum, l) => sum + l, 0) / samples.length;

  // High variance across the pill or mid-tone background -> complex
  if (maxL - minL > 0.25 || (avgL >= 0.2 && avgL <= 0.55)) {
    return 'complex';
  }

  return avgL < 0.2 ? 'dark' : 'light';
}
