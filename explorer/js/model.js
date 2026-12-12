// The derivation (derivation/rindler-to-flrw.md) as functions. Pure: no DOM.
//
// Everything is in the dimensionless time u = alpha*tau/c (= eta of eq. 4), and
// lengths in units of L = c^2/alpha, so alpha = c*H_inf, u = H_inf*tau and L = c/H_inf.
// SI values come from scales(H0, reading), with H_inf = H0 (19) or H0*sqrt(Omega_Lambda) (19').

export const C = 299792458; // m/s
export const G = 6.6743e-11; // m^3 kg^-1 s^-2
export const HBAR = 1.054571817e-34; // J s
export const KB = 1.380649e-23; // J/K
export const MPC = 3.0856775814913673e22; // m
export const LY = 9.4607304725808e15; // m
export const GYR = 3.15576e16; // s

export const PRESETS = {
  planck: { label: 'Planck 2018', H0: 67.4 },
  shoes: { label: 'SH0ES 2022', H0: 73.04 },
};

// §17: Planck-like densities for a slightly closed universe
export const OMEGA_L = 0.6889;
export const OMEGA_K = -0.002;

/** Which reading of alpha: (19) alpha = c H0, or (19') alpha = c H0 sqrt(Omega_Lambda). */
export const READINGS = { '19': 'α = cH₀  (19)', "19'": 'α = cH₀√Ω_Λ  (19′)' };

/** SI scales for a Hubble constant in km/s/Mpc, with alpha = c H_inf and H_inf from the chosen reading. */
export function scales(H0kms, reading = "19'") {
  const H0 = (H0kms * 1e3) / MPC;
  const Hinf = reading === '19' ? H0 : H0 * Math.sqrt(OMEGA_L); // (19) or (19')
  const L = C / Hinf;
  return {
    H0,
    Hinf,
    HinfKms: (Hinf * MPC) / 1e3,
    alpha: C * Hinf, // (19), (19')
    L,
    LGly: L / LY / 1e9,
    hubbleTimeGyr: 1 / Hinf / GYR, // c/alpha: one unit of u, in Gyr
    rhoLambda: (3 * Hinf * Hinf) / (8 * Math.PI * G), // (31)
    Lambda: 3 / (L * L), // (31)
    T: (HBAR * Hinf) / (2 * Math.PI * KB), // (36), (48)
  };
}

const sech2 = (u) => 1 / Math.cosh(u) ** 2;

// ---- §6-§9: the closed FLRW slice H_L
export const b = (u) => Math.cosh(u); // b / L            (12)
export const bDot = (u) => Math.sinh(u); // db/dtau / c   (16)
export const H = (u) => Math.tanh(u); // H / H_inf        (17)

// ---- §10-§11, §14: content for curvature k, in units of rho_Lambda = 3 alpha^2/(8 pi G c^2)
export const rho = (u, k) => 1 + (k - 1) * sech2(u); // rho / rho_Lambda                (24)
export const P = (u, k) => -(3 + (k - 1) * sech2(u)) / 3; // P / (rho_Lambda c^2)       (28)
export const w = (u, k) => P(u, k) / rho(u, k); //                                        (30)
export const rhoX = (u, k) => (k - 1) * sech2(u); // the w = -1/3 component / rho_Lambda (37)
export const W_X = -1 / 3; //                                                            (38)
export const K1_WEC_EDGE = Math.log(1 + Math.SQRT2); // |u| below this: rho < 0 for k=-1 (40)

// ---- §15: curvature today
export const omegaK = (u) => -1 / Math.sinh(u) ** 2; // (42)
/** Earliest u with |Omega_k| below a bound. */
export const uFromOmegaKBound = (bound) => Math.asinh(1 / Math.sqrt(bound));

// ---- §7: the 5D wedge; x = xi / L
export const properTimeRate = (x) => x; // dtau_p/dtau = alpha xi / c^2   (14)
export const a5OverAlpha = (x) => 1 / x; // a_5 = c^2/xi                  (15)
/** Point of the comoving worldline at (xi, u) in the (|X|, cT) half-plane, units of L. (4) */
export const wedgePoint = (x, u) => [x * Math.cosh(u), x * Math.sinh(u)];

