// The derivation (derivation/rindler-to-flrw.md) as functions. Pure: no DOM.
//
// Everything is in the dimensionless time u = alpha*tau/c (= eta of eq. 4), and
// lengths in units of L = c^2/alpha. Under the identification (19), alpha = c*H0,
// so u = H0*tau and L = c/H0; SI values come from scales(H0).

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

/** SI scales for a Hubble constant in km/s/Mpc, via alpha = c*H0 (19). */
export function scales(H0kms) {
  const H0 = (H0kms * 1e3) / MPC;
  const L = C / H0;
  return {
    H0,
    alpha: C * H0, // (19)
    L, // (19)
    LGly: L / LY / 1e9,
    hubbleTimeGyr: 1 / H0 / GYR, // c/alpha: one unit of u, in Gyr
    rhoLambda: (3 * H0 * H0) / (8 * Math.PI * G), // (31)
    Lambda: 3 / (L * L), // (31)
    T: (HBAR * H0) / (2 * Math.PI * KB), // (36)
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
