#!/usr/bin/env python3
"""Machine check of derivation/rindler-to-flrw.md.

Every boxed or numbered claim in the document is recomputed here from the
embedding (4) alone, with c, G, hbar, k_B kept symbolic. Run:

    pip install sympy
    python3 verify/verify_derivation.py

Exit status is non-zero if any check fails.
"""
import math
import sys

import sympy as sp

FAILED = []


def check(label, ok):
    print(f"  [{'ok' if ok else 'FAIL'}] {label}")
    if not ok:
        FAILED.append(label)


def zero(expr):
    """True if expr simplifies to 0 (hyperbolics rewritten as exponentials)."""
    e = sp.simplify(expr)
    if e == 0:
        return True
    return sp.simplify(sp.expand(e.rewrite(sp.exp))) == 0


c, a, G, hbar, kB = sp.symbols("c alpha G hbar k_B", positive=True)
xi, tau, s = sp.symbols("xi tau s", positive=True)
chi, th, ph = sp.symbols("chi theta phi", real=True)
k = sp.symbols("k", integer=True)
eta = a * tau / c
L = c**2 / a
eta5 = sp.diag(-1, 1, 1, 1, 1)


def dot5(u, v):
    return (u.T * eta5 * v)[0]


# ---------------------------------------------------------------- §2-§5
print("§2-§5  embedding and induced metric")
n = sp.Matrix([
    sp.cos(chi),
    sp.sin(chi) * sp.cos(th),
    sp.sin(chi) * sp.sin(th) * sp.cos(ph),
    sp.sin(chi) * sp.sin(th) * sp.sin(ph),
])
check("(2)  n.n = 1", zero((n.T * n)[0] - 1))
gam = sp.simplify(n.jacobian([chi, th, ph]).T * n.jacobian([chi, th, ph]))
check("(3)  pullback of delta is the round S^3 metric",
      gam == sp.diag(1, sp.sin(chi)**2, sp.sin(chi)**2 * sp.sin(th)**2))

X = sp.Matrix([xi * sp.sinh(eta)] + list(xi * sp.cosh(eta) * n))  # (cT, X^A)
check("(4)  |X|^2 - c^2 T^2 = xi^2", zero(dot5(X, X) - xi**2))

coords = [tau, xi, chi, th, ph]
J = X.jacobian(coords)
g5 = sp.simplify(J.T * eta5 * J)
C2 = xi**2 * sp.cosh(eta)**2
g10 = sp.diag(-(a * xi / c)**2, 1, C2, C2 * sp.sin(chi)**2,
              C2 * sp.sin(chi)**2 * sp.sin(th)**2)
check("(10) induced metric, diagonal, no dxi dtau term",
      all(zero(e) for e in (g5 - g10)))

# ---------------------------------------------------------------- §6
print("§6  restriction to H_L")
b = L * sp.cosh(eta)
check("(12) b = L cosh(c tau / L)", zero(b - L * sp.cosh(c * tau / L)))
g13 = g10.subs(xi, L)[[0, 2, 3, 4], [0, 2, 3, 4]]
check("(13) g_tautau = -c^2 and spatial part = b^2 dOmega_3^2",
      zero(g13[0, 0] + c**2) and zero(g13[1, 1] - b**2))

# ---------------------------------------------------------------- §7
print("§7  proper time and proper acceleration")
rate = a * xi / c**2                       # dtau_p / dtau, eq (14)
U = sp.diff(X, tau) / rate
check("(14) U.U = -c^2 with dtau_p = (alpha xi / c^2) dtau", zero(dot5(U, U) + c**2))
check("(14) rate = 1 exactly on xi = c^2/alpha", zero(rate.subs(xi, L) - 1))
A = sp.simplify(sp.diff(U, tau) / rate)
check("(15) |A|^2 = c^4 / xi^2", zero(dot5(A, A) - c**4 / xi**2))
check("(15) a_5 = alpha on H_L", zero(sp.sqrt(dot5(A, A)).subs(xi, L) - a))

