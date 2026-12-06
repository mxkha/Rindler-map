# From $`M^{1,4}`$ to Isomorphic FLRW

**A rigorous derivation with $`c`$ explicit throughout.**

Every boxed result and the key intermediate steps below are recomputed symbolically from the embedding (4) by
[`verify/verify_derivation.py`](../verify/verify_derivation.py) (32 checks). Equations (1)–(31) are the
original derivation; §§12–15, equations (32)–(42), extend it.

---

## Conventions

Signature $`(-,+,+,+,+)`$ in five dimensions, $`(-,+,+,+)`$ in four. Every factor of $`c`$ is kept explicit; no
unit is ever set to 1. $`G`$ is Newton's constant, $`\hbar`$ the reduced Planck constant, $`k_B`$ Boltzmann's
constant.

Dimensions: $`[c]=L/T`$, $`[T]=T`$, $`[\tau]=T`$, $`[X^A]=[\xi]=L`$, $`[\alpha]=L/T^2`$, $`[\tau_p]=T`$.
$`\rho`$ is mass density $`[M/L^3]`$, $`P`$ is pressure $`[M/(L\,T^2)]`$.

---

## §1. Ambient space

Flat (4+1)-dimensional Minkowski space $`M^{1,4}`$, inertial coordinates $`(T,X^A)`$ with $`A,B=1,\dots,4`$:

```math
ds_5^2 = -c^2\,dT^2 + \delta_{AB}\,dX^A\,dX^B. \tag{1}
```

## §2. Unit direction field on $`S^3`$

Let $`n^A(x^i)`$, $`i,j=1,2,3`$, be a unit vector field onto $`S^3\subset\mathbb{R}^4`$:

```math
\delta_{AB}\,n^A n^B = 1, \qquad \delta_{AB}\,n^A\,\partial_i n^B = 0, \tag{2}
```

the second identity following by differentiating the first. The pullback of $`\delta_{AB}`$ to direction space is
the round $`S^3`$ metric:

```math
\gamma_{ij}\equiv \delta_{AB}\,\partial_i n^A\,\partial_j n^B, \qquad
\gamma_{ij}\,dx^i dx^j = d\chi^2 + \sin^2\chi\,\big(d\theta^2+\sin^2\theta\,d\phi^2\big) \equiv d\Omega_3^2. \tag{3}
```

## §3. The coordinate map

For $`\xi>0`$ and $`\tau\in\mathbb{R}`$, define $`\eta\equiv \alpha\tau/c`$ and

```math
cT = \xi\sinh\eta, \qquad X^A = \xi\cosh\eta\; n^A(x^i). \tag{4}
```

**Invariant.** $`\delta_{AB}X^AX^B - c^2T^2 = \xi^2(\cosh^2\eta - \sinh^2\eta) = \xi^2`$. The image is
$`|X|>c|T|`$; each $`\xi=\text{const}`$ is a one-sheeted hyperboloid $`H_\xi`$.

In the half-plane $`(cT,\,|X|)`$ the map is $`(cT,|X|)=\xi(\sinh\eta,\cosh\eta)`$: literally the two-dimensional
Rindler chart, with the $`S^3`$ of directions carried along.

## §4. Differentials

Differentiating (4) with $`d\eta = (\alpha/c)\,d\tau`$:

```math
c\,dT = \sinh\eta\,d\xi + \xi\cosh\eta\,d\eta = \sinh\eta\,d\xi + \frac{\alpha\xi}{c}\cosh\eta\,d\tau, \tag{5}
```

```math
\begin{aligned}
dX^A &= \cosh\eta\,n^A\,d\xi + \xi\sinh\eta\,n^A\,d\eta + \xi\cosh\eta\,\partial_i n^A\,dx^i \\
     &= \cosh\eta\,n^A\,d\xi + \frac{\alpha\xi}{c}\sinh\eta\,n^A\,d\tau + \xi\cosh\eta\,\partial_i n^A\,dx^i.
\end{aligned} \tag{6}
```

