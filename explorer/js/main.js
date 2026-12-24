import * as M from './model.js';
import { fix, redrawAll, sci } from './plot.js';
import { mountCompare } from './panels/compare.js';
import { mountCosmology } from './panels/cosmology.js';
import { mountHyperboloid } from './panels/hyperboloid.js';
import { mountLight } from './panels/light.js';
import { mountWedge } from './panels/wedge.js';

const MASS_PRESETS = [
  { id: 'none', label: 'No mass', m: 0 },
  { id: 'little', label: 'A little: still bounces', m: 0.2 },
  { id: 'linger', label: 'Just past m_c: lingers', m: 0.4 },
  { id: 'bang', label: 'Enough for a Big Bang', m: 2 },
  { id: 'ours', label: 'Our universe', m: M.OUR_M },
];
const LOG_M = [-2, 4]; // slider range for log10 m

const store = {
  state: { u: M.framework.today, preset: 'planck', reading: "19'", k: 1, xi: 1, chi: 0.03, mode: 'framework', m: M.OUR_M },
  listeners: [],
  on(f) {
    this.listeners.push(f);
  },
  set(patch) {
    Object.assign(this.state, patch);
    this.listeners.forEach((f) => f(this.state));
  },
  H0() {
    return M.PRESETS[this.state.preset].H0;
  },
  /** The mass model always reads alpha as c H_inf (19'), as §17 does. */
  reading() {
    return this.state.mode === 'mass' ? "19'" : this.state.reading;
  },
  scales() {
    return M.scales(this.H0(), this.reading());
  },
  /** The universe the panels follow. */
  universe() {
    return this.state.mode === 'mass' ? M.massUniverse(this.state.m) : M.framework;
  },
  mass() {
    return M.massUniverse(this.state.m);
  },
};

// ---- universe switch and mass controls
const massBox = document.getElementById('mass-controls');
const mSlider = document.getElementById('m');
const mOut = document.getElementById('m-out');
mSlider.min = String(LOG_M[0]);
mSlider.max = String(LOG_M[1]);
const presetRow = document.getElementById('mass-presets');
for (const p of MASS_PRESETS) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = p.label;
  btn.dataset.m = String(p.m);
  btn.addEventListener('click', () => setMass(p.m));
  presetRow.append(btn);
}
function setMass(m) {
  // keep away from the critical mass itself, where the universe neither bounces nor begins (Einstein static)
  if (Math.abs(m / M.M_CRIT - 1) < 0.01) m = M.M_CRIT * (m < M.M_CRIT ? 0.99 : 1.01);
  const U = M.massUniverse(m);
  store.set({ m, u: U.today ?? Math.max(U.uMin, 1) });
}
mSlider.addEventListener('input', () => setMass(10 ** Number(mSlider.value)));

for (const input of document.querySelectorAll('input[name=mode]')) {
  input.addEventListener('change', () => {
    const mode = input.value;
    const U = mode === 'mass' ? M.massUniverse(store.state.m) : M.framework;
    store.set({ mode, u: U.today ?? Math.max(U.uMin, 1) });
  });
}

// ---- global controls: time, H0 preset, reading of alpha
const tau = document.getElementById('tau');
const tauOut = document.getElementById('tau-out');
tau.addEventListener('input', () => store.set({ u: Number(tau.value) }));
document.getElementById('now').addEventListener('click', () => {
  const t = store.universe().today;
  if (t !== null) store.set({ u: t });
});
const startBtn = document.getElementById('bounce');
startBtn.addEventListener('click', () => store.set({ u: store.universe().branch === 'bang' ? 0.002 : 0 }));

for (const input of document.querySelectorAll('input[name=preset]')) {
  input.addEventListener('change', () => store.set({ preset: input.value }));
}
for (const input of document.querySelectorAll('input[name=reading]')) {
  input.addEventListener('change', () => store.set({ reading: input.value }));
}
for (const input of document.querySelectorAll('input[name=k]')) {
  input.addEventListener('change', () => store.set({ k: Number(input.value) }));
}

