#!/usr/bin/env bash
# Sets the loudness to -16 LUFS: mix.wav -> final.wav
set -euo pipefail
M(){ ffmpeg -hide_banner -nostats -i $1 -af loudnorm=I=-16:TP=-1.6:LRA=14:print_format=json -f null - 2>&1 | grep -E 'input_(i|tp|lra)' | tr -d '\n'; echo; }
M mix.wav | tee ln.txt; g=$(python3 -c "
import re;print(round(-16-float(re.search(r'input_i\" : \"(-?[\d.]+)',open('ln.txt').read())[1]),2))"); echo gain $g
ffmpeg -y -v error -i mix.wav -af "volume=${g}dB,aresample=192000,alimiter=limit=0.82:attack=4:release=80:level=false,aresample=48000" -c:a pcm_s16le final.wav; M final.wav