## §5. Parallel/perpendicular split and the key cancellation

Split $`dX^A = V^A_\parallel + V^A_\perp`$ with

```math
V^A_\parallel \equiv \Big(\cosh\eta\,d\xi + \frac{\alpha\xi}{c}\sinh\eta\,d\tau\Big)n^A, \qquad
V^A_\perp \equiv \xi\cosh\eta\,\partial_i n^A\,dx^i. \tag{7}
```

By (2), $`\delta_{AB}V^A_\parallel V^B_\perp = 0`$: the pieces are orthogonal. Hence

```math
\delta_{AB}\,dX^A dX^B = \Big(\cosh\eta\,d\xi + \frac{\alpha\xi}{c}\sinh\eta\,d\tau\Big)^2
+ \xi^2\cosh^2\eta\;\gamma_{ij}\,dx^i dx^j. \tag{8}
```

Meanwhile, squaring (5):

```math
c^2dT^2 = \Big(\sinh\eta\,d\xi + \frac{\alpha\xi}{c}\cosh\eta\,d\tau\Big)^2. \tag{9}
```

Subtract (9) from (8), coefficient by coefficient:

- $`d\xi^2`$: $`\cosh^2\eta - \sinh^2\eta = 1`$;
- $`d\xi\,d\tau`$: $`\dfrac{\alpha\xi}{c}\big(2\sinh\eta\cosh\eta - 2\cosh\eta\sinh\eta\big) = 0`$, identically;
- $`d\tau^2`$: $`\Big(\dfrac{\alpha\xi}{c}\Big)^2(\sinh^2\eta - \cosh^2\eta) = -\Big(\dfrac{\alpha\xi}{c}\Big)^2`$.

Therefore

```math
\boxed{\;ds_5^2 = -\Big(\frac{\alpha\xi}{c}\Big)^2 d\tau^2 + d\xi^2 + \xi^2\cosh^2\!\Big(\frac{\alpha\tau}{c}\Big)\,d\Omega_3^2\;} \tag{10}
```

**Remark (no assumption used).** Diagonality, the vanishing of the $`d\xi\,d\tau`$ term and the factorization of
the angular part are all consequences of (2) and $`\cosh^2-\sinh^2=1`$. No symmetry was imposed; this is pure
coordinate algebra on (1).

## §6. Rindler's choice and the isomorphic FLRW line element

**Rindler's choice.** Set

```math
\xi = \xi_0 \equiv \frac{c^2}{\alpha} \equiv L, \qquad d\xi = 0. \tag{11}
```

Then $`\big(\alpha\xi_0/c\big)^2 = \big(\alpha\,(c^2/\alpha)/c\big)^2 = c^2`$, so the $`\tau\tau`$ coefficient becomes
$`-c^2`$. Defining the scale factor

```math
\boxed{\;b(\tau)\equiv \xi_0\cosh\!\Big(\frac{\alpha\tau}{c}\Big) = \frac{c^2}{\alpha}\cosh\!\Big(\frac{\alpha\tau}{c}\Big) = L\cosh\!\Big(\frac{c\tau}{L}\Big)\;} \tag{12}
```

the line element becomes

```math
\boxed{\;ds^2 = -c^2\,d\tau^2 + b(\tau)^2\,d\Omega_3^2\;} \tag{13}
```

This is the closed ($`k=+1`$) FLRW metric, isomorphic in form to it, with $`b(\tau)`$ given by (12). The geometry
was derived, not postulated; the one input is the choice to live on the hypersurface $`\xi=\xi_0`$, which §12
identifies exactly.

## §7. Proper time and proper acceleration on $`\xi_0`$

**Proper time.** Along a fixed-$`(\xi,x^i)`$ comoving worldline, $`ds^2 = -(\alpha\xi/c)^2d\tau^2`$, hence
$`c\,d\tau_p = (\alpha\xi/c)\,d\tau`$, i.e.

