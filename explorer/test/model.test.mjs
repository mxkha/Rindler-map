// node --test explorer/test
// Cross-checks model.js against the derivation and the numbers printed by verify/verify_derivation.py.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as M from '../js/model.js';

const close = (a, b, rel = 1e-4) => assert.ok(Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b)), `${a} vs ${b}`);
const US = [-3, -1.2, -0.3, 0.2, 0.9, 2.5, 3.8];

test('§15 numbers match the verification script', () => {
  const p = M.scales(67.4, '19');
  close(p.alpha, 6.5483e-10);
  close(p.L, 1.3725e26);
  close(p.LGly, 14.507);
  close(p.rhoLambda, 8.5329e-27);
  close(p.Lambda, 1.5926e-52);
  close(p.T, 2.6554e-30);
  const s = M.scales(73.04, '19');
  close(s.alpha, 7.0963e-10);
  close(s.T, 2.8776e-30);
  close(M.uFromOmegaKBound(0.002), 3.8, 1e-3);
  close(M.uFromOmegaKBound(0.004), 3.45, 2e-3);
});

test('(20) and (21) hold for every k', () => {
  for (const k of [1, 0, -1]) {
    for (const u of US) {
      // (20) / (alpha^2/c^2):  tanh^2 + k sech^2 = rho/rho_Lambda
      close(M.H(u) ** 2 + k / M.b(u) ** 2, M.rho(u, k), 1e-12);
      // (21): b''/b = alpha^2/c^2 = -(1/2)(rho + 3P)/rho_Lambda in these units
      close(-(M.rho(u, k) + 3 * M.P(u, k)) / 2, 1, 1e-12);
    }
  }
});

test('(29) is curvature-blind and (37)-(38) explain it', () => {
  for (const k of [1, 0, -1]) {
    for (const u of US) {
      close(M.P(u, k) + M.rho(u, k) / 3, -2 / 3, 1e-12);
      const px = M.P(u, k) + 1; // P minus P_Lambda (= -1)
      if (k !== 1) close(px / M.rhoX(u, k), M.W_X, 1e-12);
    }
  }
});

test('(40) and (41): energy conditions', () => {
  assert.ok(Math.abs(M.rho(M.K1_WEC_EDGE, -1)) < 1e-12);
  assert.ok(M.rho(0, -1) < 0 && M.rho(1, -1) > 0);
  for (const u of [0.1, 1, 3]) assert.ok(M.w(u, 0) < -1);
  for (const u of US) assert.equal(M.w(u, 1), -1);
});

test('(14)-(15): proper time is coordinate time only on H_L', () => {
  assert.equal(M.properTimeRate(1), 1);
  assert.equal(M.a5OverAlpha(1), 1);
  const [r, ct] = M.wedgePoint(2, 0.7);
  close(r * r - ct * ct, 4, 1e-12);
});

test('conformal time: light at 45 degrees, horizons', () => {
  for (const u of US) close(M.uOfTheta(M.theta(u)), u, 1e-9);
  // arrival/emission are inverse of each other
  const a = M.arrival(0.3, -0.5);
  const e = M.emission(0.3, a.u);
  close(e.u, -0.5, 1e-9);
  close(a.z, e.z, 1e-9);
  // last contact is exactly the event horizon condition
  close(M.eventHorizonChi(M.lastContact(0.4)), 0.4, 1e-9);
  // beyond chi = pi/2 contact is still possible, but only before the bounce
  assert.ok(M.lastContact(2) < 0);
  assert.equal(M.lastContact(Math.PI), null);
  assert.equal(M.arrival(M.eventHorizonChi(1) + 1e-6, 1), null);
  // proper distance to the event horizon tends to L = c/H_inf (the static-patch radius)
  close(M.properDistance(M.eventHorizonChi(12), 12), 1, 1e-6);
});

test('dS2 embedding: points and light rays stay on the hyperboloid', () => {
  const norm = ([t, x, y]) => -t * t + x * x + y * y;
  for (const u of [-1, 0, 0.8]) {
    for (const phi of [0, 1, 2.5]) {
      const p = M.dS2Point(u, phi);
      close(norm(p), 1, 1e-12);
      for (const v of M.dS2Rays(u, phi)) {
        assert.ok(Math.abs(norm(v)) < 1e-12, 'ray is null');
        for (const s of [0.5, 2]) close(norm(p.map((pi, i) => pi + s * v[i])), 1, 1e-12);
      }
    }
  }
});

