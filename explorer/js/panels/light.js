// Panel 4: the light-journey planner on the conformal (Penrose) diagram of (13).
// Conformal time theta = atan(sinh u) and comoving angle chi in [0, pi]: light moves at 45 degrees.
// The observer sits at chi = 0. Eqs. (13), (17), (42) and §15.
import * as M from '../model.js';
import { dot, fix, frame, line, makeCanvas, palette, text } from '../plot.js';

const HALF_PI = Math.PI / 2;

export function mountLight(root, store) {
  const canvas = root.querySelector('canvas');
  const out = root.querySelector('[data-out]');
  const dist = root.querySelector('input[name=dist]');
  const zoomBtns = root.querySelectorAll('[data-zoom]');
  let zoom = 'now';
  let F = null;

  zoomBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      zoom = btn.dataset.zoom;
      zoomBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      view.redraw();
    }),
  );
  // the distance field is the proper distance now, in Gly; chi follows from (12)
  dist.addEventListener('change', () => {
    const d = Number(dist.value);
    if (!(d > 0)) return;
    const chi = d / (store.scales().LGly * M.b(store.state.u));
    store.set({ chi: Math.min(Math.PI, chi) });
  });
  canvas.addEventListener('click', (e) => {
    if (!F) return;
    const r = canvas.getBoundingClientRect();
    const chi = F.invX(e.clientX - r.left);
    if (chi > 0 && chi <= Math.PI) store.set({ chi });
  });

  const window_ = () => {
    const thNow = M.theta(store.state.u);
    if (zoom === 'all') return { x0: 0, x1: Math.PI, y0: -HALF_PI, y1: HALF_PI };
    // a square window touching the top edge, big enough to show the galaxy and the event horizon
    const span = Math.min(Math.PI, Math.max(0.02, 2.2 * Math.max(HALF_PI - thNow, store.state.chi)));
    const y1 = Math.min(HALF_PI, thNow + span * 0.45);
    return { x0: 0, x1: span, y0: y1 - span, y1 };
  };

  const view = makeCanvas(canvas, (ctx, w, h) => {
    const C = palette();
    const { u, chi } = store.state;
    const thNow = M.theta(u);
    const win = window_();
    const pad = { l: 12, r: 52, t: 14, b: 22 };
    const side = Math.min(w - pad.l - pad.r, h - pad.t - pad.b);
    const sx = (side * (win.x1 - win.x0)) / Math.max(win.x1 - win.x0, win.y1 - win.y0);
    const sy = (side * (win.y1 - win.y0)) / Math.max(win.x1 - win.x0, win.y1 - win.y0);
    F = frame(win.x0, win.x1, win.y0, win.y1, pad.l, pad.l + sx, pad.t, pad.t + sy);
    ctx.save();
    ctx.beginPath();
    ctx.rect(F.px0, F.py0, F.px1 - F.px0, F.py1 - F.py0);
    ctx.clip();

    // the spacetime itself: chi in [0, pi], theta in (-pi/2, pi/2)
    ctx.fillStyle = C.grid;
    ctx.fillRect(F.X(0), F.Y(HALF_PI), F.X(Math.PI) - F.X(0), F.Y(-HALF_PI) - F.Y(HALF_PI));

    // constant-tau slices, labelled in Gyr
    const hub = store.scales().hubbleTimeGyr;
    ctx.strokeStyle = C.faint;
    ctx.lineWidth = 1;
    const uTicks = [-6, -4, -3, -2, -1, 0, 1, 2, 3, 3.5, 4, 4.5, 5, 6, 7];
    for (const ut of uTicks) {
      const th = M.theta(ut);
      if (th < win.y0 || th > win.y1) continue;
      line(ctx, F.X(0), F.Y(th), F.X(Math.PI), F.Y(th));
    }

    // event horizon: chi + theta = pi/2
    ctx.strokeStyle = C.horizon;
    ctx.lineWidth = 2;
    line(ctx, F.X(0), F.Y(HALF_PI), F.X(Math.PI), F.Y(-HALF_PI));
    // past light cone of "now": chi = theta_now - theta
    ctx.strokeStyle = C.light;
    ctx.setLineDash([5, 4]);
    line(ctx, F.X(0), F.Y(thNow), F.X(thNow + HALF_PI), F.Y(-HALF_PI));
    ctx.setLineDash([]);
    // now slice
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 1.5;
    line(ctx, F.X(0), F.Y(thNow), F.X(Math.PI), F.Y(thNow));

    // the galaxy's worldline
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 2.5;
    line(ctx, F.X(chi), F.Y(-HALF_PI), F.X(chi), F.Y(HALF_PI));
    // light from it reaching us now
    const em = M.emission(chi, u);
    ctx.strokeStyle = C.light;
    ctx.lineWidth = 2.5;
    if (em) {
      line(ctx, F.X(chi), F.Y(M.theta(em.u)), F.X(0), F.Y(thNow));
      dot(ctx, F.X(chi), F.Y(M.theta(em.u)), 4, C.light);
    }
    // a signal we send now
    const thArr = thNow + chi;
    line(ctx, F.X(0), F.Y(thNow), F.X(Math.min(chi, HALF_PI - thNow)), F.Y(Math.min(thArr, HALF_PI)));
    if (thArr < HALF_PI) dot(ctx, F.X(chi), F.Y(thArr), 4, C.light);

    // observer
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 4;
    line(ctx, F.X(0), F.Y(-HALF_PI), F.X(0), F.Y(HALF_PI));
    dot(ctx, F.X(0), F.Y(thNow), 5.5, C.accent);
    ctx.restore();

    // labels outside the clip
    let lastY = -Infinity;
    for (const ut of [...uTicks].reverse()) {
      const th = M.theta(ut);
      if (th < win.y0 || th > win.y1) continue;
      const y = F.Y(th);
      if (y - lastY < 12) continue; // labels crowd where theta flattens out
      text(ctx, `${fix(ut * hub, 3)} Gyr`, F.px1 + 4, y + 4, { color: C.muted, size: 10 });
      lastY = y;
    }
    if (win.y1 >= HALF_PI - 1e-9) text(ctx, 'τ → +∞', F.px0 + 4, F.py0 - 3, { color: C.muted, size: 10 });
    text(ctx, `χ: 0 → ${fix(win.x1, 3)}`, F.px0, F.py1 + 15, { color: C.muted, size: 10 });
  });

  const update = () => {
    const { u, chi } = store.state;
    const sc = store.scales();
    const hub = sc.hubbleTimeGyr;
    const gyr = (uu) => `${fix(uu * hub, 4)} Gyr`;
    const dNow = M.properDistance(chi, u) * sc.LGly;
    if (document.activeElement !== dist) dist.value = fix(dNow, 4);
    const em = M.emission(chi, u);
    const arr = M.arrival(chi, u);
    const last = M.lastContact(chi);
    const ehChi = M.eventHorizonChi(u);
    const rows = [];
    rows.push(
      em
        ? `<li><b>Light arriving now</b> left at τ = ${gyr(em.u)} (${fix((u - em.u) * hub, 3)} Gyr ago), from ${fix(M.properDistance(chi, em.u) * sc.LGly, 3)} Gly away then. ${Math.abs(em.z) < 5e-4 ? 'No measurable shift' : em.z > 0 ? `Redshift z = ${fix(em.z, 3)}` : `Blueshift: 1 + z = ${fix(1 + em.z, 3)}`}.</li>`
        : `<li><b>No light from it has reached us yet</b>: it is beyond the particle horizon.</li>`,
    );
    rows.push(
      arr
        ? `<li><b>A signal sent now</b> arrives at τ = ${gyr(arr.u)}, after ${fix((arr.u - u) * hub, 3)} Gyr.</li>`
        : `<li><b>A signal sent now never arrives.</b> The galaxy is beyond our event horizon.</li>`,
    );
    rows.push(
      last === null
        ? `<li><b>No signal ever gets through</b>: this is the antipode, χ = π.</li>`
        : last > u
          ? `<li><b>Last chance to send:</b> τ = ${gyr(last)}, ${fix((last - u) * hub, 3)} Gyr from now.</li>`
          : `<li><b>Last chance to send</b> passed ${fix((u - last) * hub, 3)} Gyr ago (τ = ${gyr(last)}).</li>`,
    );
    const v = M.recession(chi, u);
    rows.push(`<li><b>Receding at</b> ${fix(v, 3)} c${v > 1 ? ' — faster than light, which expansion allows' : ''}.</li>`);
    out.innerHTML = `<ul class="journey">${rows.join('')}</ul>
      <dl class="readout">
        <div><dt>event horizon now</dt><dd>${fix(M.properDistance(ehChi, u) * sc.LGly, 4)} Gly <span class="eq">→ L = ${fix(sc.LGly, 4)} Gly</span></dd></div>
        <div><dt>comoving angle χ</dt><dd>${fix(chi, 3)} rad</dd></div>
      </dl>`;
    view.redraw();
  };
  store.on(update);
  update();
}