```math
d\tau_p = \frac{\alpha\xi}{c^2}\,d\tau. \tag{14}
```

At $`\xi=\xi_0=c^2/\alpha`$: $`d\tau_p/d\tau = 1`$. $`\tau`$ is proper time precisely on $`H_L`$, the unique such
hypersurface.

**Proper acceleration.** The 5-position is $`\mathcal{X}^M = (cT,X^A)`$. Differentiating (4) with $`\xi`$ fixed:

```math
\frac{d\mathcal{X}^M}{d\tau} = \frac{\alpha\xi}{c}\big(\cosh\eta,\ \sinh\eta\,n^A\big),
```

whose norm is $`-(\alpha\xi/c)^2`$, consistent with (14). A further derivative with respect to
$`\tau_p = (\alpha\xi/c^2)\,\tau`$:

```math
\mathcal{A}^M = \frac{d^2\mathcal{X}^M}{d\tau_p^2} = \frac{c^2}{\xi}\big(\sinh\eta,\ \cosh\eta\,n^A\big), \qquad
|\mathcal{A}|^2 = \frac{c^4}{\xi^2}.
```

```math
\boxed{\;a_5 = \frac{c^2}{\xi}, \qquad a_5\big|_{\xi=\xi_0} = \alpha\;} \tag{15}
```

The parameter $`\alpha`$ is exactly the five-dimensional proper acceleration of the comoving worldline on $`H_L`$.
§13 shows that this acceleration is entirely normal to $`H_L`$.

## §8. Hubble parameter

From (12):

```math
\dot b = L\cdot\frac{c}{L}\sinh\!\Big(\frac{c\tau}{L}\Big) = c\sinh\!\Big(\frac{\alpha\tau}{c}\Big), \tag{16}
```

```math
\boxed{\;H(\tau)\equiv \frac{\dot b}{b} = \frac{c\sinh(\alpha\tau/c)}{(c^2/\alpha)\cosh(\alpha\tau/c)} = \frac{\alpha}{c}\tanh\!\Big(\frac{\alpha\tau}{c}\Big)\;} \tag{17}
```

$`H<0`$ for $`\tau<0`$ (contraction), $`H=0`$ at $`\tau=0`$ (the bounce, $`b=L`$), $`H>0`$ for $`\tau>0`$.

## §9. Late-time limit and the identification $`H_\infty := H_0`$

As $`\tau\to+\infty`$, $`\tanh(\alpha\tau/c)\to 1`$, so

```math
\boxed{\;H_\infty \equiv \lim_{\tau\to+\infty}H(\tau) = \frac{\alpha}{c}\;} \tag{18}
```

**Physical identification.** The late-time asymptote of the model is identified with the observed Hubble
constant:

```math
\boxed{\;H_\infty := H_0 \quad\Longleftrightarrow\quad \alpha = c\,H_0,\qquad L = \frac{c^2}{\alpha} = \frac{c}{H_0}\equiv R_H\;} \tag{19}
```

Two consequences, both with the right dimensions:

- $`[\alpha] = [c][H_0] = (L/T)\cdot(1/T) = L/T^2`$: an acceleration. ✓
- $`[L] = [c/H_0] = (L/T)\cdot T = L`$: a length, the Hubble radius. ✓

The Rindler radius $`\xi_0`$ thus is the Hubble radius: $`\xi_0 = c/H_0 = R_H`$. How well this identification
fits the measured universe is assessed in §15.

## §10. Friedmann equations for the scale factor $`b(\tau)`$

For FLRW with scale factor $`b`$ and curvature $`k\in\{+1,0,-1\}`$, the two independent Einstein equations
($`\rho`$ mass density, $`P`$ pressure) are