const tau2 = document.getElementById('tau2');
const tau2Out = document.getElementById('tau2-out');
tau2.addEventListener('input', () => store.set({ u: Number(tau2.value) }));
document.getElementById('now2').addEventListener('click', () => document.getElementById('now').click());

const globals = document.getElementById('globals');
store.on(() => {
  const { u, mode, m } = store.state;
  const U = store.universe();
  const sc = store.scales();
  const mass = mode === 'mass';
  document.body.dataset.mode = mode;
  massBox.hidden = !mass;
  for (const r of document.querySelectorAll('input[name=reading]')) {
    r.disabled = mass;
    r.checked = r.value === store.reading();
  }
  tau.min = String(U.uMin);
  tau.max = String(U.uMax);
  tau.step = '0.002';
  tau.value = String(u);
  const since = U.branch === 'bang' ? 'since the Big Bang' : 'from the bounce';
  tauOut.innerHTML = `αt/c = ${fix(u, 3)} &nbsp;·&nbsp; ${fix(u * sc.hubbleTimeGyr, 4)} Gyr ${since}`;
  startBtn.textContent = U.branch === 'bang' ? 'Big Bang' : 'Bounce';
  tau2.min = tau.min;
  tau2.max = tau.max;
  tau2.value = String(u);
  tau2Out.textContent = `${fix(u * sc.hubbleTimeGyr, 4)} Gyr ${since}`;
  document.getElementById('now2').disabled = U.today === null;
  document.getElementById('now').disabled = U.today === null;
  if (mass) {
    mSlider.value = String(m > 0 ? Math.log10(m) : LOG_M[0]);
    const mTot = 2 * Math.PI ** 2 * m * sc.rhoLambda * sc.L ** 3;
    mOut.innerHTML = `m = ${m === 0 ? '0' : sci(m)} &nbsp;·&nbsp; ${
      U.branch === 'bang' ? 'Big Bang' : 'bounce'
    } &nbsp;·&nbsp; total mass ${m === 0 ? '0' : `${sci(mTot)} kg`} <span class="eq">(52)–(53)</span>`;
    for (const b of presetRow.children) b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.m) - m) < 1e-9));
  }
  globals.innerHTML = `
    <div><dt>α = cH∞ <span class="eq">${store.reading() === '19' ? '(19)' : '(19′)'}</span></dt><dd>${fix(sc.alpha * 1e10, 4)} × 10⁻¹⁰ m/s²</dd></div>
    <div><dt>L = c/H∞</dt><dd>${fix(sc.LGly, 4)} Gly</dd></div>
    <div><dt>H∞</dt><dd>${fix(sc.HinfKms, 4)} km/s/Mpc</dd></div>
    <div><dt>T = ħα/2πck<sub>B</sub> <span class="eq">(48)</span></dt><dd>${fix(sc.T * 1e30, 4)} × 10⁻³⁰ K</dd></div>`;
});

mountWedge(document.getElementById('wedge'), store);
const hyper = mountHyperboloid(document.getElementById('hyperboloid'), store);
mountCosmology(document.getElementById('cosmology'), store);
mountLight(document.getElementById('light'), store);
mountCompare(document.getElementById('compare'), store);
store.set({});

