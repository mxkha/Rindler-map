# From $`M^{1,4}`$ to Isomorphic FLRW

**A rigorous derivation with $`c`$ explicit throughout.**

Every boxed result and the key intermediate steps below are recomputed symbolically from the embedding (4) by
[`verify/verify_derivation.py`](../verify/verify_derivation.py) (62 checks). Equations (1)–(31) are the
original derivation; §§12–18, equations (32)–(62), extend it.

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

The Rindler radius $`\xi_0`$ thus is the Hubble radius: $`\xi_0 = c/H_0 = R_H`$.

**Why "today" is $`\tau\to\infty`$.** The identification rests on the current understanding of the universe's
history. Counted from the Big Bang, today, about 13.8 Gyr later, lies in the $`\Lambda`$-dominated era, where
expansion has already settled onto its late-time behaviour. On that reading "modern day" is the late-time end of
the history, and its expansion rate is the asymptote (18). Inside the model the reading is sharp: at the "today"
of §15 ($`\alpha\tau/c \approx 3.8`$), $`\tanh(\alpha\tau/c) = 0.999`$, so $`H`$ is within 0.1% of $`H_\infty`$. How
well it holds for the measured universe, which still contains matter, is assessed in §15.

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

**Temperature.** A uniformly accelerated detector in flat space sees the Unruh temperature
$`T_U = \hbar a/(2\pi c k_B)`$. Applied in $`M^{1,4}`$ to a comoving observer ($`a=\alpha`$) it coincides with the
de Sitter (Gibbons–Hawking) temperature of (13), whose surface gravity §16 derives to be exactly $`\alpha`$:

```math
T = \frac{\hbar\,\alpha}{2\pi c\,k_B} = \frac{\hbar H_\infty}{2\pi k_B}. \tag{36}
```

