#!/usr/bin/env bash
# Optional: rebuilds every data file in film/ from the public archives (about 10 GB). The results are already in the repository.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p data
bash prepare/packages.sh d3-celestial@0.7.35
python3 prepare/download.py
for f in SPARC_Lelli2016c.mrt MassModels_Lelli2016c.mrt RAR.mrt; do [ -f "data/$f" ] || curl -fsS -o "data/$f" "https://astroweb.cwru.edu/SPARC/$f"; done
python3 prepare/jades.py f090w f150w f200w f277w f444w
python3 prepare/atlas.py
python3 prepare/ugc.py
for a in ugc cmb stars sparc; do python3 prepare/assets.py "$a"; done
python3 prepare/sparc.py
python3 prepare/desi.py
python3 prepare/glm.py
python3 prepare/pts.py
python3 prepare/strip.py
