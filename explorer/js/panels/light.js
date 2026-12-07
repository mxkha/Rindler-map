// Panel 4: the light-journey planner on the conformal (Penrose) diagram of the selected closed universe.
// Conformal time theta = integral of dt/a (= atan(sinh u) for the framework) and comoving angle chi in [0, pi]:
// light moves at 45 degrees. The observer sits at chi = 0. Eqs. (13), (17), (42), §15 and §17.
import * as M from '../model.js';
import { dot, fix, frame, line, makeCanvas, palette, text } from '../plot.js';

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
    const chi = d / (store.scales().LGly * store.universe().a(store.state.u));
    store.set({ chi: Math.min(Math.PI, chi) });
  });
  canvas.addEventListener('click', (e) => {
    if (!F) return;
    const r = canvas.getBoundingClientRect();
    const chi = F.invX(e.clientX - r.left);
    if (chi > 0 && chi <= Math.PI) store.set({ chi });
  });

  const window_ = () => {
    const U = store.universe();
    const thNow = U.theta(store.state.u);
    // everything the observer can ever exchange light with fits in chi <= thMax - thMin
    const full = Math.min(Math.PI, U.thMax - U.thMin);
    if (zoom === 'all') return { x0: 0, x1: full, y0: U.thMin, y1: U.thMax };
    // a square window touching the top edge, big enough to show the galaxy and the event horizon
    const span = Math.min(full, Math.max(0.002, 2.2 * Math.max(U.thMax - thNow, store.state.chi)));
    const y1 = Math.min(U.thMax, thNow + span * 0.45);
    return { x0: 0, x1: span, y0: Math.max(U.thMin, y1 - span), y1 };
  };

  const view = makeCanvas(canvas, (ctx, w, h) => {
    const C = palette();
    const U = store.universe();
    const mass = U.kind === 'mass';
    const own = mass ? C.mass : C.accent;
    const { u, chi } = store.state;
    const thNow = U.theta(u);
    const { thMin, thMax } = U;
    const win = window_();
    const pad = { l: 12, r: 52, t: 14, b: 22 };
    const side = Math.min(w - pad.l - pad.r, h - pad.t - pad.b);
    const big = Math.max(win.x1 - win.x0, win.y1 - win.y0);
    const sx = (side * (win.x1 - win.x0)) / big;
    const sy = (side * (win.y1 - win.y0)) / big;
    F = frame(win.x0, win.x1, win.y0, win.y1, pad.l, pad.l + sx, pad.t, pad.t + sy);
    ctx.save();
    ctx.beginPath();
    ctx.rect(F.px0, F.py0, F.px1 - F.px0, F.py1 - F.py0);
    ctx.clip();

    // the spacetime itself: chi in [0, pi], theta in (thMin, thMax)
    ctx.fillStyle = C.grid;
    ctx.fillRect(F.X(0), F.Y(thMax), F.X(Math.PI) - F.X(0), F.Y(thMin) - F.Y(thMax));

    // constant-time slices, labelled in Gyr; only where labels have room
    const hub = store.scales().hubbleTimeGyr;
    const uTicks = mass
      ? Array.from({ length: 121 }, (_, i) => U.uMin + i * 0.05).filter((x) => x > U.uMin)
      : [-6, -4, -3, -2, -1, 0, 1, 2, 3, 3.5, 4, 4.5, 5, 6, 7];
    const shown = [];
    let lastY = -Infinity;
    for (const ut of [...uTicks].reverse()) {
      const th = U.theta(ut);
      if (th < win.y0 || th > win.y1) continue;
      const y = F.Y(th);
      if (y - lastY < 13) continue; // labels crowd where theta flattens out
      shown.push([ut, y]);
      lastY = y;
    }
    ctx.strokeStyle = C.faint;
    ctx.lineWidth = 1;
    for (const [, y] of shown) line(ctx, F.X(0), y, F.X(Math.PI), y);

    // event horizon: chi + theta = thMax
    ctx.strokeStyle = C.horizon;
    ctx.lineWidth = 2;
    line(ctx, F.X(0), F.Y(thMax), F.X(thMax - thMin), F.Y(thMin));
    // past light cone of "now": chi = theta_now - theta
    ctx.strokeStyle = C.light;
    ctx.setLineDash([5, 4]);
    line(ctx, F.X(0), F.Y(thNow), F.X(thNow - thMin), F.Y(thMin));
    ctx.setLineDash([]);
    // now slice
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 1.5;
    line(ctx, F.X(0), F.Y(thNow), F.X(Math.PI), F.Y(thNow));

    // the galaxy's worldline
    ctx.strokeStyle = C.second;
    ctx.lineWidth = 2.5;
    line(ctx, F.X(chi), F.Y(thMin), F.X(chi), F.Y(thMax));
    // light from it reaching us now
    const em = M.emissionIn(U, chi, u);
    ctx.strokeStyle = C.light;
    ctx.lineWidth = 2.5;
    if (em) {
      line(ctx, F.X(chi), F.Y(thNow - chi), F.X(0), F.Y(thNow));
      dot(ctx, F.X(chi), F.Y(thNow - chi), 4, C.light);
    }
    // a signal we send now
    const thArr = thNow + chi;
    line(ctx, F.X(0), F.Y(thNow), F.X(Math.min(chi, thMax - thNow)), F.Y(Math.min(thArr, thMax)));
    if (thArr < thMax) dot(ctx, F.X(chi), F.Y(thArr), 4, C.light);

    // observer
    ctx.strokeStyle = own;
    ctx.lineWidth = 4;
    line(ctx, F.X(0), F.Y(thMin), F.X(0), F.Y(thMax));
    dot(ctx, F.X(0), F.Y(thNow), 5.5, own);
    ctx.restore();

    for (const [ut, y] of shown) text(ctx, `${fix(ut * hub, 3)} Gyr`, F.px1 + 4, y + 4, { color: C.muted, size: 10 });
    if (win.y1 >= thMax - 1e-9) text(ctx, 't → +∞', F.px0 + 4, F.py0 - 3, { color: C.muted, size: 10 });
    if (U.branch === 'bang' && win.y0 <= thMin + 1e-9) {
      ctx.fillStyle = C.mass;
      ctx.fillRect(F.px0, F.py1 - 2, F.px1 - F.px0, 3);
      text(ctx, 'Big Bang', F.px1 - 4, F.py1 - 6, { color: C.mass, size: 10, align: 'right' });
    }
    text(ctx, `χ: 0 → ${fix(win.x1, 3)}`, F.px0, F.py1 + 15, { color: C.muted, size: 10 });
  });

  const update = () => {
    const U = store.universe();
    const { u } = store.state;
    const chi = Math.min(store.state.chi, Math.PI);
    const sc = store.scales();
    const hub = sc.hubbleTimeGyr;
    const t = U.branch === 'bang' ? 't' : 'τ';
    const gyr = (uu) => `${fix(uu * hub, 4)} Gyr`;
    const dNow = U.a(u) * chi * sc.LGly;
    if (document.activeElement !== dist) dist.value = fix(dNow, 4);
    const em = M.emissionIn(U, chi, u);
    const arr = M.arrivalIn(U, chi, u);
    const last = M.lastContactIn(U, chi);
    const ehChi = M.eventHorizonChiIn(U, u);
    const shift = (z) =>
      Math.abs(z) < 5e-4 ? 'No measurable shift' : z > 0 ? `Redshift z = ${fix(z, 3)}` : `Blueshift: 1 + z = ${fix(1 + z, 3)}`;
    const rows = [];
    rows.push(
      em
        ? `<li><b>Light arriving now</b> left at ${t} = ${gyr(em.u)} (${fix((u - em.u) * hub, 3)} Gyr ago), from ${fix(U.a(em.u) * chi * sc.LGly, 3)} Gly away then. ${shift(em.z)}.</li>`
        : `<li><b>No light from it has reached us yet</b>: it is beyond the particle horizon.</li>`,
    );
    rows.push(
      arr
        ? `<li><b>A signal sent now</b> arrives at ${t} = ${gyr(arr.u)}, after ${fix((arr.u - u) * hub, 3)} Gyr.</li>`
        : `<li><b>A signal sent now never arrives.</b> The galaxy is beyond our event horizon.</li>`,
    );
    rows.push(
      last === null
        ? `<li><b>No signal ever gets through</b> in either direction.</li>`
        : last > u
          ? `<li><b>Last chance to send:</b> ${t} = ${gyr(last)}, ${fix((last - u) * hub, 3)} Gyr from now.</li>`
          : `<li><b>Last chance to send</b> passed ${fix((u - last) * hub, 3)} Gyr ago (${t} = ${gyr(last)}).</li>`,
    );
    const v = U.ad(u) * chi;
    rows.push(`<li><b>Receding at</b> ${fix(v, 3)} c${v > 1 ? ' — faster than light, which expansion allows' : ''}.</li>`);
    out.innerHTML = `<ul class="journey">${rows.join('')}</ul>
      <dl class="readout">
        <div><dt>event horizon now</dt><dd>${fix(U.a(u) * ehChi * sc.LGly, 4)} Gly <span class="eq">→ L = ${fix(sc.LGly, 4)} Gly</span></dd></div>
        <div><dt>comoving angle χ</dt><dd>${fix(chi, 4)} rad</dd></div>
      </dl>`;
    view.redraw();
  };
  store.on(update);
  update();
}
