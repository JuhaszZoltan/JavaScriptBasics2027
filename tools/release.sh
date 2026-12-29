#!/bin/sh
# Egy kiadás letölthető fájljai a release mappába: a jegyzet PDF-je, a mintakód és a feladatok fájljai egy-egy zipben.
# Használat: sh tools/release.sh 0.13.0
# A zipek a legutóbbi commitból készülnek (git archive), ezért commit után futtasd.
set -e
cd "$(dirname "$0")/.."
V="$1"
if [ -z "$V" ]; then echo "Használat: sh tools/release.sh <verzió, például 0.13.0>"; exit 1; fi
if ! grep -q "^## $V$" CHANGELOG.md; then echo "A CHANGELOG.md-ben nincs ilyen verzió: $V"; exit 1; fi
mkdir -p release
sh tools/build.sh
mv javascript-basics.pdf "release/JavaScriptBasicsNotes2027ByJZv$V.pdf"
git archive --format=zip --add-file=LICENSE -o "release/JavaScriptBasicsSamples2027ByJZv$V.zip" HEAD:samples
git archive --format=zip --add-file=LICENSE -o "release/JavaScriptBasicsFiles2027ByJZv$V.zip" HEAD:files
ls -l release
