#!/bin/bash
# Attempt to convert SVGs to PNGs using rsvg-convert or inkscape if available
set -e
SVG192=public/icon-192.svg
SVG512=public/icon-512.svg
OUT192=public/icon-192.png
OUT512=public/icon-512.png
if command -v rsvg-convert >/dev/null 2>&1; then
  rsvg-convert -w 192 -h 192 "$SVG192" -o "$OUT192"
  rsvg-convert -w 512 -h 512 "$SVG512" -o "$OUT512"
  echo "Converted using rsvg-convert"
elif command -v inkscape >/dev/null 2>&1; then
  inkscape "$SVG192" --export-type=png --export-width=192 --export-filename="$OUT192"
  inkscape "$SVG512" --export-type=png --export-width=512 --export-filename="$OUT512"
  echo "Converted using inkscape"
else
  echo "No SVG rasterizer found (rsvg-convert or inkscape). Please install ImageMagick, librsvg, or inkscape." >&2
  exit 1
fi