```math
\Big(\frac{\dot b}{b}\Big)^2 + \frac{kc^2}{b^2} = \frac{8\pi G}{3}\rho, \tag{20}
```

```math
\frac{\ddot b}{b} = -\frac{4\pi G}{3}\Big(\rho + \frac{3P}{c^2}\Big). \tag{21}
```

The embedding fixes $`k=+1`$ for the derived metric (13); the general-$`k`$ form is the general FLRW framework
evaluated for the same $`b(\tau)`$.

### §10.1 Density $`\rho(\tau)`$ from the first Friedmann equation

**Hubble term.** From (17):

```math
\Big(\frac{\dot b}{b}\Big)^2 = \frac{\alpha^2}{c^2}\tanh^2\!\Big(\frac{\alpha\tau}{c}\Big)
= \frac{\alpha^2}{c^2}\Big[1 - \operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big)\Big]. \tag{22}
```

**Curvature term.** Using $`L = c^2/\alpha`$ so that $`c/L = \alpha/c`$:

```math
\frac{kc^2}{b^2} = \frac{kc^2}{L^2\cosh^2(\alpha\tau/c)} = \frac{kc^2}{(c^4/\alpha^2)\cosh^2(\alpha\tau/c)}
= \frac{k\alpha^2}{c^2}\operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big). \tag{23}
```

Sum and collect:

```math
\Big(\frac{\dot b}{b}\Big)^2 + \frac{kc^2}{b^2} = \frac{\alpha^2}{c^2}\Big[1 - \operatorname{sech}^2 + k\operatorname{sech}^2\Big]
= \frac{\alpha^2}{c^2}\Big[1 + (k-1)\operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big)\Big].
```

Insert into (20) and solve for $`\rho`$:

```math
\boxed{\;\rho(\tau) = \frac{3\alpha^2}{8\pi G c^2}\Big[1 + (k-1)\operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big)\Big]\;} \tag{24}
```

### §10.2 Pressure $`P(\tau)`$ from the acceleration equation

From (12), $`\ddot b = L(c/L)^2\cosh(c\tau/L) = \alpha\cosh(\alpha\tau/c)`$, so

```math
\frac{\ddot b}{b} = \frac{\alpha\cosh(\alpha\tau/c)}{L\cosh(\alpha\tau/c)} = \frac{\alpha}{L} = \frac{\alpha^2}{c^2}. \tag{25}
```

The ratio $`\ddot b/b`$ is constant in $`\tau`$. Insert into (21):

```math
\frac{\alpha^2}{c^2} = -\frac{4\pi G}{3}\Big(\rho + \frac{3P}{c^2}\Big)
\ \Longrightarrow\ \rho + \frac{3P}{c^2} = -\frac{3\alpha^2}{4\pi G c^2}. \tag{26}
```

Solve for $`P`$:

```math
\frac{3P}{c^2} = -\frac{3\alpha^2}{4\pi G c^2} - \rho \ \Longrightarrow\ P = -\frac{\alpha^2}{4\pi G} - \frac{\rho c^2}{3}. \tag{27}
```

Insert (24):

```math
P = -\frac{\alpha^2}{4\pi G} - \frac{\alpha^2}{8\pi G}\Big[1 + (k-1)\operatorname{sech}^2\Big]
= -\frac{\alpha^2}{8\pi G}\Big[2 + 1 + (k-1)\operatorname{sech}^2\Big],
```

```math
\boxed{\;P(\tau) = -\frac{\alpha^2}{8\pi G}\Big[3 + (k-1)\operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big)\Big]\;} \tag{28}
```

### §10.3 Equation of state

Eliminating $`\operatorname{sech}^2`$ between (24) and (28) yields the curvature-blind relation

```math
\boxed{\;P + \frac{\rho c^2}{3} = -\frac{\alpha^2}{4\pi G},\quad\text{independent of }k\;} \tag{29}
```

Equivalently, with $`w\equiv P/(\rho c^2)`$:

```math
w = -\frac{3 + (k-1)\operatorname{sech}^2(\alpha\tau/c)}{3\big[1 + (k-1)\operatorname{sech}^2(\alpha\tau/c)\big]}. \tag{30}
```

The reason (29) does not see $`k`$ is structural; see §14.

## §11. Consistency checks

**Closed ($`k=+1`$).** The $`\operatorname{sech}^2`$ terms in (24)–(28) cancel:

```math
\rho = \frac{3\alpha^2}{8\pi G c^2},\qquad P = -\frac{3\alpha^2}{8\pi G} = -\rho c^2,\qquad w = -1. \tag{31}
```

Both constant; $`\Lambda\equiv 3\alpha^2/c^4 = 3/L^2`$, so $`\rho = \Lambda c^2/(8\pi G)`$. Pure de Sitter, matching
the metric (13).

**Dimensional checks.**

- $`\rho`$ in (24): $`[\alpha^2/(Gc^2)] = (L^2/T^4)\big/\big([L^3/(MT^2)]\cdot L^2/T^2\big) = M/L^3`$. ✓ mass density.
- $`P`$ in (28): $`[\alpha^2/G] = (L^2/T^4)\big/\big(L^3/(MT^2)\big) = M/(LT^2)`$. ✓ pressure.
- Friedmann (20): both sides $`[1/T^2]`$. ✓
- Acceleration (21): both sides $`[1/T^2]`$, with $`\rho + 3P/c^2`$ in $`[M/L^3]`$. ✓

**Direct verification of (21) at $`k=+1`$.** $`\rho + 3P/c^2 = \rho - 3\rho = -2\rho = -3\alpha^2/(4\pi G c^2)`$.
Then

```math
-\frac{4\pi G}{3}\Big(\rho + \frac{3P}{c^2}\Big) = -\frac{4\pi G}{3}\cdot\Big(-\frac{3\alpha^2}{4\pi G c^2}\Big) = \frac{\alpha^2}{c^2} = \frac{\ddot b}{b}. \checkmark
```

**Direct verification of (29).** From (28), $`P = -\frac{\alpha^2}{8\pi G}\big[3 + (k-1)\operatorname{sech}^2\big]`$.
From (24), $`\frac{\rho c^2}{3} = +\frac{\alpha^2}{8\pi G}\big[1 + (k-1)\operatorname{sech}^2\big]`$. In the sum the
$`\operatorname{sech}^2`$ terms cancel, leaving

```math
P + \frac{\rho c^2}{3} = \frac{\alpha^2}{8\pi G}\,(-3 + 1) = -\frac{\alpha^2}{4\pi G}. \checkmark
```

---

## §12. What $`H_\xi`$ is: the warped-product form

Write $`d\eta = (\alpha/c)\,d\tau`$ in (10):

```math
ds_5^2 = d\xi^2 + \xi^2\Big[-d\eta^2 + \cosh^2\!\eta\; d\Omega_3^2\Big]
\equiv d\xi^2 + \xi^2\, ds^2_{\mathrm{dS}_4}\big|_{\text{unit radius}}. \tag{32}
```

The bracket is four-dimensional de Sitter space of unit radius in global coordinates. So:

- each hypersurface $`H_\xi`$ **is** $`\mathrm{dS}_4`$ of radius $`\xi`$, the standard embedding of de Sitter space
  as the hyperboloid $`|X|^2 - c^2T^2 = \xi^2`$ in $`M^{1,4}`$;
- (13) is de Sitter space of radius $`L`$ in **global** coordinates. These coordinates cover all of $`H_L`$: every
  point of it has $`|X|^2 = L^2 + c^2T^2 > c^2T^2`$, so it lies in the image of (4), with $`\tau\in\mathbb{R}`$;
