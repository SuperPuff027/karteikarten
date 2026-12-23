#!/bin/sh
# Wandelt eine PDF-Zusammenfassung in Seitenbilder für die App um.
# Aufruf: tools/zusammenfassung.sh datei.pdf zusammenfassungen/<name>/ [dpi]
# Auflösung (dpi) optional als drittes Argument, z. B. 220 für klein gedruckte Querformat-Seiten (Standard: 150)
# Danach Eintrag in zusammenfassungen.js ergänzen (pages, width, height, toc).
set -e
pdf="$1"; out="$2"; tmp=$(mktemp -d)
mkdir -p "$out"
pdftoppm -r "${3:-150}" -png "$pdf" "$tmp/p"
python3 -I - "$tmp" "$out" <<'PY'
import sys, glob, os
from PIL import Image
tmp, out = sys.argv[1], sys.argv[2]
for i, f in enumerate(sorted(glob.glob(tmp + '/p-*.png')), 1):
    im = Image.open(f).convert('RGB')
    im.save(os.path.join(out, f's{i:02d}.webp'), 'WEBP', quality=80, method=6)
print('Seiten:', i, 'Größe:', im.size)
PY
rm -rf "$tmp"