Both sides are now derived from the geometry: the left from (15), the right from (47). What is not derived here is
that the embedding detector and the de Sitter observer are in the *same quantum state*, so that they register
the same thermal bath. That is quantum field theory, the result of Deser & Levin, *Class. Quantum Grav.* **14**
(1997) L163 ([gr-qc/9706018](https://arxiv.org/abs/gr-qc/9706018)); it is quoted, not re-derived.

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

## §16. The horizon's surface gravity is $`\alpha`$

§13 found that the comoving observer is in free fall in 4D yet uniformly accelerated in 5D. This section shows
that the 5D acceleration is exactly the surface gravity of the observer's horizon, so the Hawking temperature of
that horizon equals the Unruh temperature of the 5D motion.

**Static coordinates from the embedding.** Pick the observer at $`\chi = 0`$, i.e. $`n^A = (1,0,0,0)`$. With
$`f(r) \equiv 1 - r^2/L^2`$, $`0 \le r < L`$, and $`\omega`$ a unit vector on $`S^2`$, set

```math
cT = L\sqrt{f}\,\sinh\!\Big(\frac{ct_s}{L}\Big),\qquad
X^1 = L\sqrt{f}\,\cosh\!\Big(\frac{ct_s}{L}\Big),\qquad
X^{2,3,4} = r\,\omega. \tag{43}
```

Then $`\delta_{AB}X^AX^B - c^2T^2 = L^2(f + r^2/L^2) = L^2`$: the point lies on $`H_L`$. The induced metric is

```math
\boxed{\;ds^2 = -f(r)\,c^2\,dt_s^2 + \frac{dr^2}{f(r)} + r^2\,d\Omega_2^2,\qquad f(r) = 1 - \frac{r^2}{L^2}\;} \tag{44}
```

the static form of de Sitter space. Comparing (43) with (4) at $`\xi = L`$ gives the change of coordinates

```math
r = b(\tau)\sin\chi, \qquad \tanh\!\Big(\frac{ct_s}{L}\Big) = \frac{\tanh(\alpha\tau/c)}{\cos\chi}, \tag{45}
```

so on the observer's own worldline ($`\chi = 0`$, $`r = 0`$) static time is cosmic time: $`t_s = \tau`$.

**The horizon is a 5D Rindler horizon.** The metric (44) degenerates at $`r = L`$. There $`f = 0`$ and (43) gives

```math
r = L \quad\Longleftrightarrow\quad X^1 = \pm\, cT \ \text{ on } H_L. \tag{46}
```

The observer's horizon is the Rindler horizon of the boost in the $`(cT, X^1)`$ plane, cut by $`H_L`$. Time
translation $`t_s \to t_s + \text{const}`$ *is* that boost: by (43) it moves points along the hyperbolae
$`(X^1)^2 - c^2T^2 = \text{const}`$.

**Surface gravity.** For a static metric $`-f c^2 dt_s^2 + dr^2/f`$, the Killing horizon $`f = 0`$ has surface
gravity $`\kappa = \tfrac{c^2}{2}\,|f'(r_h)|`$, with the Killing vector $`\partial_{t_s}`$ normalised as in (44). Here

```math
\boxed{\;\kappa = \frac{c^2}{2}\cdot\frac{2L}{L^2} = \frac{c^2}{L} = \alpha\;} \tag{47}
```

The normalisation is fixed without choice: $`g_{t_st_s} = -c^2`$ at $`r = 0`$, so $`\partial_{t_s}`$ ticks the
proper time of the central observer, the free-falling one.

**Hawking equals Unruh.** The central observer's 5D worldline is, by (43) at $`r = 0`$, the hyperbola
$`(X^1)^2 - c^2T^2 = L^2`$: two-dimensional Rindler motion with 5D proper acceleration $`c^2/L = \alpha`$, as (15)
already said. Hence

```math
\boxed{\;T_H = \frac{\hbar\,\kappa}{2\pi c\,k_B} = \frac{\hbar\,\alpha}{2\pi c\,k_B} = T_U\;} \tag{48}
```

The two temperatures are computed from different objects: $`T_H`$ from the 4D horizon (44)–(47), $`T_U`$ from the 5D
worldline (15). The geometry forces them to be equal.

**How this fits the equivalence principle.** For a black hole, $`\kappa`$ belongs to the observers who *hover*
outside the horizon: it is their acceleration corrected by the redshift factor. Observers falling in feel nothing
and do not see the Hawking temperature locally. De Sitter space is special because its central observer is both
things at once: in free fall ($`a_4 = 0`$), and the observer whose clock ticks Killing time with no redshift
correction ($`f(0) = 1`$). The acceleration that would otherwise be needed to hold position against the horizon
does not vanish. It moves into the fifth dimension, where it is $`\alpha = \kappa`$.

**Every hovering observer obeys the same rule.** An observer held at fixed $`r_0 < L`$ has, from (44), 4D proper
acceleration $`a_4 = c^2 r_0/(L^2\sqrt{f})`$, and, from (43), 5D proper acceleration

```math
a_5 = \frac{\alpha}{\sqrt{f(r_0)}}, \qquad a_5^2 = a_4^2 + \alpha^2,\qquad
\frac{\hbar\,a_5}{2\pi c\,k_B} = \frac{T_H}{\sqrt{f(r_0)}}. \tag{49}
```

The middle relation is (35). The last is the Tolman law: the local temperature of a static observer is the horizon
temperature blueshifted by $`1/\sqrt{f}`$. So the general rule $`T = \hbar\sqrt{a_4^2 + \alpha^2}/(2\pi c k_B)`$ of
Deser & Levin follows here from (35) and (49). Jacobson ([gr-qc/9709048](https://arxiv.org/abs/gr-qc/9709048))
emphasises the same point: the temperature is set by the norm of the Killing field. The geometry is derived here;
that the detector response is thermal in the appropriate quantum state is imported.

**Beyond de Sitter.** The same mapping works for black holes, one dimension higher: Schwarzschild,
Reissner–Nordström and Schwarzschild–(anti-)de Sitter embed in flat 6D (or 7D) spaces, where their Hawking
temperatures become Unruh temperatures. See Deser & Levin, *Phys. Rev. D* **59** (1999) 064004
([hep-th/9809159](https://arxiv.org/abs/hep-th/9809159)). This derivation covers only the de Sitter case.

## §17. On the other hand: the framework with mass

Everything so far has no matter in it. This section adds dust (pressureless matter) to the same closed universe
and asks what changes. The answer: the beginning changes completely, the end does not change at all.

**Any closed universe lives in the same 5D space.** Let $`a(t)`$ be any scale factor of a closed ($`k=+1`$)
universe, with $`t`$ its cosmic time. Put the sphere of directions at radius $`a`$ and choose the 5D time so that

```math
|X| = a(t), \qquad c\,\frac{dT}{dt} = \sqrt{c^2 + \dot a^2}. \tag{50}
```

Then (1) induces exactly $`ds^2 = -c^2dt^2 + a(t)^2\,d\Omega_3^2`$, by the same cancellation as §5. With no matter,
$`a = b = L\cosh(ct/L)`$ gives $`\sqrt{c^2+\dot b^2} = c\cosh(ct/L)`$ and so $`cT = L\sinh(ct/L)`$:

```math
\text{(50) with } a = b \;\Longrightarrow\; \text{the embedding (4) on } H_L. \tag{51}
```

The framework is the one member of this family that is a slice $`\xi = \text{const}`$.

**Adding dust.** Keep the cosmological constant of the framework, $`\Lambda = 3\alpha^2/c^4`$, and add dust whose
density thins as $`a^{-3}`$. Measure lengths in $`L = c^2/\alpha`$ and time in $`c/\alpha`$, and write $`a' = da/du`$
with $`u = \alpha t/c`$. The Friedmann equations (20)–(21) become

```math
a'^2 = a^2 + \frac{m}{a} - 1, \qquad a'' = a - \frac{m}{2a^2}, \qquad
m \equiv \frac{\rho_m(a)\,a^3}{\rho_\Lambda\,L^3}. \tag{52}
```

The single number $`m`$ says how much matter there is: the ratio of matter to $`\Lambda`$ density at the moment the
universe has radius $`L`$. The total mass is $`2\pi^2 a^3\rho_m = 2\pi^2 m\,\rho_\Lambda L^3`$. $`m = 0`$ is the framework.

**A threshold between bounce and Big Bang.** $`a'^2 \ge 0`$ needs $`a^2 + m/a \ge 1`$. The left side is smallest at
$`a = (m/2)^{1/3}`$, where it equals $`3(m/2)^{2/3}`$. So there is a critical mass

```math
m_c = \frac{2}{3\sqrt3} \approx 0.385, \qquad \text{at which } a = \frac{1}{\sqrt3}\,L \text{ is the Einstein static universe.} \tag{53}
```

- $`m < m_c`$: a forbidden band of radii exists. The large-radius branch still **bounces**, like the framework,
  at a radius a little below $`L`$. (A second, small branch is born in a Big Bang and recollapses.)
- $`m > m_c`$: no forbidden band. The universe starts at $`a = 0`$, a **Big Bang**, and expands for ever.

A little matter leaves the framework's bounce intact. Enough matter replaces it with a Big Bang.

**Where it sits in 5D.** By (50), $`dT/du = \sqrt{a^2 + m/a}`$ and

```math
\Big(\frac{d|X|}{d(cT)}\Big)^2 = \frac{a'^2}{1 + a'^2} = 1 - \frac{1}{a^2 + m/a} < 1. \tag{54}
```

So the profile of a Big Bang universe in the $`(cT, |X|)`$ half-plane is timelike. It starts at the 5D origin
(the Big Bang is a single point of $`M^{1,4}`$) and stays **inside the future light cone** of that point, while the
framework's hyperbola lies outside it, in the Rindler wedge.

**The 5D acceleration now changes in time.** For any closed universe, the comoving observers are still geodesics
in 4D, and their 5D acceleration is still purely normal to the surface, with

```math
a_5 = \frac{|\ddot a|}{\sqrt{1 + \dot a^2/c^2}}, \qquad
\frac{a_5}{\alpha} = \frac{\big|\,a - m/(2a^2)\,\big|}{\sqrt{a^2 + m/a}} \ \text{ for (52).} \tag{55}
```

For the framework this is the constant $`\alpha`$ of (15). With matter it has a history:

- at the Big Bang, $`a_5 \to \infty`$;
- it is **zero** at $`a = (m/2)^{1/3}`$, exactly when the expansion switches from slowing down to speeding up. At that
  moment the 5D worldline is momentarily straight;
- at late times $`a_5 \to \alpha`$: the framework's value.

By §16 the 5D acceleration is what sets the temperature of the framework's horizon. Here it only approaches
$`\alpha`$ late on; a universe with matter has no exact static patch, so no exact temperature is claimed for it.

**It grows into the framework.** Let $`\delta = \lim_{t\to\infty}(T - a/c)`$; the limit exists because
$`d(cT - a)/dt \to c^2/(2\dot a)`$, which decays exponentially. Then

```math
\big(cT - c\delta\big)^2 - |X|^2 \;\longrightarrow\; -L^2 \qquad (t \to \infty). \tag{56}
```

The universe with mass approaches the framework's hyperboloid $`H_L`$, shifted in 5D time by $`\delta`$. Matter changes
only that shift and the early history. (The limit is checked numerically for several $`m`$.)

**Our universe as one member.** Take Planck-like values for a slightly closed universe:
$`\Omega_\Lambda = 0.6889`$, $`\Omega_k = -0.002`$, $`\Omega_m = 1 - \Omega_\Lambda - \Omega_k = 0.3131`$, radiation
neglected. Then today's radius is $`a_0 = L\sqrt{\Omega_\Lambda/|\Omega_k|}`$ and $`m = \Omega_m (a_0/L)^3/\Omega_\Lambda`$.
With $`H_0 = 67.4`$ km/s/Mpc:

```math
\frac{H_0}{H_\infty} = \frac{1}{\sqrt{\Omega_\Lambda}} = 1.205,\quad
a_0 = 18.56\,L,\quad m = 2.9\times10^{3},\quad t_0 = 13.83\text{ Gyr},\quad z_{\rm acc} = 0.64. \tag{57}
```

The age agrees with Planck's 13.79 Gyr to the accuracy expected without radiation, and expansion begins to speed up
at $`z \approx 0.64`$. The total mass is about $`1.5\times10^{57}`$ kg and $`\delta \approx 0.042\,L`$.

**What this says about (19).** With matter present, today's rate $`H_0`$ is not the late-time rate: $`H_\infty =
H_0\sqrt{\Omega_\Lambda} \approx 0.83\,H_0`$. Read through §17, the framework's $`\alpha`$ is

```math
\alpha = c\,H_\infty = c\,H_0\sqrt{\Omega_\Lambda} = 5.44\times10^{-10}\ \text{m/s}^2,\qquad
L = \frac{c}{H_\infty} = 17.48\ \text{Gly}, \tag{19'}
```

and $`\Lambda = 3/L^2`$ then equals the measured value exactly, removing tension 2 of §15. Identification (19) is
the special case of (19′) in which "today" is already at $`\tau\to\infty`$ (§9). Both readings are kept; the explorer
defaults to (19′).

## §18. On the other hand: the slice's acceleration and galaxy dynamics

This section is a test, not a derivation of MOND. It asks whether the 5D acceleration $`\alpha`$ of §13–§16 can set the
acceleration scale seen in galaxy rotation curves, states the one mechanism in the literature that uses exactly the
relation (49), and checks it against real galaxies.

**Bookkeeping: a cosmic acceleration with a $`2\pi`$.** From (18) and (48), $`\beta = 1/(k_BT_U) = 2\pi/(\hbar H_\infty)`$,
so $`H_\infty/2\pi = 1/(\hbar\beta)`$. Define

```math
\boxed{\;a_\infty \equiv \frac{c\,H_\infty}{2\pi} = \frac{\alpha}{2\pi} = \frac{c\,k_B\,T_U}{\hbar}
= \frac{c^2}{2\pi}\sqrt{\frac{\Lambda}{3}}\;} \tag{58}
```

the last form using $`\Lambda = 3/L^2`$ (§15). With (19′) and Planck $`H_0`$, $`a_\infty = 0.865\times10^{-10}`$ m/s².
Milgrom noted early that the MOND scale is $`a_0 \approx cH_0/2\pi \approx c^2\sqrt{\Lambda/3}/2\pi`$; the second form is
exactly (58). The fit of the radial acceleration relation (RAR) to 2693 points in 153 SPARC galaxies gives
$`a_0 = 1.20 \pm 0.02\,(\text{stat}) \pm 0.24\,(\text{sys})\times10^{-10}`$ m/s² (McGaugh, Lelli & Schombert, *PRL*
**117** (2016) 201101), so $`a_\infty/a_0 = 0.72`$: the same order, about $`1.4\sigma`$ low.

**The mechanism that uses (49): inertia from the Unruh temperature.** Milgrom, *Phys. Lett. A* **253** (1999) 273
([astro-ph/9805346](https://arxiv.org/abs/astro-ph/9805346)), proposed that inertia responds not to the temperature an
accelerated body sees in de Sitter space but to its excess over the temperature seen at rest. By (49) the two are
$`\hbar\sqrt{a^2+\alpha^2}/(2\pi ck_B)`$ and $`\hbar\alpha/(2\pi ck_B)`$, so the hypothesis reads

```math
\frac{F}{m} = \sqrt{a^2 + \alpha^2} - \alpha = a\,\mu\!\Big(\frac{a}{\alpha}\Big),\qquad
\mu(x) = \sqrt{1 + x^{-2}} - x^{-1}. \tag{59}
```

Here $`a`$ is the body's acceleration (see the caveat below on which acceleration) and the $`2\pi`$ of the
temperatures has cancelled. Setting $`F/m`$ equal to the Newtonian pull $`g_N`$ of the visible matter and solving,

```math
\boxed{\;g = \sqrt{g_N\,(g_N + 2\alpha)}\;},\qquad
g \to g_N \ (g_N \gg \alpha),\qquad g \to \sqrt{2\alpha\,g_N} \ (g_N \ll \alpha). \tag{60}
```

The second limit is the deep-MOND law with effective scale $`2\alpha`$. For a flat rotation curve far from a mass $`M`$
($`g = v^2/R`$, $`g_N = GM/R^2`$) it gives the baryonic Tully–Fisher relation

```math
v^4 = 2\alpha\,G M. \tag{61}
```

**Test against SPARC.** Using the 2693 RAR points (stellar mass-to-light 0.5 at 3.6 µm) and their listed errors on
$`g_{\rm obs}`$ (script [`verify/sparc_rar_test.py`](../verify/sparc_rar_test.py)):

| scale used in (60) | mean of $`\log g_{\rm obs} - \log g`$ | rms (dex) | reading |
|---|---|---|---|
| $`\alpha = 5.44\times10^{-10}`$ (slice) | −0.36 | 0.164 | predicts 2.3× too much gravity: fails |
| best fit, $`0.74\times10^{-10}`$ | 0.00 | 0.135 | 7.3× smaller than $`\alpha`$ |
| $`a_\infty = \alpha/2\pi = 0.865\times10^{-10}`$ | −0.02 | 0.136 | 5% too much gravity |
| Milgrom's usual curve, $`a_0 = 1.16\times10^{-10}`$ (best fit) | 0.00 | 0.133 | reference |

```math
\alpha_{\rm fit} = 0.74\times10^{-10}\ \text{m/s}^2 = 0.86\,a_\infty = \frac{\alpha}{7.3}. \tag{62}
```

**The $`2\pi`$ problem.** The mechanism (59) fixes the shape of the RAR well, but with the slice's own $`\alpha`$ it is off
by a factor of about $`2\pi`$ in the scale: galaxies want $`\alpha/2\pi`$, not $`\alpha`$. Because both temperatures in
(59) carry the same $`2\pi`$, the mechanism cannot produce it; replacing $`\alpha`$ by $`a_\infty`$ in (60) is done by
hand. Where a factor $`1/2\pi`$ would come from is open.

**The free-fall problem.** A star on a circular orbit is in free fall: its 4D proper acceleration is zero, like the
comoving observers of §13. By (49) it then sees only the rest temperature, and (59) gives no force. For (59) to act,
$`a`$ must be the star's acceleration measured against the cosmic rest frame of the slice ($`v^2/R`$), not its proper
acceleration. The embedding singles out that frame (the comoving observers, $`a_4 = 0`$, $`a_5 = \alpha`$), but nothing
in §§1–17 makes orbital motion enter $`a_5`$. This is the missing link between the slice and galaxy dynamics.

**What §18 shows.** The slice supplies a cosmic acceleration (58) of the right size, and the relation (49) it
derives is the ingredient of a known inertia mechanism whose shape fits 153 galaxies. It does not show that galaxies
respond to $`\alpha`$: the scale is off by $`2\pi`$ and the acceleration that should enter is not fixed by the geometry.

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
- The static form (44), its link to cosmic time (45), the horizon as a 5D Rindler horizon (46), the surface
  gravity $`\kappa = \alpha`$ (47), the equality $`T_H = T_U`$ (48), and the Tolman law from the 5D acceleration (49).
- With mass (§17): every closed universe embeds by (50); the critical mass (53); the timelike profile (54); the
  5D acceleration (55); the late-time approach to $`H_L`$ (56, checked numerically); and the numbers (57).
- In §18: the forms of $`a_\infty`$ (58), the solution (60) of the inertia law (59) with its two limits, and the
  Tully–Fisher form (61).

**Assumed:**

- That the observed Hubble constant $`H_0`$ is the late-time asymptote $`H_\infty = \alpha/c`$ (identification (19)).
- That the fluid sector is described by the given $`(\rho, P)`$; for $`k\ne1`$ this is two components (§14).
- That the scale factor is $`b(\tau)`$ given by (12), not some other FLRW evolution. §17 relaxes this by adding
  dust, and keeps radiation out.
- In §17, the Planck-like values $`\Omega_\Lambda`$, $`\Omega_k`$ and the reading (19′) of $`\alpha`$.
- In §18, Milgrom's hypothesis (59) that inertia follows the excess Unruh temperature, and which acceleration
  enters it.

**Imported, not derived here:**

- The temperature formulas $`T_U = \hbar a/(2\pi c k_B)`$ and $`T_H = \hbar\kappa/(2\pi c k_B)`$, and the fact that
  the 4D and 5D detectors share one quantum state, so that (36) and (48) describe the same thermal bath
  (Deser & Levin 1997, 1999).
- Observational values: $`H_0`$, $`\Omega_\Lambda`$, $`\Omega_k`$ (Planck 2018; SH0ES 2022) and CODATA 2018 constants.
- The SPARC radial acceleration data and its fit $`a_0`$ (McGaugh, Lelli & Schombert 2016; Lelli et al. 2017).

**Not claimed:**

- Any identification of $`L=c^2/\alpha`$ with a fundamental length; the model only says $`L = c/H_0 = R_H`$ after
  the identification.
- Any statement about the origin of the cosmological constant; the embedding produces the de Sitter form with
  $`\Lambda = 3/L^2`$ but does not derive $`\Lambda`$'s value independently.
- Anything about $`k=0`$ or $`k=-1`$ beyond the algebra in (24)–(30) and (37)–(41). The embedding produces
  $`k=+1`$; the general-$`k`$ forms are FLRW evaluations of the same $`b(\tau)`$ with different fluid content, not
  geometric branches, and they violate the null energy condition (§14).
- Any description of the early universe (§15, point 1).
- Any physical link between $`\alpha`$ and the MOND scale. §18 tests one proposed link and states the two steps
  (the factor $`2\pi`$ and the free-fall problem) that it does not supply.
