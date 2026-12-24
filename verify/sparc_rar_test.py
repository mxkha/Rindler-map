#!/usr/bin/env python3
"""§18 test: the inertia law (60), g = sqrt(g_N (g_N + 2a)), against the SPARC radial acceleration relation.

Downloads RAR.mrt (Lelli, McGaugh, Schombert & Pawlowski 2017; 2693 points, 153 galaxies) from the SPARC site
into verify/data/ if it is not there, then reports the mean and rms of log g_obs - log g for several scales a.
Needs numpy and network access to astroweb.cwru.edu. Not part of CI.

    python3 verify/sparc_rar_test.py
"""
import math
import pathlib
import re
import urllib.request

import numpy as np

URL = "https://astroweb.cwru.edu/SPARC/RAR.mrt"
path = pathlib.Path(__file__).with_name("data") / "RAR.mrt"
if not path.exists():
    path.parent.mkdir(exist_ok=True)
    urllib.request.urlretrieve(URL, path)

rows = [[float(v) for v in line.split()] for line in path.read_text().splitlines() if re.match(r"^\s*-\d", line)]
gbar, _, gobs, e_gobs = np.array(rows).T
GB = 10**gbar
print(f"SPARC RAR: {len(GB)} points")

C, MPC = 299_792_458, 3.0856775814913673e22
alpha = C * math.sqrt(0.6889) * 67.4e3 / MPC  # (19'), Planck H0
a_inf = alpha / (2 * math.pi)  # (58)


def law60(a):
    return np.sqrt(GB * (GB + 2 * a))


def milgrom(a):  # McGaugh et al. 2016 fitting function, for reference
    return GB / (1 - np.exp(-np.sqrt(GB / a)))


def report(name, model):
    r = gobs - np.log10(model)
    chi2 = np.sum((r / e_gobs) ** 2)
    print(f"  {name:42s} mean {r.mean():+.3f} dex   rms {r.std():.3f}   chi2 {chi2:8.0f}")


grid = np.geomspace(1e-11, 2e-9, 4000)
best60 = grid[np.argmin([np.sum(((gobs - np.log10(law60(a))) / e_gobs) ** 2) for a in grid])]
best0 = grid[np.argmin([np.sum(((gobs - np.log10(milgrom(a))) / e_gobs) ** 2) for a in grid])]
report(f"(60) with alpha = {alpha:.3e}", law60(alpha))
report(f"(60) best fit a = {best60:.3e}", law60(best60))
report(f"(60) with a_inf = alpha/2pi = {a_inf:.3e}", law60(a_inf))
report(f"Milgrom's usual curve, best a0 = {best0:.3e}", milgrom(best0))
print(f"  alpha / best fit = {alpha / best60:.2f},  best fit / a_inf = {best60 / a_inf:.2f}")