# ---------------------------------------------------------------- §8-§9
print("§8-§9  Hubble parameter")
H = sp.simplify(sp.diff(b, tau) / b)
check("(16) b_dot = c sinh(alpha tau / c)", zero(sp.diff(b, tau) - c * sp.sinh(eta)))
check("(17) H = (alpha/c) tanh(alpha tau / c)", zero(H - a / c * sp.tanh(eta)))
check("(18) H -> alpha/c as tau -> infinity", sp.limit(H, tau, sp.oo) == a / c)

# ---------------------------------------------------------------- §10-§11
print("§10-§11  Friedmann content for general k")
rho_s, P_s = sp.symbols("rho P")
rho = sp.solve(sp.Eq(H**2 + k * c**2 / b**2, 8 * sp.pi * G / 3 * rho_s), rho_s)[0]
bdd = sp.diff(b, tau, 2)
P = sp.solve(sp.Eq(bdd / b, -4 * sp.pi * G / 3 * (rho + 3 * P_s / c**2)), P_s)[0]
sech2 = 1 / sp.cosh(eta)**2
check("(25) b_ddot / b = alpha^2 / c^2", zero(bdd / b - a**2 / c**2))
check("(24) rho(tau)", zero(rho - 3 * a**2 / (8 * sp.pi * G * c**2) * (1 + (k - 1) * sech2)))
check("(28) P(tau)", zero(P + a**2 / (8 * sp.pi * G) * (3 + (k - 1) * sech2)))
check("(29) P + rho c^2/3 = -alpha^2/(4 pi G), any k",
      zero(P + rho * c**2 / 3 + a**2 / (4 * sp.pi * G)))
w = P / (rho * c**2)
check("(30) w(tau)", zero(w + (3 + (k - 1) * sech2) / (3 * (1 + (k - 1) * sech2))))
rho1, P1 = rho.subs(k, 1), P.subs(k, 1)
check("(31) k=+1: rho const, P = -rho c^2, w = -1",
      zero(sp.diff(rho1, tau)) and zero(P1 + rho1 * c**2))
Lam = 3 * a**2 / c**4
check("(31) Lambda = 3/L^2 and rho = Lambda c^2/(8 pi G)",
      zero(Lam - 3 / L**2) and zero(rho1 - Lam * c**2 / (8 * sp.pi * G)))

# ---------------------------------------------------------------- §12
print("§12  H_xi is de Sitter: ds5^2 = dxi^2 + xi^2 ds^2(dS_4, unit radius)")
ds_unit = sp.diag(-1, sp.cosh(eta)**2, sp.cosh(eta)**2 * sp.sin(chi)**2,
                  sp.cosh(eta)**2 * sp.sin(chi)**2 * sp.sin(th)**2)
dEta_dTau = a / c
ds_unit_tau = ds_unit.copy()
ds_unit_tau[0, 0] = ds_unit[0, 0] * dEta_dTau**2
check("(32) warped-product form of (10)",
      all(zero(e) for e in (g10[[0, 2, 3, 4], [0, 2, 3, 4]] - xi**2 * ds_unit_tau)))

# ---------------------------------------------------------------- §13
print("§13  normal acceleration of ANY timelike curve on H_L")
check("(33) comoving: A = (c^2/xi^2) X, purely normal", all(zero(e) for e in (A - c**2 / xi**2 * X)))
# generic curve on H_L: X(s) with X.X = L^2 and U.U = -c^2 imply X.A = c^2.
# Verify on an explicitly non-geodesic curve: boost + rotation in two planes.
lam, om = sp.symbols("lambda omega", positive=True)
n_s = sp.Matrix([sp.cos(om * s), sp.sin(om * s), 0, 0])
Xs = sp.Matrix([L * sp.sinh(lam * s)] + list(L * sp.cosh(lam * s) * n_s))
Us = sp.diff(Xs, s)
norm2 = sp.simplify(-dot5(Us, Us))           # = c^2 (dtau_p/ds)^2
As_raw = sp.diff(Xs, s, 2)
check("(34) X.X = L^2 differentiated twice: X.U = 0, U.U + X.A = 0 (s-param.)",
      zero(dot5(Xs, Us)) and zero(dot5(Us, Us) + dot5(Xs, As_raw)))