- the region $`|X|>c|T|`$ of $`M^{1,4}`$ is foliated by these de Sitter slices, and (32) is the 5D analogue of the
  Rindler metric $`d\xi^2 - \xi^2 d\eta^2`$.

This is classical geometry (Lemaître, Robertson; see Schrödinger, *Expanding Universes*, and Hawking & Ellis §5.2).
What (10)–(13) add is the route: every factor of $`c`$ and $`\alpha`$ tracked from flat 5D space to the
Friedmann content. The input that selects de Sitter is the choice to live on $`\xi=\text{const}`$; everything
after it is forced.

## §13. The 5D acceleration is normal to $`H_L`$, for every observer

For the comoving worldline of §7, comparing $`\mathcal{A}^M`$ with (4) gives

```math
\mathcal{A}^M = \frac{c^2}{\xi^2}\,\mathcal{X}^M. \tag{33}
```

The acceleration points along the position vector, which is the normal to $`H_\xi`$. It has no component along
the hyperboloid.

This holds for **any** timelike worldline on $`H_L`$, accelerated or not. Let $`\mathcal{U} = d\mathcal{X}/d\tau_p`$
and $`\mathcal{A} = d\mathcal{U}/d\tau_p`$, with $`\mathcal{U}\cdot\mathcal{U} = -c^2`$. Differentiating the
constraint $`\mathcal{X}\cdot\mathcal{X} = L^2`$ twice:

```math
\mathcal{X}\cdot\mathcal{U} = 0, \qquad \mathcal{U}\cdot\mathcal{U} + \mathcal{X}\cdot\mathcal{A} = 0
\ \Longrightarrow\ \mathcal{X}\cdot\mathcal{A} = c^2. \tag{34}
```

With the unit normal $`N = \mathcal{X}/L`$, the normal component of the 5D acceleration is

```math
\mathcal{A}_\perp \equiv N\cdot\mathcal{A} = \frac{c^2}{L} = \alpha, \qquad
|\mathcal{A}|^2 = a_4^2 + \alpha^2, \tag{35}
```

where $`a_4`$ is the acceleration measured inside the 4D universe. The 5D norm splits this way (the Gauss formula) because the
remainder of $`\mathcal{A}`$ is tangent to $`H_L`$, orthogonal to $`N`$, and equal to the intrinsic 4D acceleration.

**Physical reading.** Comoving observers have $`a_4 = 0`$: they are geodesics of (13) and feel nothing.
$`\alpha`$ is the acceleration needed in 5D to **stay on** $`H_L`$, set by how $`H_L`$ curves inside $`M^{1,4}`$
(its extrinsic curvature), not a force anyone in the universe can measure with an accelerometer.

**Temperature (imported result, not derived here).** A uniformly accelerated detector in flat space sees the
Unruh temperature $`T_U = \hbar a/(2\pi c k_B)`$. Applied in $`M^{1,4}`$ to a comoving observer ($`a=\alpha`$) it
coincides with the de Sitter (Gibbons–Hawking) temperature of (13):

```math
T = \frac{\hbar\,\alpha}{2\pi c\,k_B} = \frac{\hbar H_\infty}{2\pi k_B}. \tag{36}
```

The algebraic equality is checked. That the embedding detector and the de Sitter observer really see the same
thermal bath, and its generalization $`T = \hbar\sqrt{a_4^2+\alpha^2}/(2\pi c k_B)`$ for accelerated observers,
is the result of Deser & Levin, *Class. Quantum Grav.* **14** (1997) L163; it is quoted, not re-derived.

## §14. Why (29) is curvature-blind: the two-component reading

Split (24) and (28) into the $`k=+1`$ de Sitter part, $`\rho_\Lambda = 3\alpha^2/(8\pi G c^2)`$ and
$`P_\Lambda = -\rho_\Lambda c^2`$, plus a remainder $`\rho_x, P_x`$. Using $`\operatorname{sech}^2(\alpha\tau/c) = L^2/b^2`$
and $`\alpha L/c = c`$:

```math
\rho_x = \frac{3(k-1)\,c^2}{8\pi G\,b^2}, \qquad P_x = -\frac{(k-1)\,c^4}{8\pi G\,b^2}, \tag{37}
```

```math
\boxed{\;w_x \equiv \frac{P_x}{\rho_x c^2} = -\frac13 \quad\text{exactly}, \qquad \rho_x \propto b^{-2}\;} \tag{38}
```

So the general-$`k`$ content is **$`\Lambda`$ plus one fluid with $`w=-1/3`$**, which exactly mimics the curvature
difference $`(k-1)c^2/b^2`$ in (20). A $`w=-1/3`$ fluid has $`P_x + \rho_x c^2/3 = 0`$ identically, so it drops out of
(29); that is why (29) cannot see $`k`$. It also means the "single perfect fluid" with $`w(\tau)`$ of (30) is more
honestly two components, each with constant $`w`$.

**Energy conditions.** From (24) and (28),

```math
\rho c^2 + P = \frac{(k-1)\,\alpha^2}{4\pi G}\operatorname{sech}^2\!\Big(\frac{\alpha\tau}{c}\Big). \tag{39}
```

**$`k=+1`$.** $`\rho c^2 + P = 0`$: the null energy condition (NEC) is saturated, as for any cosmological constant.

**$`k=-1`$.** $`\rho \propto 1 - 2\operatorname{sech}^2(\alpha\tau/c)`$, which is negative for

```math
\Big|\frac{\alpha\tau}{c}\Big| < \operatorname{arccosh}\sqrt2 = \ln\!\big(1+\sqrt2\big) \approx 0.881. \tag{40}
```

The weak energy condition fails near the bounce, and by (39) the NEC fails at every finite $`\tau`$.

**$`k=0`$.** $`\rho = \rho_\Lambda\tanh^2(\alpha\tau/c) \ge 0`$, vanishing at the bounce, but

```math
w = -\frac{3 - \operatorname{sech}^2(\alpha\tau/c)}{3\tanh^2(\alpha\tau/c)} < -1 \quad\text{for all finite }\tau. \tag{41}
```

This is phantom content: the NEC fails at every finite $`\tau`$.

Only $`k=+1`$, the branch the embedding actually produces, has physically ordinary content.

## §15. Contact with observation

The identification (19) makes the model quantitative. Three points of tension, stated plainly:

**1. No Big Bang.** $`b(\tau) \ge L`$ for all $`\tau`$. $`\tau = 0`$ is a bounce and $`\tau<0`$ is contraction. The model
describes the **late-time attractor** of a $`\Lambda`$-dominated universe (the future ours is approaching), not its
hot, dense past. It contains no matter or radiation, hence no structure formation and no CMB.

**2. $`H_\infty`$ is not $`H_0`$ in $`\Lambda`$CDM.** There $`H_\infty = H_0\sqrt{\Omega_\Lambda} \approx 0.830\,H_0`$
($`\Omega_\Lambda = 0.6889`$, Planck 2018). Setting $`\alpha = cH_0`$ therefore gives $`\Lambda = 3H_0^2/c^2`$, which is
$`1/\Omega_\Lambda \approx 1.45`$ times the measured value.

**3. Spatial curvature today.** For $`k=+1`$,

```math
\Omega_k(\tau) \equiv -\frac{kc^2}{b^2H^2} = -\frac{1}{\sinh^2(\alpha\tau/c)}. \tag{42}
```

Planck 2018 + BAO give $`\Omega_k = 0.0007 \pm 0.0019`$. Requiring $`|\Omega_k| < 0.002`$ (0.004) puts "now" at
$`\alpha\tau/c > 3.80`$ (3.45), i.e. $`\tau \gtrsim 55`$ (50) Gyr after the bounce on the model's clock.

**Numbers** (CODATA 2018; $`H_0`$ from Planck 2018 and SH0ES 2022), computed by the verification script:

| Quantity | $`H_0 = 67.4`$ km/s/Mpc | $`H_0 = 73.04`$ km/s/Mpc |
|---|---|---|
| $`H_0`$ | $`2.184\times10^{-18}`$ s⁻¹ | $`2.367\times10^{-18}`$ s⁻¹ |
| $`\alpha = cH_0`$ | $`6.548\times10^{-10}`$ m/s² | $`7.096\times10^{-10}`$ m/s² |
| $`L = c/H_0`$ | $`1.373\times10^{26}`$ m = 14.51 Gly | $`1.267\times10^{26}`$ m = 13.39 Gly |
| $`\rho = 3H_0^2/(8\pi G)`$ | $`8.53\times10^{-27}`$ kg/m³ | $`1.00\times10^{-26}`$ kg/m³ |
| $`\Lambda = 3/L^2`$ | $`1.59\times10^{-52}`$ m⁻² | $`1.87\times10^{-52}`$ m⁻² |
| $`T`$ from (36) | $`2.66\times10^{-30}`$ K | $`2.88\times10^{-30}`$ K |

Aside: $`\alpha/2\pi \approx 1.04\times10^{-10}`$ m/s² is close to the MOND acceleration scale
$`a_0 \approx 1.2\times10^{-10}`$ m/s². This coincidence is well known and nothing in this derivation explains it.

---

## What was assumed, what was derived

**Derived from (1)–(2) by pure algebra:**

- The induced metric (10), its diagonal form, and its warped-product form (32).
- The Rindler radius $`\xi_0 = c^2/\alpha`$ as the proper-time hypersurface [(14) with $`d\tau_p/d\tau = 1`$].
- $`a_5 = c^2/\xi`$ and $`a_5|_{\xi_0} = \alpha`$ (15); its direction is normal to $`H_L`$ (33), and the normal
  component is $`\alpha`$ for every timelike worldline on $`H_L`$ (34)–(35).
- The isomorphic FLRW metric (13), identified as global $`\mathrm{dS}_4`$ (§12).
- The Hubble parameter $`H(\tau) = (\alpha/c)\tanh(\alpha\tau/c)`$ (17).
- The density and pressure (24), (28), the curvature-blind relation (29), its explanation as a $`w=-1/3`$
  component (37)–(38), and the energy conditions (39)–(41).
- $`\Omega_k(\tau)`$ (42).

**Assumed:**

- That the observed Hubble constant $`H_0`$ is the late-time asymptote $`H_\infty = \alpha/c`$ (identification (19)).
- That the fluid sector is described by the given $`(\rho, P)`$; for $`k\ne1`$ this is two components (§14).
- That the scale factor is $`b(\tau)`$ given by (12), not some other FLRW evolution.

**Imported, not derived here:**

- The Unruh and Gibbons–Hawking temperatures and their agreement in (36) (Deser & Levin 1997).
- Observational values: $`H_0`$, $`\Omega_\Lambda`$, $`\Omega_k`$ (Planck 2018; SH0ES 2022) and CODATA 2018 constants.

**Not claimed:**

- Any identification of $`L=c^2/\alpha`$ with a fundamental length; the model only says $`L = c/H_0 = R_H`$ after
  the identification.
- Any statement about the origin of the cosmological constant; the embedding produces the de Sitter form with
  $`\Lambda = 3/L^2`$ but does not derive $`\Lambda`$'s value independently.
- Anything about $`k=0`$ or $`k=-1`$ beyond the algebra in (24)–(30) and (37)–(41). The embedding produces
  $`k=+1`$; the general-$`k`$ forms are FLRW evaluations of the same $`b(\tau)`$ with different fluid content, not
  geometric branches, and they violate the null energy condition (§14).
- Any description of the early universe (§15, point 1).
- Any physical link between $`\alpha`$ and the MOND scale.