// ---- Conformal time. With d(theta) = d(tau)/b, (13) becomes
//      b^2 (-d theta^2 + d chi^2 + sin^2 chi dOmega_2^2): light moves at 45 degrees in (chi, theta).
//      theta = gd(u) = atan(sinh u) runs over (-pi/2, pi/2).
export const theta = (u) => Math.atan(Math.sinh(u));
export const uOfTheta = (th) => Math.asinh(Math.tan(th));
const HALF_PI = Math.PI / 2;

/** Comoving angle chi of the observer's event horizon at time u (light sent now never gets farther). */
export const eventHorizonChi = (u) => HALF_PI - theta(u);
/** Comoving angle of the particle horizon (light received by now since tau -> -infinity), capped at the antipode. */
export const particleHorizonChi = (u) => Math.min(Math.PI, theta(u) + HALF_PI);
/** Proper distance (units of L) at time u to comoving angle chi. */
export const properDistance = (chi, u) => b(u) * chi;
/** Recession speed / c of comoving angle chi at time u: H * b * chi / c. */
export const recession = (chi, u) => Math.sinh(u) * chi;

/** Light emitted at (chi, uEmit) towards the observer at chi = 0. null if it never arrives. */
export function arrival(chi, uEmit) {
  const th = theta(uEmit) + chi;
  if (th >= HALF_PI) return null;
  const uArr = uOfTheta(th);
  return { u: uArr, z: b(uArr) / b(uEmit) - 1 };
}

/** Light the observer receives at uNow from comoving angle chi: when it left, with redshift. null if none yet. */
export function emission(chi, uNow) {
  const th = theta(uNow) - chi;
  if (th <= -HALF_PI) return null;
  const uEm = uOfTheta(th);
  return { u: uEm, z: b(uNow) / b(uEm) - 1 };
}

/** Last u at which a signal between chi = 0 and chi can still get through (either direction).
 *  null only at the antipode chi = pi, which light from tau -> -infinity reaches just at tau -> +infinity. */
export const lastContact = (chi) => (chi >= Math.PI ? null : uOfTheta(HALF_PI - chi));

// ---- Embedding of one dimension down: dS_2 in M^{1,2}, coordinates [cT, X, Y] / L
export const dS2Point = (u, phi) => [Math.sinh(u), Math.cosh(u) * Math.cos(phi), Math.cosh(u) * Math.sin(phi)];
/** The two light rays (rulings) leaving the point (u, phi): directions u_hat +- e_phi. */
export function dS2Rays(u, phi) {
  const uh = [Math.cosh(u), Math.sinh(u) * Math.cos(phi), Math.sinh(u) * Math.sin(phi)];
  const e = [0, -Math.sin(phi), Math.cos(phi)];
  return [
    uh.map((v, i) => v + e[i]),
    uh.map((v, i) => v - e[i]),
  ];
}

// =====================================================================================
// §17: the framework with mass. a'^2 = a^2 + m/a - 1 in units of L and c/alpha (52).

export const M_CRIT = 2 / (3 * Math.sqrt(3)); // (53)
/** m of the Planck-like closed universe of (57). */
export const OUR_M = (() => {
  const om = 1 - OMEGA_L - OMEGA_K;
  const a0 = Math.sqrt(OMEGA_L / Math.abs(OMEGA_K));
  return (om * a0 ** 3) / OMEGA_L;
})();
/** Today's measured rate in units of H_inf (57). */
export const H0_OVER_HINF = 1 / Math.sqrt(OMEGA_L);

const rk4 = (f, x, y, h) => {
  const k1 = f(x, y);
  const k2 = f(x + h / 2, y.map((v, i) => v + (h / 2) * k1[i]));
  const k3 = f(x + h / 2, y.map((v, i) => v + (h / 2) * k2[i]));
  const k4 = f(x + h, y.map((v, i) => v + h * k3[i]));
  return y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
};

