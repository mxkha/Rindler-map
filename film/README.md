# The Slice: the film

A 6:50 narrated film that walks through the derivation as a thought experiment: flat 5D space, the ξ surfaces,
Rindler's choice, the expanding slice, the hidden acceleration α, the horizon and its temperature, the 2π, and
the galaxy test of §18, ending on what is still open. The finished video (132 MB) is too large for GitHub, so this
folder holds everything needed to make it.

## Build it

Needs Python 3 (`numpy scipy pillow`), Node with Playwright and its Chromium, and `ffmpeg`. No graphics card is needed.

```bash
pip install numpy scipy pillow
```

```bash
./make.sh
```

`JOBS=8 ./make.sh` uses eight render processes. Four cores take about 30 minutes. The render resumes where it stopped;
delete `fr/` after changing a scene. The SPARC data is downloaded from astroweb.cwru.edu.

To look at single moments (in seconds) instead of the whole film, after one run of `prepare.py` and `eqs.js`:

```bash
node render.js still 54 172 352
```

## Files

| File | What it does |
|---|---|
| `script.py` | The narration, line by line, with spoken spellings (ξ, τ, Unruh) and pauses |
| `timeline.json` | When each line and scene starts. Picture, equations and score all follow it |
| `scenes.js` | The 19 scenes: camera, surfaces, equations, labels, charts |
| `shaders.js`, `gl.js`, `film.js` | The renderer: quadric surfaces, planet, galaxy, ship, stars, bloom and film grain |
| `eqs.js` | Every equation, typeset with KaTeX |
| `score.py` | The music, synthesized from scratch and mixed under the voice |
| `narrate.py`, `voice.py` | Optional: record new narration (`pip install sherpa-onnx`), which rewrites `timeline.json` |
| `build.py`, `page.src.html` | Encodes the video and builds the web player |
| `check_motion.py` | Looks for jumps between frames |

Changing a line in `script.py` means running `narrate.py`, then `make.sh`. Scenes find their moments by searching for
words in the script (`at(9, 'Pick the')`), so keep those words or update the scene.

## Exact and artistic

- The surfaces, cone, sphere, triangle and fading galaxies are drawn from the equations. Two of the four space
  directions are hidden.
- The 2,693 points are the SPARC radial acceleration relation. The rotation curve is a typical shape, not a named galaxy.
- The planet, ship and spiral galaxy are invented. Sizes, clock speeds and brightness are not to scale, and the horizon's
  glow is hugely exaggerated (really about 2 × 10⁻³⁰ K).
- The inertia law is M. Milgrom's 1999 hypothesis. The film's last open point, an unobserved extra pull on the planets,
  is not derived or checked in this repository yet.

Narration: synthetic voice (Supertonic 3, OpenRAIL-M). Data: Lelli, McGaugh, Schombert & Pawlowski (2017).
