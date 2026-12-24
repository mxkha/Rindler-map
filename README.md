# Rindler-map

Flat five-dimensional Minkowski space, sliced in Rindler coordinates, contains a closed expanding universe.
This repository holds the derivation of that fact with every factor of $`c`$ explicit, a machine check of it, and
an interactive explorer of the geometry.

## Contents

| Path | What it is |
|---|---|
| [`derivation/rindler-to-flrw.md`](derivation/rindler-to-flrw.md) | The derivation: from $`M^{1,4}`$ to the closed FLRW metric $`ds^2 = -c^2d\tau^2 + L^2\cosh^2(c\tau/L)\,d\Omega_3^2`$, its Friedmann content for any $`k`$, and its contact with observation. Equations (1)–(62), including the version with mass (§17) and a test of the slice's acceleration against galaxy rotation data (§18). |
| [`verify/verify_derivation.py`](verify/verify_derivation.py) | Recomputes the boxed results and key steps symbolically from the embedding alone (62 checks), and prints the numbers in §15. |
| [`verify/sparc_rar_test.py`](verify/sparc_rar_test.py) | §18: tests the inertia law (60) against the 2693-point SPARC radial acceleration relation. Downloads the data; needs numpy and network access, so it is not part of CI. |
| [`explorer/`](explorer/) | The interactive explorer: four linked panels over one time slider. Static files, no build step. |
| [`film/`](film/) | The source of *The Slice*, a 6:50 narrated film of the whole chain, from flat 5D space to the open 2π problem. |
| [`film2/`](film2/) | The source of *Inside the Slice*, a 5:05 first-person film: the Friedmann equations of the slice, the Big Bang with mass, κ = α at a black hole, the cone, and the 2π loop. |
| [`film3/`](film3/) | The source of *The slice*, a 10:20 documentary of the whole framework told with real satellite, telescope and galaxy data. |
| [`film4/`](film4/) | The source of *The hill*, an 8:46 story that explains the framework to people who have never done physics, and the notes on its metaphors. |

## The result in one paragraph

Embed $`cT = \xi\sinh(\alpha\tau/c)`$, $`X^A = \xi\cosh(\alpha\tau/c)\,n^A`$ with $`n^A`$ on $`S^3`$. The flat 5D metric
becomes $`ds_5^2 = d\xi^2 + \xi^2\,ds^2_{\mathrm{dS}_4}`$. On the slice $`\xi = L = c^2/\alpha`$, where $`\tau`$ is
proper time, the induced metric is closed FLRW with $`b(\tau) = L\cosh(c\tau/L)`$ and
$`H = (\alpha/c)\tanh(\alpha\tau/c) \to \alpha/c`$. Identifying that limit with $`H_0`$ gives $`\alpha = cH_0 \approx
6.5\times10^{-10}`$ m/s² and $`L = c/H_0 \approx 14.5`$ Gly. The 5D acceleration $`\alpha`$ is normal to the slice,
so observers in the universe never feel it.

## Running the checks

```bash
pip install sympy
python3 verify/verify_derivation.py
```

The same checks run on every push (`.github/workflows/verify.yml`).

## The explorer

Every panel shares one cosmic-time slider and cites the equations it draws.

The page runs on autopilot: time loops through the whole history, the ξ slice breathes across the wedge, the
planner's galaxy drifts between 1 and 40 Gly, the hyperboloid turns and fires light flashes, and in mass mode
the mass sweeps from "still bounces", past the critical mass, to a Big Bang. Touching a control takes it over
(time and the surface for a few seconds, ξ, the galaxy and the mass until **Auto** is pressed again). With
reduced motion requested, the page starts paused.

1. **The 5D Rindler wedge:** the $`(cT,|X|)`$ plane with the $`\xi = \text{const}`$ hyperbolae and light cone; a $`\xi`$
   slider showing the proper-time rate (14) and the 5D acceleration (15).
2. **The universe as a surface:** de Sitter space one dimension down ($`\mathrm{dS}_2 \subset M^{1,2}`$), which you
   can rotate. Light rays and the observer's horizons are straight lines on it. Flash light from the observer.
3. **What fills it:** $`b`$, $`H`$, $`\rho`$, $`P`$, $`w`$ against $`\tau`$, with a $`k`$ switch that shows the
   $`w=-1/3`$ component (§14) and where the energy conditions fail (40)–(41).
4. **Light journey planner:** the conformal diagram with our event horizon. Pick a galaxy by distance: when its
   light reaching us left and its redshift, when a signal sent now arrives, the last chance to send, and how
   fast it recedes.

5. **On the other hand: the framework with mass** (§17): switch **Universe → With mass** and set the mass $`m`$
   (presets run from none, through "still bounces" and the critical mass, to our universe). Every panel then
   shows the mass universe in green beside the framework, and a table compares the two, each at its own today:
   how it begins, its age, today's expansion rate, when it began speeding up, its 5D acceleration (55), its
   event horizon, and the shared de Sitter future (56).

In the framework, "Today" is the earliest time allowed by the curvature limit (42); with mass, it is when the
expansion rate equals the measured $`H_0`$ (57). $`H_0`$ presets are Planck 2018 and SH0ES 2022. The reading of
$`\alpha`$ can be (19), $`\alpha = cH_0`$, or (19′), $`\alpha = cH_0\sqrt{\Omega_\Lambda}`$; the default is (19′), and the
mass model always uses it.

Run it locally. ES modules need a server, not `file://`:

```bash
cd explorer
python3 -m http.server 8000
```

Then open http://localhost:8000. To publish, point Cloudflare Pages (or GitHub Pages) at the `explorer/`
folder; there is no build command.

The maths is in [`explorer/js/model.js`](explorer/js/model.js) and is tested against the derivation's numbers:

```bash
node --test explorer/test/*.test.mjs
```
