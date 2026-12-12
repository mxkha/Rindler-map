// Panel 3: the Friedmann content of b(tau) = L cosh(alpha tau / c) for k = +1, 0, -1. Eqs. (12)-(42).
// With mass (§17): the framework and the Lambda + dust universe, each from its own start. Eqs. (52)-(57).
import * as M from '../model.js';
import { fix, frame, line, makeCanvas, palette, plotFn, sci, text } from '../plot.js';

const FW_X = [-4.5, 4.5];

function chart(canvas, store, specs) {
  return makeCanvas(canvas, (ctx, w, h) => {
    const spec = specs[store.state.mode];
    const C = palette();
    const { u, k } = store.state;
    const pad = { l: 38, r: 10, t: 20, b: 22 };
    const [x0, x1] = spec.x();
    const [lo, hi] = spec.y;
    const F = frame(x0, x1, lo, hi, pad.l, w - pad.r, pad.t, h - pad.b);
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
    const step = x1 - x0 > 6 ? 2 : 1;
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) {
      text(ctx, String(x).replace('-', '−'), F.X(x), h - 6, { color: C.muted, align: 'center' });
    }
    for (const hl of spec.hlines?.() ?? []) {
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
      plotFn(ctx, F, sr.f, sr.from ?? x0, x1, lo, hi);
      ctx.setLineDash([]);
      text(ctx, sr.label, lx, 13, { color: C[sr.color] });
      lx += ctx.measureText(sr.label).width + 14;
    }
    for (const vl of spec.vlines?.() ?? []) {
      if (vl.x < x0 || vl.x > x1) continue;
      ctx.strokeStyle = C[vl.color];
      ctx.setLineDash([2, 3]);
      line(ctx, F.X(vl.x), F.py0, F.X(vl.x), F.py1);
      ctx.setLineDash([]);
      text(ctx, vl.label, F.X(vl.x) + 4, F.py1 - 6, { color: C[vl.color], size: 10 });
    }
    // cursor at the current time
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 1.5;
    const ux = Math.min(x1, Math.max(x0, u));
    line(ctx, F.X(ux), F.py0, F.X(ux), F.py1);
  });
}