/** Index i with xs[i] <= x < xs[i+1] in an increasing array (clamped). */
function bracket(xs, x) {
  let lo = 0;
  let hi = xs.length - 1;
  if (x <= xs[0]) return 0;
  if (x >= xs[hi]) return hi - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (xs[mid] <= x) lo = mid;
    else hi = mid;
  }
  return lo;
}
const lerp = (xs, ys, x) => {
  const i = bracket(xs, x);
  const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
  return ys[i] + t * (ys[i + 1] - ys[i]);
};

/** Tabulate the closed Lambda + dust universe with mass parameter m. */
function tabulate(m) {
  const g = (a) => a * a + m / a;
  const U = [];
  const A = [];
  const AD = [];
  const T = [];
  const TH = [];
  let branch;
  if (m > M_CRIT) {
    // Big Bang branch: integrate in s = ln a. Start deep in the dust era: a ~ (3 sqrt(m) u / 2)^(2/3), T ~ a.
    branch = 'bang';
    const a0 = 1e-5 * Math.cbrt(m);
    let y = [(2 / 3) * a0 ** 1.5 / Math.sqrt(m), a0, 2 * Math.sqrt(a0 / m)]; // u, T, theta
    const f = (s) => {
      const a = Math.exp(s);
      const r = Math.sqrt(g(a) - 1);
      return [a / r, (a * Math.sqrt(g(a))) / r, 1 / r];
    };
    const s1 = Math.log(3000);
    const ds = 0.004;
    for (let s = Math.log(a0); s <= s1; s += ds) {
      const a = Math.exp(s);
      U.push(y[0]);
      A.push(a);
      AD.push(Math.sqrt(g(a) - 1));
      T.push(y[1]);
      TH.push(y[2]);
      y = rk4(f, s, y, ds);
    }
  } else {
    // bounce branch (0 <= m < m_c): largest root of a^3 - a + m = 0, then integrate in u both ways
    branch = 'bounce';
    let ab = 1;
    for (let i = 0; i < 50; i++) ab -= (ab ** 3 - ab + m) / (3 * ab * ab - 1);
    const f = (u, [a, ad]) => [ad, a - m / (2 * a * a), Math.sqrt(g(a)), 1 / a];
    const du = 0.002;
    const fwd = [];
    let y = [ab, 0, 0, 0];
    for (let u = 0; u <= 8.001; u += du) {
      fwd.push([u, ...y]);
      y = rk4(f, u, y, du);
    }
    const rows = [...fwd.slice(1).reverse().map(([u, a, ad, t, th]) => [-u, a, -ad, -t, -th]), ...fwd];
    for (const [u, a, ad, t, th] of rows) {
      U.push(u);
      A.push(a);
      AD.push(ad);
      T.push(t);
      TH.push(th);
    }
  }
  return { branch, U, A, AD, T, TH };
}

const cache = new Map();

