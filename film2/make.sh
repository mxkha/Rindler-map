#!/usr/bin/env bash
# Builds the whole film: inside-the-slice.mp4 and the web player inside-the-slice.html + web/. Safe to stop and rerun.
set -euo pipefail
cd "$(dirname "$0")"
JOBS=${JOBS:-4}
mkdir -p tex
[ -d node_modules/katex ] || npm install --no-audit --no-fund
python3 ../film/prepare.py
python3 prepare3d.py
node eqs.js
python3 score.py
ffmpeg -y -loglevel error -i audio/mix.wav -af volume=2.4dB -ar 48000 audio/final.wav
pids=()
for ((k = 0; k < JOBS; k++)); do node render.js part "$k" "$JOBS" 24 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
python3 check_motion.py 0 7337
python3 build.py parts
python3 build.py master
python3 build.py page
ls -la inside-the-slice.mp4