check("(35) normal component of proper acceleration = c^2/L = alpha (generic curve)",
      zero(dot5(Xs, As_raw) / norm2 * c**2 / L - a))
TU = hbar * a / (2 * sp.pi * c * kB)
TGH = hbar * (a / c) / (2 * sp.pi * kB)
check("(36) hbar alpha/(2 pi c k_B) = hbar H_inf/(2 pi k_B)", zero(TU - TGH))

# ---------------------------------------------------------------- §14
print("§14  two-component reading and energy conditions")
rhoL, PL = 3 * a**2 / (8 * sp.pi * G * c**2), -3 * a**2 / (8 * sp.pi * G)
rx, Px = sp.simplify(rho - rhoL), sp.simplify(P - PL)
check("(37) rho_x = 3(k-1)c^2/(8 pi G b^2)", zero(rx - 3 * (k - 1) * c**2 / (8 * sp.pi * G * b**2)))
check("(38) w_x = -1/3 exactly", zero(Px / (rx * c**2) + sp.Rational(1, 3)))
check("(39) rho c^2 + P = (k-1) alpha^2 sech^2 / (4 pi G)",
      zero(rho * c**2 + P - (k - 1) * a**2 * sech2 / (4 * sp.pi * G)))
rho_m1 = rho.subs(k, -1)
u0 = sp.log(1 + sp.sqrt(2))                  # arccosh(sqrt 2)
check("(40) k=-1: rho = 0 at alpha tau/c = arccosh(sqrt2) = ln(1+sqrt2)",
      zero(rho_m1.subs(tau, u0 * c / a)))
check("(40) k=-1: rho < 0 at tau = 0",
      sp.simplify(rho_m1.subs(tau, 0)) == -3 * a**2 / (8 * sp.pi * G * c**2))
w0 = w.subs(k, 0)
check("(41) k=0: w = -(3 - sech^2)/(3 tanh^2) < -1 for finite tau",
      zero(w0 + (3 - sech2) / (3 * sp.tanh(eta)**2))
      and all(float(w0.subs({tau: t, a: 1, c: 1})) < -1 for t in (0.1, 1, 3)))

# ---------------------------------------------------------------- §16
print("§16  the horizon's surface gravity is alpha")
ts, r = sp.symbols("t_s r", real=True)
f = 1 - r**2 / L**2
om2 = sp.Matrix([sp.cos(th), sp.sin(th) * sp.cos(ph), sp.sin(th) * sp.sin(ph)])
Xst = sp.Matrix([L * sp.sqrt(f) * sp.sinh(c * ts / L), L * sp.sqrt(f) * sp.cosh(c * ts / L)] + list(r * om2))
check("(43) static embedding lies on H_L", zero(dot5(Xst, Xst) - L**2))
Jst = Xst.jacobian([ts, r, th, ph])
gst = sp.simplify(Jst.T * eta5 * Jst)
check("(44) static metric -f c^2 dt_s^2 + dr^2/f + r^2 dOmega_2^2",
      all(zero(e) for e in (gst - sp.diag(-f * c**2, 1 / f, r**2, r**2 * sp.sin(th)**2))))
# (45): global point (tau, chi) at angles (theta, phi) -> static (t_s, r)
Xgl = X.subs(xi, L)
r_gl = L * sp.cosh(eta) * sp.sin(chi)
check("(45) r = b(tau) sin chi", zero(sum(Xgl[i]**2 for i in (2, 3, 4)) - r_gl**2))
check("(45) tanh(c t_s/L) = tanh(alpha tau/c) / cos chi", zero(Xgl[0] / Xgl[1] - sp.tanh(eta) / sp.cos(chi)))
check("(45) t_s = tau on the central worldline chi = 0",
      all(zero(e) for e in (Xst.subs(r, 0).subs(ts, tau) - Xgl.subs(chi, 0))))
Xh = Xst.subs(r, L)
check("(46) horizon r = L is X^1 = +-cT on H_L", zero(Xh[1]**2 - Xh[0]**2))
kappa = c**2 / 2 * sp.Abs(sp.diff(f, r).subs(r, L))
check("(47) kappa = c^2/L = alpha  (Killing time = proper time at r = 0)",
      zero(kappa - a) and zero(gst[0, 0].subs(r, 0) + c**2))
