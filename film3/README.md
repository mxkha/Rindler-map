# The slice: the documentary

A 10:20 narrated documentary in fourteen chapters. It starts with an empty flat space, makes one choice, ξ = L, and follows
α from the edge of the universe to the stars in a galaxy, ending on the open 2π problem. Every picture of the sky is real
data; only the geometry is drawn. The finished video (250 MB) is too large for GitHub, so this folder holds what is needed
to make it.

## Build it

Needs Python 3 (`numpy scipy pillow requests h5py`), Node with Playwright and its Chromium, `npm` and `ffmpeg`. No graphics
card is needed.

```bash
pip install numpy scipy pillow requests h5py
```

```bash
./make.sh
```

`JOBS=8 ./make.sh` uses eight render processes. The render resumes where it stopped; delete `film/fr/` after changing a
scene. The first run downloads the instruments and fonts (230 MB) and 72 satellite pictures of Earth from NOAA. The Earth
step needs about 20 GB of free disk while it works and leaves 370 MB.

To look at single moments (in seconds), once `prepare/packages.sh`, `prepare/earth.sh` and `eqs.js` have run:

```bash
cd film && node render.js still 47 150 260
```

## Files

| Path | What it does |
|---|---|
| `film/script.py`, `film/timeline.json` | The narration line by line, and when each line starts. Picture and score follow the timeline |
| `film/sc1.js` … `sc4.js` | The fourteen chapters |
| `film/gl.js`, `shaders*.js`, `core.js`, `doc.js`, `caption.js`, `render.js` | The renderer, shared with [`film4`](../film4/) |
| `film/eqs.js` | Every equation, typeset with KaTeX |
| `film/ring.py` | Lays out frames of the film itself for the last chapter |
| `film/*.jpg`, `*.bin`, `*.json` | Sky data, already prepared |
| `film/narrate.py`, `voice.py` | Optional: record new lines (`pip install sherpa-onnx`), which rewrites the timeline |
| `score.py`, `instr.py`, `mix.py` | The music, played on recorded instruments, and the mix |
| `motion.py` | Looks for jumps and flicker |
| `build.py`, `page.src.html`, `cards.json` | Encodes the video and builds the web player |
| `prepare/` | How the data was made. `packages.sh` and `earth.sh` run on every fresh build; `all.sh` is optional and rebuilds the rest from about 10 GB of public archives (also needs `astropy astropy-healpix h5py pyarrow fsspec aiohttp pandas`) |

## Sources

- **Earth and lightning:** GOES-19, NOAA, 21 and 22 December 2026.
- **Stars:** Hipparcos (ESA), through d3-celestial. **Oldest light:** WMAP nine-year map (NASA).
- **Deep field:** James Webb JADES DR2 (NASA, ESA, CSA), 30,469 galaxies at their measured distances.
- **Galaxy map:** DESI Data Release 1. **Rubin's Galaxy, UGC 2885:** Hubble (NASA, ESA, B. Holwerda), bright star streaks painted out.
- **Rotation speeds:** SPARC (Lelli, McGaugh and Schombert), 2,693 points in 153 galaxies.
- **Instruments:** Salamander Grand Piano by Alexander Holm (CC BY), VSCO 2 Community Edition (CC0), tonejs-instruments. The narration is synthetic.

## What is open

The 2π in α/2π was put in by hand. A star in orbit falls freely, so it should not feel this at all. The planets should feel a
small extra pull that nobody has found. The gravity law rests on Milgrom's 1999 guess, which is not a theorem.