export function mountCosmology(root, store) {
  const [cB, cH, cRho, cW] = root.querySelectorAll('canvas');
  const out = root.querySelector('[data-out]');
  const log10 = Math.log10;
  const mass = () => store.mass();
  const massX = () => (mass().branch === 'bang' ? [0, 4] : FW_X);
  const accLine = () => (mass().uAcc === null ? [] : [{ x: mass().uAcc, color: 'mass', label: 'starts speeding up' }]);
  const todayLine = () => (mass().today === null ? [] : [{ x: mass().today, color: 'muted', label: 'today' }]);
  const fwFrom = () => (mass().branch === 'bang' ? 0 : undefined);

  const charts = [
    chart(cB, store, {
      framework: {
        x: () => FW_X,
        y: [-0.05, 2],
        ticks: [0, 1, 2],
        tickLabel: (t) => String(10 ** t),
        series: () => [{ f: (u) => log10(M.b(u)), color: 'accent', label: 'b / L  (12), log scale' }],
      },
      mass: {
        x: massX,
        y: [-2.2, 2],
        ticks: [-2, -1, 0, 1, 2],
        tickLabel: (t) => String(10 ** t),
        vlines: todayLine,
        series: () => [
          { f: (u) => log10(M.b(u)), from: fwFrom(), color: 'accent', label: 'framework b / L' },
          { f: (u) => log10(mass().a(u)), color: 'mass', label: 'with mass a / L  (52)' },
        ],
      },
    }),
    chart(cH, store, {
      framework: {
        x: () => FW_X,
        y: [-1.15, 1.15],
        ticks: [-1, 0, 1],
        hlines: () => [{ y: 1, label: 'H∞ = α/c  (18)' }],
        series: () => [{ f: M.H, color: 'accent', label: 'H / H∞  (17)' }],
      },
      mass: {
        x: massX,
        y: [-0.1, 3],
        ticks: [0, 1, 2, 3],
        hlines: () => [
          { y: 1, label: 'H∞' },
          { y: M.H0_OVER_HINF, label: 'measured H₀  (57)' },
        ],
        vlines: todayLine,
        series: () => [
          { f: M.H, from: fwFrom(), color: 'accent', label: 'framework H / H∞' },
          { f: (u) => mass().H(u), color: 'mass', label: 'with mass H / H∞' },
        ],
      },
    }),
    chart(cRho, store, {
      framework: {
        x: () => FW_X,
        y: [-3.3, 1.6],
        ticks: [-3, -2, -1, 0, 1],
        bands: (k) => (k === -1 ? [{ x0: -M.K1_WEC_EDGE, x1: M.K1_WEC_EDGE, y0: -3.3, y1: 1.6, label: 'ρ < 0  (40)' }] : []),
        series: (k) => [
          { f: (u) => M.rho(u, k), color: 'accent', label: 'ρ  (24)' },
          ...(k === 1 ? [] : [{ f: (u) => M.rhoX(u, k), color: 'second', dash: [5, 4], label: 'ρₓ, w = −⅓  (37)' }]),
          { f: (u) => M.P(u, k), color: 'light', label: 'P / c²  (28)' },
        ],
      },
      mass: {
        x: massX,
        y: [-0.05, 1.05],
        ticks: [0, 0.5, 1],
        vlines: () => [...todayLine(), ...accLine()],
        series: () => [
          { f: (u) => mass().matterShare(u), color: 'mass', label: 'matter share ρₘ/(ρₘ+ρ_Λ)' },
          { f: (u) => 1 - mass().matterShare(u), color: 'light', dash: [5, 4], label: 'Λ share' },
        ],
      },
    }),
    chart(cW, store, {
      framework: {
        x: () => FW_X,
        y: [-4, 0.4],
        ticks: [-4, -3, -2, -1, 0],
        bands: (k) => (k === 1 ? [] : [{ x0: FW_X[0], x1: FW_X[1], y0: -4, y1: -1, label: 'w < −1: phantom  (41)' }]),
        hlines: () => [{ y: -1 / 3, label: 'w = −⅓' }],
        series: (k) => [{ f: (u) => M.w(u, k), color: 'accent', label: 'w = P/ρc²  (30)' }],
      },
      mass: {
        x: massX,
        y: [-3, 1.6],
        ticks: [-3, -2, -1, 0, 1],
        hlines: () => [{ y: 0, label: '' }],
        vlines: accLine,
        series: () => [
          { f: () => 1, from: fwFrom(), color: 'accent', label: 'framework a₅ = α  (15)' },
          { f: (u) => mass().a5(u), color: 'mass', label: 'with mass a₅ / α  (55)' },
        ],
      },
    }),
  ];

  const update = () => {
    const { u, k, mode } = store.state;
    const sc = store.scales();
    if (mode === 'mass') {
      const U = mass();
      out.innerHTML = `
      <div class="m"><dt>a <span class="eq">(52)</span></dt><dd>${fix(U.a(u), 4)} L = ${fix(U.a(u) * sc.LGly, 4)} Gly</dd></div>
      <div class="m"><dt>H</dt><dd>${fix(U.H(u), 4)} H∞ = ${fix(U.H(u) * sc.HinfKms, 4)} km/s/Mpc</dd></div>
      <div class="m"><dt>Ω<sub>m</sub></dt><dd>${fix(U.omegaM(u), 4)}</dd></div>
      <div class="m"><dt>ρ<sub>m</sub></dt><dd>${sci(U.rhoM(u) * sc.rhoLambda)} kg/m³</dd></div>
      <div class="m"><dt>a₅ <span class="eq">(55)</span></dt><dd>${fix(U.a5(u), 4)} α</dd></div>
      <div class="m"><dt>redshift seen today</dt><dd>${U.today === null ? '—' : `z = ${fix(U.a(U.today) / U.a(u) - 1, 4)}`}</dd></div>`;
    } else {
      const rho = M.rho(u, k) * sc.rhoLambda;
      const P = M.P(u, k) * sc.rhoLambda * M.C ** 2;
      out.innerHTML = `
      <div><dt>b <span class="eq">(12)</span></dt><dd>${fix(M.b(u), 4)} L = ${sci(M.b(u) * sc.LGly)} Gly</dd></div>
      <div><dt>H <span class="eq">(17)</span></dt><dd>${fix(M.H(u), 4)} H∞ = ${fix(M.H(u) * sc.HinfKms, 4)} km/s/Mpc</dd></div>
      <div><dt>ρ <span class="eq">(24)</span></dt><dd>${sci(rho)} kg/m³</dd></div>
      <div><dt>P <span class="eq">(28)</span></dt><dd>${sci(P)} Pa</dd></div>
      <div><dt>w <span class="eq">(30)</span></dt><dd>${fix(M.w(u, k), 4)}</dd></div>
      <div><dt>Ω<sub>k</sub> (k = +1) <span class="eq">(42)</span></dt><dd>${u === 0 ? '−∞' : sci(M.omegaK(u))}</dd></div>`;
    }
    charts.forEach((c) => c.redraw());
  };
  store.on(update);
  update();
}
