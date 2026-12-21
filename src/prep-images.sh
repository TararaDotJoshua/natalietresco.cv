#!/bin/bash
# Builds web-sized, metadata-stripped copies of the selected photos into site/assets/img.
# Usage: bash src/prep-images.sh   (run from anywhere)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/../Photos"
OUT="$HERE/../site/assets/img"
HEADSHOT="${HEADSHOT:-$HOME/Downloads/Natalie Work/Natalie Headshot Photo.heic}"
mkdir -p "$OUT"
while IFS='|' read -r slug file; do
  [ -z "$slug" ] && continue
  magick "$SRC/$file" -auto-orient -resize '1400x1400>' -strip -interlace Plane -quality 80 "$OUT/$slug.jpg"
done < "$HERE/image-map.txt"
if [ -f "$HEADSHOT" ]; then
  sips -s format jpeg "$HEADSHOT" --out "$OUT/_headshot_tmp.jpg" >/dev/null
  magick "$OUT/_headshot_tmp.jpg" -auto-orient -resize '1400x1400>' -strip -interlace Plane -quality 84 "$OUT/headshot.jpg"
  rm "$OUT/_headshot_tmp.jpg"
fi
# 640px copies for phones and thumbnails (the build points srcset at these)
mkdir -p "$OUT/sm"
for f in "$OUT"/*.jpg; do
  magick "$f" -resize '640x>' -strip -interlace Plane -quality 78 "$OUT/sm/$(basename "$f")"
done
# width/height manifest used by the build for layout-stable <img> tags
( cd "$OUT" && echo "{" && for f in *.jpg; do magick identify -format "  \"${f%.jpg}\": [%w, %h],\n" "$f"; done | sed '$ s/,$//' && echo "}" ) > "$HERE/images.json"
echo "done: $(ls "$OUT" | wc -l) images"
