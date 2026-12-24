# The hill: the story film

An 8:46 story for people who have never done physics or maths. Alma sits blindfolded in a parked car, Leo gets out to open
a gate, and the handbrake slips. By the end the viewer can read α = c²/L = cH∞ = a₅ = κ = c²√(Λ/3) = 2πck_BT/ħ one letter at a
time. The finished video (175 MB) is too large for GitHub, so this folder holds what is needed to make it.

The two metaphors behind it, what each gets right and where each stops working, are in [`notes.md`](notes.md), with a first
sketch of the hill before and after the Rindler choice.

## Build it

Needs Python 3 (`numpy scipy pillow`), Node with Playwright and its Chromium, `npm` and `ffmpeg`. The renderer, instruments,
fonts and sky data come from [`../film3`](../film3/), so keep both folders. The satellite downloads of film 3 are not needed.

```bash
pip install numpy scipy pillow
```

```bash
./make.sh
```

Rendering takes about 15 minutes on four cores. It resumes where it stopped; delete `film/fr/` after changing a scene.

To look at single moments (in seconds), once `../film3/prepare/packages.sh` and `eqs.js` have run:

```bash
cd film && node render.js still 24 91 150
```

## Files

| Path | What it does |
|---|---|
| `film/script.py`, `film/timeline.json` | The narration line by line, and when each line starts. Picture and score follow the timeline |
| `film/paint.js` | The painted night world: car, hill, gate, Alma, Leo and whoever is pushing |
| `film/sc1.js` … `sc4.js` | The thirteen scenes |
| `film/med/` | The seven round pictures above the letters, cut from the film |
| `film/earth/` | Two GOES-19 pictures of Earth (NOAA) |
| `score.py`, `mix.py`, `master.sh` | The music: Alma's tune on violin and Leo's on cello, together only once Leo is back in the car |
| `facts.py` | Checks the numbers in the narration, and that a car on a parabolic hill follows L cosh(ατ/c) |
| `build.py`, `page.src.html`, `cards.json` | Encodes the video and builds the web player |

Render order changes the fine grain and faint stars slightly, so two builds can differ by a few brightness levels.
