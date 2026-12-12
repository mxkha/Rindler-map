// Panel 1: the 5D Rindler wedge in the (|X|, cT) half-plane. Eqs. (4), (14), (15).
import * as M from '../model.js';
import { dot, fix, frame, line, makeCanvas, palette, sci, text } from '../plot.js';

const XI_FAMILY = [0.5, 1.5, 2, 2.5, 3];
const ETA_RAYS = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];

export function mountWedge(root, store) {
  const canvas = root.querySelector('canvas');
  const out = root.querySelector('[data-out]');
  const slider = root.querySelector('input[name=xi]');
  const sliderOut = root.querySelector('[data-xi]');
  slider.addEventListener('input', () => store.set({ xi: Number(slider.value) }));

  const view = makeCanvas(canvas, (ctx, w, h) => {
    const C = palette();
    const { u, xi } = store.state;
    const pad = { l: 34, r: 12, t: 12, b: 28 };
    // equal scale on both axes so light rays sit at 45 degrees
    const s = Math.min((w - pad.l - pad.r) / 3.4, (h - pad.t - pad.b) / 4.8);
    const F = frame(0, 3.4, -2.4, 2.4, pad.l, pad.l + 3.4 * s, pad.t, pad.t + 4.8 * s);
    const inside = (r, t) => r <= F.x1 && Math.abs(t) <= F.y1;

    // region |X| > c|T| (the image of the map)
    ctx.fillStyle = C.grid;
    ctx.beginPath();
    ctx.moveTo(F.X(0), F.Y(0));
    ctx.lineTo(F.X(2.4), F.Y(2.4));
    ctx.lineTo(F.X(3.4), F.Y(2.4));
    ctx.lineTo(F.X(3.4), F.Y(-2.4));
    ctx.lineTo(F.X(2.4), F.Y(-2.4));
    ctx.closePath();
    ctx.fill();

    // axes
    ctx.strokeStyle = C.faint;
    ctx.lineWidth = 1;
    line(ctx, F.X(0), F.Y(-2.4), F.X(0), F.Y(2.4));
    line(ctx, F.X(0), F.Y(0), F.X(3.4), F.Y(0));
    for (let i = 1; i <= 3; i++) text(ctx, String(i), F.X(i), F.Y(0) + 14, { color: C.muted, align: 'center' });
    for (const t of [-2, -1, 1, 2]) text(ctx, fix(t, 1), F.X(0) - 6, F.Y(t) + 4, { color: C.muted, align: 'right' });
    text(ctx, '|X| / L', F.X(3.4), F.Y(0) + 24, { color: C.muted, align: 'right' });
    text(ctx, 'cT / L', F.X(0) + 6, F.Y(2.4) + 12, { color: C.muted });

    // constant-eta rays (constant tau)
    ctx.strokeStyle = C.faint;
    ctx.setLineDash([2, 4]);
    for (const e of ETA_RAYS) {
      const k = Math.min(3.4 / Math.cosh(e), 2.4 / Math.abs(Math.sinh(e) || 1e-9));
      line(ctx, F.X(0), F.Y(0), F.X(k * Math.cosh(e)), F.Y(k * Math.sinh(e)));
    }
    ctx.setLineDash([]);

    // light cone |X| = c|T|
    ctx.strokeStyle = C.light;
    ctx.lineWidth = 1.5;
    line(ctx, F.X(0), F.Y(0), F.X(2.4), F.Y(2.4));
    line(ctx, F.X(0), F.Y(0), F.X(2.4), F.Y(-2.4));
    text(ctx, 'light cone', F.X(1.95), F.Y(2.15), { color: C.light, align: 'right' });

    const hyperbola = (x) => {
      ctx.beginPath();
      const eMax = Math.acosh(Math.max(1, 3.4 / x));
      for (let i = 0; i <= 120; i++) {
        const e = -eMax + (2 * eMax * i) / 120;
        const [r, t] = M.wedgePoint(x, e);
        if (i) ctx.lineTo(F.X(r), F.Y(t));
        else ctx.moveTo(F.X(r), F.Y(t));
      }
      ctx.stroke();
    };
    ctx.strokeStyle = C.muted;
    ctx.lineWidth = 1;
    XI_FAMILY.forEach(hyperbola);

    // the chosen xi, then H_L on top
    if (Math.abs(xi - 1) > 1e-3) {
      ctx.strokeStyle = C.second;
      ctx.lineWidth = 2.5;
      hyperbola(xi);
    }
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 3;
    hyperbola(1);
    text(ctx, 'H_L : ξ = L = c²/α', F.X(1.4), F.Y(-0.75), { color: C.accent });

    // markers at the current tau; if off-scale, an arrow on the frame edge along the eta ray
    const marker = (x, color, point = M.wedgePoint(x, u)) => {
      const [r, t] = point;
      if (inside(r, t)) {
        dot(ctx, F.X(r), F.Y(t), 5, color);
        return;
      }
      const k = Math.min(F.x1 / r, F.y1 / Math.abs(t));
      const px = F.X(k * r);
      const py = F.Y(k * t);
      const ang = Math.atan2(-(t * k), r * k);
      ctx.fillStyle = color;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-10, -5);
      ctx.lineTo(-10, 5);
      ctx.fill();
      ctx.restore();
      text(ctx, `→ ${fix(r, 3)} L`, px - 6, py + (t > 0 ? 16 : -8), { color, align: 'right' });
    };
    if (Math.abs(xi - 1) > 1e-3) marker(xi, C.second);
    marker(1, C.accent);

    // §17: the universe with mass, |X| = a(t) and cT from (50), and the shifted copy of H_L it approaches (56)
    if (store.state.mode === 'mass') {
      const U = store.mass();
      ctx.save();
      ctx.beginPath();
      ctx.rect(F.px0, F.py0, F.X(F.x1) - F.px0, F.Y(F.y0) - F.py0);
      ctx.clip();
      ctx.strokeStyle = C.mass;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const e = -2.5 + (5 * i) / 160;
        const px = F.X(Math.cosh(e));
        const py = F.Y(U.delta + Math.sinh(e));
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      const u0 = U.uMin;
      for (let i = 0; i <= 600; i++) {
        const uu = u0 + ((6 - u0) * i) / 600;
        const [r, t] = U.profile(uu);
        if (r > F.x1 + 1 || Math.abs(t) > F.y1 + 1) break;
        if (i) ctx.lineTo(F.X(r), F.Y(t));
        else ctx.moveTo(F.X(r), F.Y(t));
      }
      ctx.stroke();
      ctx.restore();
      if (U.branch === 'bang') dot(ctx, F.X(0), F.Y(0), 4, C.mass);
      if (U.branch === 'bang') text(ctx, 'Big Bang', F.X(0) + 8, F.Y(0) + 16, { color: C.mass });
      marker(0, C.mass, U.profile(u));
    }
  });

  const update = () => {
    const { xi, u } = store.state;
    const sc = store.scales();
    slider.value = String(xi);
    sliderOut.textContent = `${fix(xi, 3)} L`;
    const rate = M.properTimeRate(xi);
    out.innerHTML = `
      <div><dt>dτ<sub>p</sub>/dτ <span class="eq">(14)</span></dt><dd>${fix(rate, 3)}${Math.abs(xi - 1) < 1e-3 ? ' — τ is proper time here' : ''}</dd></div>
      <div><dt>a₅ = c²/ξ <span class="eq">(15)</span></dt><dd>${fix(M.a5OverAlpha(xi), 3)} α = ${sci(sc.alpha / xi)} m/s²</dd></div>
      <div><dt>slice H<sub>ξ</sub> <span class="eq">(32)</span></dt><dd>de Sitter, radius ${fix(xi * sc.LGly, 3)} Gly</dd></div>
      <div><dt>position now <span class="eq">(4)</span></dt><dd>|X| = ${fix(xi * Math.cosh(u), 3)} L, cT = ${fix(xi * Math.sinh(u), 3)} L</dd></div>`;
    if (store.state.mode === 'mass') {
      const U = store.mass();
      const [r, t] = U.profile(u);
      out.innerHTML += `
      <div class="m"><dt>with mass: position now <span class="eq">(50)</span></dt><dd>|X| = ${fix(r, 3)} L, cT = ${fix(t, 3)} L</dd></div>
      <div class="m"><dt>with mass: 5D acceleration <span class="eq">(55)</span></dt><dd>${fix(U.a5(u), 3)} α</dd></div>
      <div class="m"><dt>with mass: late-time shift δ <span class="eq">(56)</span></dt><dd>${fix(U.delta, 3)} L</dd></div>`;
    }
    view.redraw();
  };
  store.on(update);
  update();
}