// ---- autopilot: everything moves on its own until you take hold of it
// Time loops through the whole history, xi breathes, the galaxy drifts near and far, the mass sweeps through m_c
// (mass mode), and the hyperboloid turns and flashes. Touching time or the surface pauses that motion for a few
// seconds; setting xi, the galaxy or the mass yourself holds that value until Auto is pressed again.
const autoBtns = [document.getElementById('auto'), document.getElementById('auto2')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const auto = { on: !reduced, t: 0, holdTime: 0, holdYaw: 0, held: new Set() };
const TIME_PAUSE = 8; // seconds
const YAW_PAUSE = 6;
const M_STEP = 0.02; // log10 m quantum, so each mass universe is tabulated once

function showAuto() {
  for (const b of autoBtns) {
    b.setAttribute('aria-pressed', String(auto.on));
    const n = auto.held.size + (auto.holdTime > auto.t ? 1 : 0);
    b.textContent = auto.on ? (n ? 'Auto (partly)' : 'Auto: on') : 'Auto: off';
  }
}
for (const b of autoBtns) {
  b.addEventListener('click', () => {
    // pressing Auto while something is held hands everything back; otherwise it toggles
    if (auto.on && (auto.held.size || auto.holdTime > auto.t)) {
      auto.held.clear();
      auto.holdTime = auto.holdYaw = 0;
    } else auto.on = !auto.on;
    showAuto();
  });
}
const pauseTime = () => {
  auto.holdTime = auto.t + TIME_PAUSE;
  showAuto();
};
const hold = (key) => () => {
  auto.held.add(key);
  showAuto();
};
for (const id of ['tau', 'tau2']) document.getElementById(id).addEventListener('input', pauseTime);
for (const id of ['now', 'now2', 'bounce']) document.getElementById(id).addEventListener('click', pauseTime);
document.querySelector('#wedge input[name=xi]').addEventListener('input', hold('xi'));
document.querySelector('#light input[name=dist]').addEventListener('change', hold('chi'));
document.querySelector('#light canvas').addEventListener('click', hold('chi'));
mSlider.addEventListener('input', hold('m'));
presetRow.addEventListener('click', hold('m'));
hyper.canvas.addEventListener('pointerdown', () => (auto.holdYaw = auto.t + YAW_PAUSE));
hyper.canvas.addEventListener('keydown', () => (auto.holdYaw = auto.t + YAW_PAUSE));

let lastFrame = 0;
function tick(now) {
  requestAnimationFrame(tick);
  if (!auto.on) {
    lastFrame = 0;
    return;
  }
  if (lastFrame && now - lastFrame < 30) return; // about 30 frames a second is plenty
  const dt = lastFrame ? Math.min(0.1, (now - lastFrame) / 1000) : 0;
  lastFrame = now;
  const e = (auto.t += dt);
  const st = store.state;
  const patch = {};

  if (st.mode === 'mass' && !auto.held.has('m')) {
    const lm = Math.round((1.2 + 2.3 * Math.sin((2 * Math.PI * e) / 40)) / M_STEP) * M_STEP;
    let m = 10 ** lm;
    if (Math.abs(m / M.M_CRIT - 1) < 0.01) m = M.M_CRIT * (m < M.M_CRIT ? 0.99 : 1.01);
    if (m !== st.m) patch.m = m;
  }
  const U = st.mode === 'mass' ? M.massUniverse(patch.m ?? st.m) : M.framework;
  let u = Math.min(U.uMax, Math.max(U.uMin, st.u));
  if (auto.holdTime <= e) {
    u += dt * 0.6;
    if (u >= U.uMax) u = U.uMin;
  }
  if (u !== st.u) patch.u = u;
  if (!auto.held.has('xi')) patch.xi = Math.round((1.75 + 1.25 * Math.sin((2 * Math.PI * e) / 16)) * 1000) / 1000;
  if (!auto.held.has('chi')) {
    // proper distance now swings between 1 and 40 Gly on a log scale
    const D = 10 ** (0.801 - 0.801 * Math.cos((2 * Math.PI * e) / 22));
    patch.chi = Math.min(Math.PI, D / (store.scales().LGly * U.a(u)));
  }
  hyper.auto(dt, auto.holdYaw <= e);
  store.set(patch);
  if (auto.holdTime && auto.holdTime <= e) {
    auto.holdTime = 0;
    showAuto();
  }
}
showAuto();
requestAnimationFrame(tick);

// colour scheme
const themeBtn = document.getElementById('theme');
themeBtn.addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {}
  redrawAll();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redrawAll);
