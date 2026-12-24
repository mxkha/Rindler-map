#!/usr/bin/env bash
# Builds the whole film: out/the-hill.mp4 and the web player in out/. Safe to stop and rerun. Uses ../film3 for the engine and data.
set -euo pipefail
cd "$(dirname "$0")"
JOBS=${JOBS:-4}
mkdir -p out/web
[ -d node_modules/katex ] || npm install --no-audit --no-fund
bash ../film3/prepare/packages.sh
(cd film && node eqs.js)
python3 facts.py
python3 score.py
python3 mix.py
bash master.sh
pids=()
for ((k = 0; k < JOBS; k++)); do (cd film && node render.js part "$k" "$JOBS" 24) & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
python3 ../film3/motion.py 0 12634
for k in 0 1 2 3; do python3 build.py enc "$k"; done
python3 build.py join
python3 build.py page
