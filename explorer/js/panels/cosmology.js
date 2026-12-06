// Panel 3: the Friedmann content of b(tau) = L cosh(alpha tau / c) for k = +1, 0, -1. Eqs. (12)-(42).
import * as M from '../model.js';
import { fix, frame, line, makeCanvas, palette, plotFn, sci, text } from '../plot.js';

const U0 = -4.5;
const U1 = 4.5;

function chart(canvas, store, spec) {
  return makeCanvas(canvas, (ctx, w, h) => {
    const C = palette();
    const { u, k } = store.state;
    const pad = { l: 38, r: 10, t: 20, b: 22 };
    const [lo, hi] = spec.y;
    const F = frame(U0, U1, lo, hi, pad.l, w - pad.r, pad.t, h - pad.b);
    ctx.font = '11px system-ui, sans-serif';

    for (const band of spec.bands?.(k) ?? []) {
      ctx.fillStyle = C.grid;
      ctx.fillRect(F.X(band.x0), F.Y(band.y1), F.X(band.x1) - F.X(band.x0), F.Y(band.y0) - F.Y(band.y1));
      text(ctx, band.label, F.X((band.x0 + band.x1) / 2), F.Y(band.y1) + 13, { color: C.warn, align: 'center' });
    }
    ctx.strokeStyle = C.faint;
    ctx.lineWidth = 1;
    for (const t of spec.ticks) {
      line(ctx, F.px0, F.Y(t), F.px1, F.Y(t));
      text(ctx, spec.tickLabel ? spec.tickLabel(t) : fix(t, 2), F.px0 - 5, F.Y(t) + 4, { color: C.muted, align: 'right' });
    }
    for (const x of [-4, -2, 0, 2, 4]) text(ctx, String(x).replace('-', '−'), F.X(x), h - 6, { color: C.muted, align: 'center' });
    for (const hl of spec.hlines ?? []) {
      ctx.strokeStyle = C.muted;
      ctx.setLineDash([4, 4]);
      line(ctx, F.px0, F.Y(hl.y), F.px1, F.Y(hl.y));
      ctx.setLineDash([]);
      text(ctx, hl.label, F.px1 - 4, F.Y(hl.y) - 4, { color: C.muted, align: 'right' });
    }
    let lx = F.px0 + 4;
    for (const sr of spec.series(k)) {
      ctx.strokeStyle = C[sr.color];
      ctx.lineWidth = sr.width ?? 2;
      ctx.setLineDash(sr.dash ?? []);
      plotFn(ctx, F, sr.f, U0, U1, lo, hi);
      ctx.setLineDash([]);
      text(ctx, sr.label, lx, 13, { color: C[sr.color] });
      lx += ctx.measureText(sr.label).width + 14;
    }
    // cursor at the current tau
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 1.5;
    const ux = Math.min(U1, Math.max(U0, u));
    line(ctx, F.X(ux), F.py0, F.X(ux), F.py1);
  });
}

export function mountCosmology(root, store) {
  const [cB, cH, cRho, cW] = root.querySelectorAll('canvas');
  const out = root.querySelector('[data-out]');
  const log10 = Math.log10;
  const charts = [
    chart(cB, store, {
      y: [-0.05, 2],
      ticks: [0, 1, 2],
      tickLabel: (t) => String(10 ** t),
      series: () => [{ f: (u) => log10(M.b(u)), color: 'accent', label: 'b / L  (12), log scale' }],
    }),
    chart(cH, store, {
      y: [-1.15, 1.15],
      ticks: [-1, 0, 1],
      hlines: [{ y: 1, label: 'H∞ = α/c := H₀  (19)' }],
      series: () => [{ f: M.H, color: 'accent', label: 'H / H∞  (17)' }],
    }),
    chart(cRho, store, {
      y: [-3.3, 1.6],
      ticks: [-3, -2, -1, 0, 1],
      bands: (k) => (k === -1 ? [{ x0: -M.K1_WEC_EDGE, x1: M.K1_WEC_EDGE, y0: -3.3, y1: 1.6, label: 'ρ < 0  (40)' }] : []),
      series: (k) => [
        { f: (u) => M.rho(u, k), color: 'accent', label: 'ρ  (24)' },
        ...(k === 1 ? [] : [{ f: (u) => M.rhoX(u, k), color: 'second', dash: [5, 4], label: 'ρₓ, w = −⅓  (37)' }]),
        { f: (u) => M.P(u, k), color: 'light', label: 'P / c²  (28)' },
      ],
    }),
    chart(cW, store, {
      y: [-4, 0.4],
      ticks: [-4, -3, -2, -1, 0],
      bands: (k) => (k === 1 ? [] : [{ x0: U0, x1: U1, y0: -4, y1: -1, label: 'w < −1: phantom  (41)' }]),
      hlines: [{ y: -1 / 3, label: 'w = −⅓' }],
      series: (k) => [{ f: (u) => M.w(u, k), color: 'accent', label: 'w = P/ρc²  (30)' }],
    }),
  ];

  const update = () => {
    const { u, k } = store.state;
    const sc = store.scales();
    const rho = M.rho(u, k) * sc.rhoLambda;
    const P = M.P(u, k) * sc.rhoLambda * M.C ** 2;
    out.innerHTML = `
      <div><dt>b <span class="eq">(12)</span></dt><dd>${fix(M.b(u), 4)} L = ${sci(M.b(u) * sc.LGly)} Gly</dd></div>
      <div><dt>H <span class="eq">(17)</span></dt><dd>${fix(M.H(u), 4)} H∞ = ${fix(M.H(u) * store.H0(), 4)} km/s/Mpc</dd></div>
      <div><dt>ρ <span class="eq">(24)</span></dt><dd>${sci(rho)} kg/m³</dd></div>
      <div><dt>P <span class="eq">(28)</span></dt><dd>${sci(P)} Pa</dd></div>
      <div><dt>w <span class="eq">(30)</span></dt><dd>${fix(M.w(u, k), 4)}</dd></div>
      <div><dt>Ω<sub>k</sub> (k = +1) <span class="eq">(42)</span></dt><dd>${u === 0 ? '−∞' : sci(M.omegaK(u))}</dd></div>`;
    charts.forEach((c) => c.redraw());
  };
  store.on(update);
  update();
}