/** The closed universe with mass parameter m (52), as an object the panels can query. m = 0 is the framework. */
export function massUniverse(m) {
  const key = m.toPrecision(8);
  if (cache.has(key)) return cache.get(key);
  const { branch, U, A, AD, T, TH } = tabulate(m);
  const n = U.length - 1;
  const uEnd = U[n];
  const aEnd = A[n];
  const thMax = TH[n] + 1 / aEnd; // tail: integral of du/a with a ~ e^u
  const delta = T[n] - aEnd + 1 / (2 * aEnd); // (56): T - a -> delta - 1/(2a)
  const g = (a) => a * a + m / a;
  const inTable = (u) => u <= uEnd;
  const a = (u) => (inTable(u) ? lerp(U, A, Math.max(U[0], u)) : aEnd * Math.exp(u - uEnd));
  const self = {
    kind: 'mass',
    m,
    branch,
    uMin: branch === 'bang' ? 0 : U[0],
    uMax: 6,
    thMin: branch === 'bang' ? 0 : -thMax,
    thMax,
    delta,
    a,
    ad: (u) => (inTable(u) ? lerp(U, AD, Math.max(U[0], u)) : Math.sqrt(g(a(u)) - 1)),
    T: (u) => (inTable(u) ? lerp(U, T, Math.max(U[0], u)) : a(u) + delta - 1 / (2 * a(u))),
    theta: (u) => (inTable(u) ? lerp(U, TH, Math.max(U[0], u)) : thMax - 1 / a(u)),
    uOfTheta(th) {
      if (th >= TH[n]) return uEnd + Math.log(1 / (thMax - th) / aEnd);
      return lerp(TH, U, th);
    },
    H: (u) => self.ad(u) / a(u), // H / H_inf
    a5: (u) => (a(u) - m / (2 * a(u) ** 2)) / Math.sqrt(g(a(u))), // signed, units alpha (55)
    rhoM: (u) => m / a(u) ** 3, // rho_m / rho_Lambda
    matterShare: (u) => m / a(u) ** 3 / (1 + m / a(u) ** 3), // rho_m / (rho_m + rho_Lambda)
    profile: (u) => [a(u), self.T(u)], // (|X|, cT) / L, eq (50)
  };
  // Omega_m = (8 pi G/3) rho_m / H^2 = (m/a^3) / (H/H_inf)^2
  self.omegaM = (u) => m / a(u) ** 3 / self.H(u) ** 2;
  // today: H falls to the measured H0 (57); only the Big Bang branch ever expands that fast
  self.today = null;
  if (branch === 'bang') {
    for (let i = 0; i < n; i++) {
      if (AD[i] / A[i] <= H0_OVER_HINF) {
        const h0 = AD[i - 1] / A[i - 1];
        const h1 = AD[i] / A[i];
        self.today = U[i - 1] + ((h0 - H0_OVER_HINF) / (h0 - h1)) * (U[i] - U[i - 1]);
        break;
      }
    }
  }
  // the switch from slowing down to speeding up: a = (m/2)^(1/3), where a_5 = 0 (55)
  const aAcc = Math.cbrt(m / 2);
  self.aAcc = branch === 'bang' ? aAcc : null;
  self.uAcc = branch === 'bang' ? lerp(A, U, aAcc) : null;
  cache.set(key, self);
  return self;
}

/** The framework itself in the same interface. */
export const framework = {
  kind: 'framework',
  m: 0,
  branch: 'framework',
  uMin: -4.5,
  uMax: 6,
  thMin: -Math.PI / 2,
  thMax: Math.PI / 2,
  delta: 0,
  a: b,
  ad: bDot,
  T: Math.sinh,
  theta,
  uOfTheta,
  H,
  a5: () => 1,
  rhoM: () => 0,
  matterShare: () => 0,
  omegaM: () => 0,
  profile: (u) => [Math.cosh(u), Math.sinh(u)],
  today: uFromOmegaKBound(0.002),
  aAcc: null,
  uAcc: null,
};

// ---- light on any closed universe: conformal time theta = integral of du/a; light moves at 45 degrees in (chi, theta)
export function emissionIn(Uv, chi, uNow) {
  const th = Uv.theta(uNow) - chi;
  if (th <= Uv.thMin) return null;
  const uE = Uv.uOfTheta(th);
  return { u: uE, z: Uv.a(uNow) / Uv.a(uE) - 1 };
}
export function arrivalIn(Uv, chi, uEmit) {
  const th = Uv.theta(uEmit) + chi;
  if (th >= Uv.thMax) return null;
  const uA = Uv.uOfTheta(th);
  return { u: uA, z: Uv.a(uA) / Uv.a(uEmit) - 1 };
}
export const lastContactIn = (Uv, chi) => (Uv.thMax - chi <= Uv.thMin ? null : Uv.uOfTheta(Uv.thMax - chi));
export const eventHorizonChiIn = (Uv, u) => Uv.thMax - Uv.theta(u);
