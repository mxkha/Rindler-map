// Panel 2: de Sitter space as a hyperboloid, one dimension down: dS_2 in M^{1,2}.
// Points [cT, X, Y]/L with -cT^2 + X^2 + Y^2 = 1. Eqs. (13), (32), §13.
import * as M from '../model.js';
import { dot, fix, makeCanvas, palette, text } from '../plot.js';

const U_MAX = 1.7; // draw eta in [-U_MAX, U_MAX]
const T_MAX = Math.sinh(U_MAX);
const PITCH = 0.32;

export function mountHyperboloid(root, store) {
  const canvas = root.querySelector('canvas');
  const out = root.querySelector('[data-out]');
  let yaw = -0.55;
  const flashes = []; // emission times u of light flashes from the observer at phi = 0

  root.querySelector('[data-flash]').addEventListener('click', () => {
    flashes.push(store.state.u);
    if (flashes.length > 6) flashes.shift();
    update();
  });
  root.querySelector('[data-clear]').addEventListener('click', () => {
    flashes.length = 0;
    update();
  });

  // drag to rotate about the time axis
  let dragX = null;
  canvas.addEventListener('pointerdown', (e) => {
    dragX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (dragX === null) return;
    yaw += (e.clientX - dragX) * 0.01;
    dragX = e.clientX;
    view.redraw();
  });
  canvas.addEventListener('pointerup', () => (dragX = null));
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      yaw += e.key === 'ArrowLeft' ? -0.1 : 0.1;
      view.redraw();
      e.preventDefault();
    }
  });

  const view = makeCanvas(canvas, (ctx, w, h) => {
    const C = palette();
    const { u } = store.state;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(PITCH);
    const sp = Math.sin(PITCH);
    const R = Math.cosh(U_MAX);
    const s = Math.min(w / (2.2 * R), h / (2.15 * (T_MAX * cp + R * sp)));
    const ox = w / 2;
    const oy = h / 2;
    // [t, x, y] -> screen [px, py] and front-ness (towards the viewer, in [-R, R])
    const proj = ([t, x, y]) => {
      const xr = x * cy - y * sy;
      const yr = x * sy + y * cy;
      return [ox + s * xr, oy - s * (t * cp + yr * sp), -yr * cp + t * sp];
    };
    const polyline = (pts, color, width, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      for (let i = 1; i < pts.length; i++) {
        const a = proj(pts[i - 1]);
        const b = proj(pts[i]);
        ctx.globalAlpha = 0.25 + 0.75 * Math.min(1, Math.max(0, ((a[2] + b[2]) / 2 / R + 1) / 2));
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
    };
    const ring = (uu) => Array.from({ length: 73 }, (_, i) => M.dS2Point(uu, (2 * Math.PI * i) / 72));
    const meridian = (phi) => Array.from({ length: 61 }, (_, i) => M.dS2Point(-U_MAX + (2 * U_MAX * i) / 60, phi));
    const ray = (p, v) => {
      const sMax = (T_MAX - p[0]) / v[0];
      return Array.from({ length: 31 }, (_, i) => p.map((pi, j) => pi + ((sMax * i) / 30) * v[j]));
    };

    // space at fixed tau: circles of radius b = L cosh(u)
    for (let k = -4; k <= 4; k++) polyline(ring((k * U_MAX) / 4.25), k === 0 ? C.muted : C.faint, k === 0 ? 1.5 : 1);
    // comoving worldlines
    for (let k = 1; k < 16; k++) polyline(meridian((k * Math.PI) / 8), C.faint, 1);

    if (store.state.mode === 'mass') {
      drawMass(store.mass(), u, polyline, proj, ctx, C, w, h);
      return;
    }
    // the observer's horizons are straight lines on the surface: cT = +-X, Y = +-L
    const hz = (sign, ySide) => {
      const pts = [];
      for (let i = 0; i <= 30; i++) {
        const t = -T_MAX + (2 * T_MAX * i) / 30;
        pts.push([t, sign * t, ySide]);
      }
      return pts;
    };
    polyline(hz(1, 1), C.horizon, 2);
    polyline(hz(1, -1), C.horizon, 2);
    polyline(hz(-1, 1), C.horizon, 1.2, [5, 4]);
    polyline(hz(-1, -1), C.horizon, 1.2, [5, 4]);

    // light flashes from the observer: the two rulings through the emission event
    for (const ue of flashes) {
      if (Math.abs(ue) > U_MAX) continue;
      const p = M.dS2Point(ue, 0);
      for (const v of M.dS2Rays(ue, 0)) polyline(ray(p, v), C.light, 2);
      const q = proj(p);
      dot(ctx, q[0], q[1], 3.5, C.light);
    }

    // the observer at phi = 0
    polyline(meridian(0), C.accent, 3);
    if (Math.abs(u) <= U_MAX) {
      polyline(ring(u), C.second, 2.5);
      const q = proj(M.dS2Point(u, 0));
      dot(ctx, q[0], q[1], 5.5, C.accent);
    } else {
      text(ctx, `now (u = ${fix(u, 3)}) is ${u > 0 ? 'above' : 'below'} the drawn range`, 10, h - 10, { color: C.muted });
    }
    const top = proj(M.dS2Point(U_MAX, 0));
    text(ctx, 'observer', top[0] + 6, top[1] + 4, { color: C.accent });
    const hTop = proj([T_MAX, T_MAX, 1]);
    text(ctx, 'horizon', hTop[0] + 6, hTop[1] + 4, { color: C.horizon });
  });

  const update = () => {
    const { u } = store.state;
    if (store.state.mode === 'mass') {
      const U = store.mass();
      out.innerHTML = `
      <div class="m"><dt>circumference now <span class="eq">(50)</span></dt><dd>2π a = 2π·${fix(U.a(u), 4)} L</dd></div>
      <div class="m"><dt>5D time now <span class="eq">(50)</span></dt><dd>cT = ${fix(U.T(u), 4)} L</dd></div>`;
    } else {
      out.innerHTML = `
      <div><dt>circumference now <span class="eq">(12)</span></dt><dd>2π b = 2π·${fix(M.b(u), 4)} L</dd></div>
      <div><dt>light flashes</dt><dd>${flashes.length ? flashes.map((f) => fix(f, 2)).join(', ') : 'none — press Flash'}</dd></div>`;
    }
    view.redraw();
  };
  store.on(update);
  update();

  // autopilot: turn slowly and fire a flash every 1.5 s while the observer is on the drawn part of the surface
  let sinceFlash = 0;
  return {
    canvas,
    auto(dt, spin) {
      if (spin) yaw += dt * 0.2;
      const { u, mode } = store.state;
      if (mode === 'mass' || Math.abs(u) > U_MAX) return;
      sinceFlash += dt;
      if (sinceFlash < 1.5) return;
      sinceFlash = 0;
      flashes.push(u);
      if (flashes.length > 6) flashes.shift();
    },
  };
}

