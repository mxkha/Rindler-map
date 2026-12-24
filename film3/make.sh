#!/usr/bin/env bash
# Builds the whole film: out/the-slice-documentary.mp4 and the web player in out/. Safe to stop and rerun.
set -euo pipefail
cd "$(dirname "$0")"
JOBS=${JOBS:-4}
mkdir -p out/web
[ -d node_modules/katex ] || npm install --no-audit --no-fund
bash prepare/packages.sh
bash prepare/earth.sh
(cd film && node eqs.js)
python3 score.py
python3 mix.py
ffmpeg -y -loglevel error -i mix.wav -af "volume=1.7dB,alimiter=limit=0.82:attack=4:release=80:level=false" -ar 48000 final.wav
render() { local pids=() p; for ((k = 0; k < JOBS; k++)); do (cd film && BLK=8 node render.js part "$k" "$JOBS" 24 "$@") & pids+=($!); done; for p in "${pids[@]}"; do wait "$p"; done; }
render 0 550.41
(cd film && python3 ring.py) # the last chapter flies past frames of the film itself, so they must exist first
render 550.4
python3 motion.py 0 14897
for k in 0 1 2 3; do python3 build.py enc "$k"; done
python3 build.py join
python3 build.py page