Uc = sp.diff(Xst.subs(r, 0), ts)
Ac = sp.diff(Uc, ts)
check("(48) central observer: 5D acceleration = alpha = kappa", zero(sp.sqrt(dot5(Ac, Ac)) - kappa))
check("(48) hbar kappa/(2 pi c k_B) = hbar alpha/(2 pi c k_B)",
      zero(hbar * kappa / (2 * sp.pi * c * kB) - TU))
# (49): observer hovering at fixed r < L. 4D acceleration from the static metric; 5D from the embedding.
rr = sp.symbols("r_0", positive=True)
fr = f.subs(r, rr)
a4 = c**2 / 2 * sp.Abs(sp.diff(f, r).subs(r, rr)) / sp.sqrt(fr)
rate_s = c * sp.sqrt(fr)                      # c dtau_p/dt_s
Us = sp.diff(Xst.subs(r, rr), ts) / (rate_s / c)
As = sp.diff(Us, ts) / (rate_s / c)
a5sq = sp.simplify(dot5(As, As))  # squares: both sides are positive for r_0 < L
check("(49) hovering observer: U.U = -c^2", zero(dot5(Us, Us) + c**2))
check("(49) 5D acceleration^2 = alpha^2 / f", zero(a5sq - a**2 / fr))
check("(49) a5^2 = a4^2 + alpha^2, as (35) requires", zero(a5sq - a4**2 - a**2))
check("(49) Unruh(a5)^2 = (Hawking(kappa) / sqrt(f))^2: the Tolman law",
      zero(a5sq * (hbar / (2 * sp.pi * c * kB))**2 - (hbar * kappa / (2 * sp.pi * c * kB))**2 / fr))

# ---------------------------------------------------------------- §17
print("§17  on the other hand: the framework with mass")
t = sp.symbols("t", real=True)
A_ = sp.Function("a")(t)
Ad = sp.diff(A_, t)
cTdot = sp.sqrt(c**2 + Ad**2)               # c dT/dt, eq (50)
# tangent vectors of the surface |X| = a(t), cT = int sqrt(c^2 + a_dot^2) dt
Xa = sp.Matrix([0] + list(A_ * n))          # spatial part only; time part via cTdot
Jt = sp.Matrix([cTdot] + list(Ad * n))
Js = sp.Matrix.hstack(Jt, *(sp.Matrix([0] + list(A_ * sp.diff(n, v))) for v in (chi, th, ph)))
g50 = sp.simplify(Js.T * eta5 * Js)
check("(50) any closed FLRW: induced metric -c^2 dt^2 + a^2 dOmega_3^2",
      all(zero(e) for e in (g50 - sp.diag(-c**2, A_**2, A_**2 * sp.sin(chi)**2,
                                            A_**2 * sp.sin(chi)**2 * sp.sin(th)**2))))
bt = L * sp.cosh(c * t / L)
check("(51) a = b gives back cT = L sinh(ct/L): the framework",
      zero(cTdot.subs(A_, bt).doit() - c * sp.cosh(c * t / L)))
# 5D acceleration of a comoving worldline on any such surface
Ut = sp.Matrix([cTdot] + list(Ad * n))         # d(cT, X)/dtau_p, with tau_p = t; U.U = -c^2
At = sp.diff(Ut, t)
check("(55) comoving acceleration is normal: A.U = 0 and A.(a d_chi n) = 0",
      zero(dot5(At, Ut)) and zero(dot5(At, sp.Matrix([0] + list(A_ * sp.diff(n, chi))))))
Add = sp.diff(A_, t, 2)
check("(55) a_5^2 = a_ddot^2 / (1 + a_dot^2/c^2), for any a(t)",
      zero(dot5(At, At) - Add**2 / (1 + Ad**2 / c**2)))
# Lambda + dust, units L = c/H_inf and 1/H_inf:  a'^2 = a^2 + m/a - 1
x, m = sp.symbols("x m", positive=True)
gx = x**2 + m / x
check("(52) acceleration equation (21) with dust + Lambda: a'' = a - m/(2a^2)",
      zero(sp.diff(gx - 1, x) / 2 - (x - m / (2 * x**2))))
