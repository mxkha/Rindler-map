import * as M from './model.js';
import { fix, redrawAll } from './plot.js';
import { mountCosmology } from './panels/cosmology.js';
import { mountHyperboloid } from './panels/hyperboloid.js';
import { mountLight } from './panels/light.js';
import { mountWedge } from './panels/wedge.js';

const NOW = M.uFromOmegaKBound(0.002); // §15: |Omega_k| < 0.002
const U_RANGE = [-4.5, 6];

const store = {
  state: { u: NOW, preset: 'planck', k: 1, xi: 1, chi: 0.03 },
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
  scales() {
    return M.scales(this.H0());
  },
};

// ---- global controls: time, H0 preset, curvature
const tau = document.getElementById('tau');
const tauOut = document.getElementById('tau-out');
tau.min = String(U_RANGE[0]);
tau.max = String(U_RANGE[1]);
tau.addEventListener('input', () => store.set({ u: Number(tau.value) }));
document.getElementById('now').addEventListener('click', () => store.set({ u: NOW }));
document.getElementById('bounce').addEventListener('click', () => store.set({ u: 0 }));

const play = document.getElementById('play');
let raf = 0;
let last = 0;
const step = (t) => {
  const dt = last ? (t - last) / 1000 : 0;
  last = t;
  let u = store.state.u + dt * 0.6;
  if (u > U_RANGE[1]) u = U_RANGE[0];
  store.set({ u });
  raf = requestAnimationFrame(step);
};
play.addEventListener('click', () => {
  const on = play.getAttribute('aria-pressed') !== 'true';
  play.setAttribute('aria-pressed', String(on));
  play.textContent = on ? 'Pause' : 'Play';
  if (on) {
    last = 0;
    raf = requestAnimationFrame(step);
  } else cancelAnimationFrame(raf);
});

for (const input of document.querySelectorAll('input[name=preset]')) {
  input.addEventListener('change', () => store.set({ preset: input.value }));
}
for (const input of document.querySelectorAll('input[name=k]')) {
  input.addEventListener('change', () => store.set({ k: Number(input.value) }));
}

const globals = document.getElementById('globals');
store.on(() => {
  const { u } = store.state;
  const sc = store.scales();
  tau.value = String(u);
  tauOut.innerHTML = `ατ/c = ${fix(u, 3)} &nbsp;·&nbsp; τ = ${fix(u * sc.hubbleTimeGyr, 4)} Gyr`;
  globals.innerHTML = `
    <div><dt>α = cH₀ <span class="eq">(19)</span></dt><dd>${fix(sc.alpha * 1e10, 4)} × 10⁻¹⁰ m/s²</dd></div>
    <div><dt>L = c/H₀ <span class="eq">(19)</span></dt><dd>${fix(sc.LGly, 4)} Gly</dd></div>
    <div><dt>Λ = 3/L² <span class="eq">(31)</span></dt><dd>${fix(sc.Lambda * 1e52, 4)} × 10⁻⁵² m⁻²</dd></div>
    <div><dt>T <span class="eq">(36)</span></dt><dd>${fix(sc.T * 1e30, 4)} × 10⁻³⁰ K</dd></div>`;
});

mountWedge(document.getElementById('wedge'), store);
mountHyperboloid(document.getElementById('hyperboloid'), store);
mountCosmology(document.getElementById('cosmology'), store);
mountLight(document.getElementById('light'), store);
store.set({});

// redraw canvases when the colour scheme changes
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
