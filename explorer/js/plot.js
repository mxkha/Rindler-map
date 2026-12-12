// Canvas helpers shared by the panels.

const redrawers = new Set();

/** Keep a canvas sized to its CSS box at device resolution; call draw(ctx, w, h) on resize and on redraw(). */
export function makeCanvas(canvas, draw) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  const render = () => {
    if (!w || !h) return;
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    draw(ctx, w, h);
    ctx.restore();
  };
  new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }).observe(canvas);
  redrawers.add(render);
  return { redraw: render, size: () => [w, h] };
}

export const redrawAll = () => redrawers.forEach((f) => f());

/** Current colour tokens from CSS custom properties. */
export function palette() {
  const s = getComputedStyle(document.documentElement);
  const v = (n) => s.getPropertyValue(n).trim();
  return {
    fg: v('--fg'),
    muted: v('--muted'),
    faint: v('--faint'),
    grid: v('--grid'),
    accent: v('--accent'),
    second: v('--second'),
    mass: v('--mass'),
    light: v('--light'),
    horizon: v('--horizon'),
    warn: v('--warn'),
    panel: v('--panel'),
    font: v('--font-mono') || 'monospace',
  };
}

/** Linear map from data box to pixel box (y up). */
export function frame(x0, x1, y0, y1, px0, px1, py0, py1) {
  const sx = (px1 - px0) / (x1 - x0);
  const sy = (py1 - py0) / (y1 - y0);
  return {
    X: (x) => px0 + (x - x0) * sx,
    Y: (y) => py1 - (y - y0) * sy,
    invX: (px) => x0 + (px - px0) / sx,
    invY: (py) => y0 + (py1 - py) / sy,
    px0, px1, py0, py1, x0, x1, y0, y1,
  };
}

/** Polyline through f over [a, b]; breaks where f is not finite or leaves [lo, hi]. */
export function plotFn(ctx, F, f, a, b, lo, hi, n = 400) {
  ctx.beginPath();
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y) || y < lo || y > hi) {
      pen = false;
      continue;
    }
    if (pen) ctx.lineTo(F.X(x), F.Y(y));
    else ctx.moveTo(F.X(x), F.Y(y));
    pen = true;
  }
  ctx.stroke();
}

export function text(ctx, s, x, y, { color, align = 'left', base = 'alphabetic', size = 11, font } = {}) {
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = base;
  ctx.font = `${size}px ${font || 'system-ui, sans-serif'}`;
  ctx.fillText(s, x, y);
}

export function line(ctx, x0, y0, x1, y1) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

export function dot(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fill();
}

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

/** 6.55 × 10⁻¹⁰ */
export function sci(x, digits = 3) {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -2 && e <= 3) return fix(x, digits);
  const m = x / 10 ** e;
  return `${m.toFixed(digits - 1)} × 10${String(e).replace(/./g, (c) => SUP[c])}`;
}

/** Fixed number with about `sig` significant figures, true minus sign. */
export function fix(x, sig = 3) {
  if (!Number.isFinite(x)) return x > 0 ? '∞' : '−∞';
  const a = Math.abs(x);
  const d = a === 0 ? 0 : Math.max(0, Math.min(6, sig - 1 - Math.floor(Math.log10(a))));
  return x.toFixed(d).replace('-', '−');
}