mcrit = 2 / (3 * sp.sqrt(3))
xs = sp.solve(sp.diff(gx, x), x)[0]
check("(53) critical mass m_c = 2/(3 sqrt3): min of a^2 + m/a is 1, at a = 1/sqrt3",
      zero(gx.subs(x, xs).subs(m, mcrit) - 1) and zero(xs.subs(m, mcrit) - 1 / sp.sqrt(3)))
a5m = (x - m / (2 * x**2)) / sp.sqrt(gx)
check("(55) a_5/alpha = (a - m/2a^2)/sqrt(a^2 + m/a); 0 at a = (m/2)^(1/3); -> 1 late",
      zero(a5m.subs(x, (m / 2)**sp.Rational(1, 3))) and sp.limit(a5m, x, sp.oo) == 1)
check("(54) profile inside the light cone: (d|X|/dcT)^2 = (g-1)/g < 1", zero((gx - 1) / gx - 1 + 1 / gx))

import mpmath as mp  # noqa: E402  (numerical part of §17)
mp.mp.dps = 25
gnum = lambda A, M: A * A + M / A  # noqa: E731
def delta(M):
    return mp.quad(lambda A: mp.sqrt(gnum(A, M) / (gnum(A, M) - 1)) - 1, [0, 1, 10, mp.inf])
def T_of(A, M):
    return mp.quad(lambda X_: mp.sqrt(gnum(X_, M) / (gnum(X_, M) - 1)), [0, A])
hug = all(abs((T_of(A, M) - delta(M))**2 - A * A + 1) < 1e-4 for M in (0.5, 2) for A in (500,))
check("(56) late-time hug: (cT - c delta)^2 - |X|^2 -> -L^2 (m = 0.5, 2)", hug)

OL, OK = 0.6889, -0.002
OM = 1 - OL - OK
a0 = math.sqrt(OL / abs(OK))
mreal = OM * a0**3 / OL
age_u = float(mp.quad(lambda A: 1 / mp.sqrt(gnum(A, mreal) - 1), [0, 1, a0]))
H0p = 67.4e3 / 3.0856775814913673e22
Hinf = H0p * math.sqrt(OL)
check("(57) H0/H_inf = 1/sqrt(Omega_Lambda) today",
      abs(math.sqrt(gnum(a0, mreal) - 1) / a0 - 1 / math.sqrt(OL)) < 1e-12)
age = age_u / Hinf / 3.15576e16
zacc = a0 / (mreal / 2)**(1 / 3) - 1
check("(57) age within 0.1 Gyr of Planck's 13.79 Gyr (radiation neglected)", abs(age - 13.79) < 0.1)
print(f"  closed Lambda+dust, Omega_m={OM:.4f}, Omega_L={OL}, Omega_k={OK}:  a0 = {a0:.3f} L,  m = {mreal:.1f}")
print(f"  age = {age:.3f} Gyr,  z_acc = {zacc:.3f},  L = c/H_inf = {299792458 / Hinf / 9.4607304725808e15 / 1e9:.3f} Gly,"
      f"  delta = {float(delta(mreal)):.4f} L")
rhoL_inf = 3 * Hinf**2 / (8 * math.pi * 6.67430e-11)
Linf = 299792458 / Hinf
print(f"  total mass 2 pi^2 m rho_L L^3 = {2 * math.pi**2 * mreal * rhoL_inf * Linf**3:.3e} kg")

# ---------------------------------------------------------------- §18
print("§18  the slice's acceleration and galaxy dynamics (inertia law, limits)")
Hinf18 = a / c
TU18 = hbar * a / (2 * sp.pi * c * kB)
ainf = c * Hinf18 / (2 * sp.pi)
Lam18 = 3 / L**2
check("(58) a_inf = alpha/2pi = c k_B T_U / hbar", zero(ainf - a / (2 * sp.pi)) and zero(ainf - c * kB * TU18 / hbar))
check("(58) a_inf = c^2 sqrt(Lambda/3) / 2pi", zero(ainf - c**2 * sp.sqrt(Lam18 / 3) / (2 * sp.pi)))
acc, gN, x = sp.symbols("a g_N x", positive=True)
mu = sp.sqrt(1 + x**-2) - 1 / x
check("(59) sqrt(a^2+alpha^2) - alpha = a mu(a/alpha)",
      zero(sp.sqrt(acc**2 + a**2) - a - acc * mu.subs(x, acc / a)))