test("(19'): alpha = c H0 sqrt(Omega_Lambda)", () => {
  const s = M.scales(67.4);
  close(s.alpha, 5.4351e-10);
  close(s.LGly, 17.479);
  close(s.HinfKms, 67.4 * Math.sqrt(0.6889), 1e-9);
});

test('§17: m = 0 reproduces the framework', () => {
  const U = M.massUniverse(0);
  assert.equal(U.branch, 'bounce');
  for (const u of [-2, 0, 1, 3]) {
    close(U.a(u), Math.cosh(u), 1e-6);
    close(U.T(u) + 10, Math.sinh(u) + 10, 1e-6);
    close(U.theta(u) + 10, M.theta(u) + 10, 1e-6);
  }
  close(U.thMax, Math.PI / 2, 1e-5);
});

test('§17 (53): bounce below m_c, Big Bang above', () => {
  const small = M.massUniverse(0.2);
  assert.equal(small.branch, 'bounce');
  // bounce radius: largest root of a^3 - a + m = 0, a little below L
  const ab = small.a(0);
  assert.ok(Math.abs(ab ** 3 - ab + 0.2) < 1e-9 && ab < 1);
  assert.equal(small.today, null);
  const big = M.massUniverse(2);
  assert.equal(big.branch, 'bang');
  assert.ok(big.a(1e-4) < 0.05);
});

test('§17 (52) and (55): Friedmann holds on the table; a5 vanishes at the switch and tends to 1', () => {
  const U = M.massUniverse(2);
  for (const u of [0.3, 1, 2.5]) {
    const a = U.a(u);
    close(U.ad(u) ** 2, a * a + 2 / a - 1, 1e-5); // table rows are linearly interpolated
    // numerical derivative of the tabulated a agrees with a' from (52)
    close((U.a(u + 0.02) - U.a(u - 0.02)) / 0.04, U.ad(u), 2e-3);
    // dT/du = sqrt(a^2 + m/a)  (50), (54)
    close((U.T(u + 0.02) - U.T(u - 0.02)) / 0.04, Math.sqrt(a * a + 2 / a), 2e-3);
  }
  assert.ok(Math.abs(U.a5(U.uAcc)) < 1e-3);
  assert.ok(U.a5(0.05) < 0 && U.a5(3) > 0);
  close(U.a5(5.9), 1, 1e-3);
});

test('§17 (56): late-time hug onto H_L shifted by delta', () => {
  for (const m of [0.5, 2, M.OUR_M]) {
    const U = M.massUniverse(m);
    const u = 5.5;
    const [x, t] = U.profile(u);
    close((t - U.delta) ** 2 - x * x, -1, 1e-3);
  }
  close(M.massUniverse(2).delta, 0.56002079, 1e-5);
});

test('§17 (57): our universe: age 13.83 Gyr, z_acc 0.64, H0 = H_inf/sqrt(Omega_L)', () => {
  const U = M.massUniverse(M.OUR_M);
  close(M.OUR_M, 2905.468, 1e-6);
  const s = M.scales(67.4);
  close(U.today * s.hubbleTimeGyr, 13.828, 1e-3);
  close(U.a(U.today), 18.5594, 1e-4);
  close(U.a(U.today) / U.aAcc - 1, 0.6387, 1e-3);
  close(U.H(U.today), M.H0_OVER_HINF, 1e-5);
});

test('light on any closed universe: framework functions agree, inverse pairs hold', () => {
  for (const [chi, u] of [[0.3, -0.5], [0.1, 2]]) {
    const a1 = M.arrival(chi, u);
    const a2 = M.arrivalIn(M.framework, chi, u);
    close(a1.u, a2.u, 1e-9);
  }
  const U = M.massUniverse(M.OUR_M);
  const now = U.today;
  const em = M.emissionIn(U, 0.02, now);
  close(M.arrivalIn(U, 0.02, em.u).u, now, 1e-6);
  assert.equal(M.arrivalIn(U, M.eventHorizonChiIn(U, now) + 1e-6, now), null);
  close(M.lastContactIn(U, 0.05) + 0, U.uOfTheta(U.thMax - 0.05), 1e-12);
});
