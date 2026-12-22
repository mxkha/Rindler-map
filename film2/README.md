# Inside the Slice: the second film

A 5:05 first-person film with two voices, seen through a cabin window: build the slice, solve its Friedmann equations
(ρ and P with the (k−1) sech² term), add mass until there is a Big Bang, watch the hidden acceleration through history,
fly into a spiral galaxy, float a mug (equivalence principle), hover at a black hole where κ = α, fall in, then the inside
of the cone (cosh on T, sinh on X), the shortcut 2L against πL, and the 2π loop. The finished video (203 MB) is too large
for GitHub, so this folder holds everything needed to make it.

## Build it

Needs Python 3 (`numpy scipy pillow`), Node with Playwright and its Chromium, and `ffmpeg`. No graphics card is needed.
It borrows `prepare.py` from [`../film`](../film/).

```bash
pip install numpy scipy pillow
```

```bash
./make.sh
```

`JOBS=8 ./make.sh` uses eight render processes. Four cores take about 40 minutes. The render resumes where it stopped;
delete `fr/` after changing a scene. The SPARC data is downloaded from astroweb.cwru.edu.

To look at single moments (in seconds) once `prepare.py`, `prepare3d.py` and `eqs.js` have run:

```bash
node render.js still 68 116 214
```

## Files

| File | What it does |
|---|---|
| `script.py` | The dialogue, line by line: scene, speaker (G guide, Y you), caption, spoken spelling, pause |
| `timeline.json` | When each line and scene starts. Picture, equations and score all follow it |
| `scenes.js` | The 19 scenes: camera, surfaces, equations, labels, charts, cabin light |
| `shaders2.js` | New here: black hole, hot plasma, star cloud, wormhole, cosmic web, cabin window |
| `shaders.js`, `gl.js`, `helpers.js`, `film.js` | The rest of the renderer, extended from the first film |
| `cabin/` | The cabin, mug and pen, already rendered, so Blender is not needed for a normal build |
| `cockpit.py`, `props.py`, `pack.py`, `homog.py` | Optional: rebuild `cabin/` with Blender's Python module (`pip install bpy`) |
| `eqs.js` | Every equation, typeset with KaTeX |
| `prepare3d.py` | 3D noise, and the displacement field that pulls matter into a web |
| `score.py` | Music and sound effects, synthesized from scratch and mixed under the voices |
| `narrate.py` | Optional: record new dialogue (`pip install sherpa-onnx`), which rewrites `timeline.json` |
| `build.py`, `page.src.html`, `cards.json` | Encodes the video and builds the web player |
| `check_motion.py` | Looks for jumps, dark stretches and frozen frames |

To rebuild the cabin (about 25 minutes): `mkdir -p tex`, then `SPP=144 python3 cockpit.py`, `python3 pack.py`,
`python3 homog.py` and `python3 props.py`. Scenes find their moments by searching for words in the script
(`w('hover', 'Same line')`), so keep those words or update the scene.

## What is exact, and what is not

- **From the derivation:** the slice, ρ and P, the bounce, the critical mass 2/(3√3) ≈ 0.385, the zero of the hidden
  acceleration, πL against 2L, and light covering at most an angle π.
- **Known physics, not from the slice:** the 1 second, 3 minute and 380,000 year stages (there is no radiation in the
  framework yet), the first stars, black holes, κ, and the Hawking and Unruh temperatures.
- **Approximate:** near a black hole's edge the time and distance part of the metric takes the Rindler form with κ in the
  place of α. The match improves towards the edge, and the sphere part is different.
- **A likeness:** upper cone as black hole, lower cone as Big Bang. The four regions match those of the full black hole
  map, but this space is flat, so nothing is crushed at the tip, and the upper cone on its own expands. In Friedmann's
  equations it has k = −1, ρ = 0, P = 0.
- **Put in by hand:** the 2π in α/2π. The gravity law is M. Milgrom's 1999 hypothesis; the 2,693 points are SPARC data.
- **Pictures:** the black hole follows light along exact Schwarzschild paths, inside the horizon too. The wormhole is drawn
  as an Ellis throat for its look only. Plasma, star cloud, galaxies and ship are invented, and glow and speeds are not to scale.

Voices: synthetic (Supertonic 3, OpenRAIL-M). Data: Lelli, McGaugh, Schombert & Pawlowski (2017).
