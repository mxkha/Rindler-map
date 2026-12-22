#!/usr/bin/env bash
# Builds the whole film: the-slice.mp4 and the web player the-slice.html + web/. Safe to stop and rerun.
set -euo pipefail
cd "$(dirname "$0")"
JOBS=${JOBS:-4}
[ -d node_modules/katex ] || npm install --no-audit --no-fund
python3 prepare.py
node eqs.js
python3 score.py
ffmpeg -y -loglevel error -i audio/mix.wav -af "loudnorm=I=-16:TP=-1.5:LRA=9:measured_I=-20.6:measured_TP=-5.1:measured_LRA=3.6:measured_thresh=-31:linear=true" -ar 48000 audio/final.wav
pids=()
for ((k = 0; k < JOBS; k++)); do node render.js part "$k" "$JOBS" 24 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
python3 check_motion.py
python3 build.py parts
for i in 0 1 2 3 4 5 6 7 8; do echo "file 'web/p$i.mp4'"; done > cat.txt
ffmpeg -y -loglevel error -f concat -i cat.txt -i audio/final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart -metadata title="The Slice: a thought experiment" the-slice.mp4
python3 build.py page
ls -la the-slice.mp4
