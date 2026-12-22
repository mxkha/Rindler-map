#!/usr/bin/env python3
"""Makes the three inputs the renderer needs: noise.png, sparc.json (real data) and disk.json (model galaxy).

SPARC data: RAR.mrt (Lelli, McGaugh, Schombert & Pawlowski 2017), shared with verify/sparc_rar_test.py.
"""
import json
import pathlib
import re
import urllib.request

import numpy as np
from PIL import Image
from scipy.special import i0, i1, k0, k1

# tiling noise: three independent channels
n = 1024


def fbm(beta, seed):
    r = np.random.default_rng(seed)
    f = np.fft.fftfreq(n) * n
    k = np.hypot(*np.meshgrid(f, f))
    k[0, 0] = 1
    z = np.fft.ifft2(np.fft.fft2(r.standard_normal((n, n))) * k ** (-beta) * (k > 1.5)).real
    return z / z.std()


def rank(z):
    return np.argsort(np.argsort(z.ravel())).reshape(z.shape) / z.size


ridge = np.clip(1 - np.abs(fbm(1.6, 3)) / 1.6, 0, 1) ** 2
Image.fromarray((np.dstack([rank(fbm(1.5, 1)), rank(fbm(1.35, 2)), ridge]) * 255).astype("uint8")).save("noise.png")

# SPARC radial acceleration relation: [log g_bar, log g_obs]
path = pathlib.Path("../verify/data/RAR.mrt")
if not path.exists():
    path.parent.mkdir(exist_ok=True)
    urllib.request.urlretrieve("https://astroweb.cwru.edu/SPARC/RAR.mrt", path)
rows = [[float(v) for v in s.split()] for s in path.read_text().splitlines() if re.match(r"^\s*-\d", s)]
json.dump({"rar": [[round(r[0], 2), round(r[2], 2)] for r in rows]}, open("sparc.json", "w"))
print("SPARC points:", len(rows))

# Newtonian g of an exponential disc (Freeman 1970), a Milky-Way-like shape for the rotation-curve sketch
G, MSUN, KPC = 6.674e-11, 1.989e30, 3.0857e19
M, Rd = 6e10, 2.6
R = np.linspace(0.25, 50, 160)
y = R / (2 * Rd)
g = 4 * np.pi * G * (M * MSUN / (2 * np.pi * (Rd * KPC) ** 2)) * Rd * KPC * y**2 * (i0(y) * k0(y) - i1(y) * k1(y)) / (R * KPC)
json.dump({"mw": {"R": [round(float(x), 3) for x in R], "gN": [float("%.5g" % v) for v in g]}}, open("disk.json", "w"))
