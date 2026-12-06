# Rindler-map

Flat five-dimensional Minkowski space, sliced in Rindler coordinates, contains a closed expanding universe.
This repository holds the derivation of that fact with every factor of $`c`$ explicit, a machine check of it, and
(next) an interactive explorer of the geometry.

## Contents

| Path | What it is |
|---|---|
| [`derivation/rindler-to-flrw.md`](derivation/rindler-to-flrw.md) | The derivation: from $`M^{1,4}`$ to the closed FLRW metric $`ds^2 = -c^2d\tau^2 + L^2\cosh^2(c\tau/L)\,d\Omega_3^2`$, its Friedmann content for any $`k`$, and its contact with observation. Equations (1)–(42). |
| [`verify/verify_derivation.py`](verify/verify_derivation.py) | Recomputes the boxed results and key steps symbolically from the embedding alone (32 checks), and prints the numbers in §15. |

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

## Roadmap: the explorer

An interactive page built on the derivation, each panel citing its equation numbers:

1. **The 5D Rindler wedge:** the $`(cT,|X|)`$ plane with the $`\xi = \text{const}`$ hyperbolae and light cone; a $`\xi`$
   slider showing the proper-time rate (14) and acceleration (15).
2. **The embedding:** de Sitter space as a hyperboloid, shown one dimension down ($`\mathrm{dS}_2 \subset M^{1,2}`$),
   with worldlines, light rays and horizons drawn on it.
3. **The cosmology:** $`b`$, $`H`$, $`\rho`$, $`P`$, $`w`$ against $`\tau`$; a $`k`$ switch showing the $`w=-1/3`$ component
   (§14); $`H_0`$ presets (Planck, SH0ES).
4. **Simulator:** launch observers and light signals and watch them cross the cosmological horizon; a "now"
   slider bounded by the $`\Omega_k`$ limit (42).