/** §17: the universe with mass as a surface of revolution, |X| = a(t), cT from (50), drawn in the same box. */
function drawMass(U, u, polyline, proj, ctx, C, w, h) {
  const R = Math.cosh(U_MAX);
  const inBox = (uu) => U.a(uu) <= R && Math.abs(U.T(uu)) <= T_MAX;
  // parameter range that fits the box
  const us = [];
  for (let i = 0; i <= 800; i++) {
    const uu = U.uMin + ((6 - U.uMin) * i) / 800;
    if (inBox(uu)) us.push(uu);
  }
  if (!us.length) return;
  const pt = (uu, phi) => [U.T(uu), U.a(uu) * Math.cos(phi), U.a(uu) * Math.sin(phi)];
  // rings at evenly spaced 5D times
  const tLo = U.T(us[0]);
  const tHi = U.T(us[us.length - 1]);
  for (let k = 0; k <= 8; k++) {
    const target = tLo + ((tHi - tLo) * k) / 8;
    const uu = us.reduce((best, x) => (Math.abs(U.T(x) - target) < Math.abs(U.T(best) - target) ? x : best), us[0]);
    polyline(Array.from({ length: 73 }, (_, i) => pt(uu, (2 * Math.PI * i) / 72)), C.mass, 1);
  }
  for (let k = 0; k < 16; k++) {
    const phi = (k * Math.PI) / 8;
    polyline(us.filter((_, i) => i % 4 === 0).map((uu) => pt(uu, phi)), C.mass, k === 0 ? 3 : 1);
  }
  if (inBox(u)) {
    polyline(Array.from({ length: 73 }, (_, i) => pt(u, (2 * Math.PI * i) / 72)), C.second, 2.5);
    const q = proj(pt(u, 0));
    ctx.fillStyle = C.mass;
    ctx.beginPath();
    ctx.arc(q[0], q[1], 5.5, 0, 2 * Math.PI);
    ctx.fill();
  } else {
    text(ctx, `now: radius ${fix(U.a(u), 3)} L, beyond the drawn range`, 10, h - 10, { color: C.muted });
  }
  if (U.branch === 'bang') {
    const q = proj([0, 0, 0]);
    text(ctx, 'Big Bang', q[0] + 8, q[1] + 14, { color: C.mass });
  }
}
