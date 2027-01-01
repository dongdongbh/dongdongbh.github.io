#!/usr/bin/env bash
# Render the CV PDF as page images for /cv/pdf/. Run after replacing the PDF.
# Needs pdftoppm (poppler) and magick (ImageMagick).
set -euo pipefail
cd "$(dirname "$0")/.."
pdf=public/assets/pdf/Dongda-Li-CV.pdf
out=public/assets/images/cv
hash=$(sha256sum "$pdf" | cut -c1-8)
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
pdftoppm -r 200 -png "$pdf" "$tmp/page"
mkdir -p "$out"
rm -f -- "$out"/*.webp
for page in "$tmp"/page-*.png; do
  magick "$page" -define webp:lossless=true "$out/$hash-$(basename "$page" .png | sed 's/page-//').webp"
done
ls "$out"