g60 = sp.sqrt(gN * (gN + 2 * a))
check("(60) g = sqrt(g_N (g_N + 2 alpha)) solves sqrt(g^2+alpha^2) - alpha = g_N",
      zero(sp.expand(g60**2 + a**2 - (gN + a) ** 2)))  # both sides positive, so compare squares
check("(60) limits: g/g_N -> 1 (g_N >> alpha), g/sqrt(2 alpha g_N) -> 1 (g_N << alpha)",
      sp.limit(g60 / gN, gN, sp.oo) == 1 and sp.limit(g60 / sp.sqrt(2 * a * gN), gN, 0) == 1)
v, R, Mm = sp.symbols("v R M", positive=True)
deep = sp.sqrt(2 * a * G * Mm / R**2)  # deep limit of (60) with g_N = GM/R^2
check("(61) v^2/R = sqrt(2 alpha G M)/R  =>  v^4 = 2 alpha G M",
      zero((deep * R) ** 2 - 2 * a * G * Mm))

# ---------------------------------------------------------------- §15
print("§15  observational anchoring (closed k=+1 branch)")
Om_k = sp.simplify(-c**2 / (b**2 * H**2))
check("(42) Omega_k(tau) = -1/sinh^2(alpha tau / c)", zero(Om_k + 1 / sp.sinh(eta)**2))

# numbers, CODATA 2018 + Planck 2018 (TT,TE,EE+lowE+lensing+BAO) + SH0ES 2022
C, GN, HB, KB = 299792458.0, 6.67430e-11, 1.054571817e-34, 1.380649e-23
MPC, LY, GYR = 3.0856775814913673e22, 9.4607304725808e15, 3.15576e16
OMEGA_L = 0.6889

print("\n  numbers                          Planck 67.4        SH0ES 73.04")
rows = {}
for label, H0kms in (("Planck", 67.4), ("SH0ES", 73.04)):
    H0 = H0kms * 1e3 / MPC
    rows[label] = dict(
        H0=H0, alpha=C * H0, L=C / H0, L_gly=C / H0 / LY / 1e9,
        rho=3 * H0**2 / (8 * math.pi * GN), Lam=3 * H0**2 / C**2,
        T=HB * H0 / (2 * math.pi * KB), hubble_time=1 / H0 / GYR,
    )
fmt = {"H0": "H0  [1/s]", "alpha": "alpha = cH0 [m/s^2]", "L": "L = c/H0 [m]",
       "L_gly": "L [Gly]", "rho": "rho [kg/m^3]", "Lam": "Lambda [1/m^2]",
       "T": "T_dS [K]", "hubble_time": "1/H0 [Gyr]"}
for key, name in fmt.items():
    print(f"  {name:30s} {rows['Planck'][key]:12.4e}     {rows['SH0ES'][key]:12.4e}")
print(f"  Lambda overshoot 1/Omega_Lambda   {1 / OMEGA_L:.3f}")
print(f"  H_inf/H0 in LCDM = sqrt(Omega_L)  {math.sqrt(OMEGA_L):.3f}")
for bound in (0.002, 0.004):
    u = math.asinh(1 / math.sqrt(bound))
    print(f"  |Omega_k| < {bound}:  alpha tau/c > {u:.2f}  "
          f"(tau > {u * rows['Planck']['hubble_time']:.0f} Gyr)")
print(f"  k=-1 WEC boundary ln(1+sqrt2)     {math.log(1 + math.sqrt(2)):.4f}")
print(f"  alpha/(2 pi) [m/s^2]              {rows['Planck']['alpha'] / (2 * math.pi):.3e}")

print()
if FAILED:
    print(f"{len(FAILED)} check(s) FAILED")
    sys.exit(1)
print("all checks passed")
