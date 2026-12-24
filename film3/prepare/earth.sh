#!/usr/bin/env bash
# The 72 satellite pictures of Earth behind the opening and the flash. Not in the repository because of their size:
# downloads GOES-19 from NOAA's public archive, needs about 20 GB of disk while it runs, leaves 370 MB in film/earth/.
set -euo pipefail
cd "$(dirname "$0")/.."
[ "$(ls film/earth/*h.jpg 2>/dev/null | wc -l)" -ge 72 ] && exit 0
python3 prepare/goes.py
python3 prepare/earth.py
echo "film/earth is ready; data/goes can be deleted"
