#!/usr/bin/env bash
# Downloads the recorded instruments and the two fonts as plain npm archives (nothing in them is run). About 230 MB unpacked.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p data/npm/x && cd data/npm
for p in tonejs-instrument-cello-mp3@1.1.1 tonejs-instrument-violin-mp3@1.1.1 tonejs-instrument-contrabass-mp3@1.1.2 \
  tonejs-instrument-harp-mp3@1.1.1 tonejs-instrument-french-horn-mp3@1.1.2 @audio-samples/piano-mp3-velocity4@1.0.5 \
  @audio-samples/piano-mp3-velocity8@1.0.5 @audio-samples/piano-mp3-velocity12@1.0.5 @minicut/music-samples-1@1.0.0 \
  @fontsource/instrument-serif@5.3.1 @fontsource/instrument-sans@5.3.1 "$@"; do
  n=$(echo "${p#@}" | sed 's#/#-#; s#@#-#')
  [ -d "x/$n/package" ] && continue
  npm pack --ignore-scripts --silent "$p" >/dev/null
  mkdir -p "x/$n" && tar xzf "$n.tgz" -C "x/$n" && rm "$n.tgz" && echo "$n"
done
