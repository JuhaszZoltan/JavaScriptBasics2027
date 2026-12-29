#!/bin/sh
# A jegyzet PDF-jének elkészítése. Használat: sh tools/build.sh   → javascript-basics.pdf
set -e
cd "$(dirname "$0")/.."
python3 tools/build_notes.py javascript-basics.md
sh tools/pdf/build_collection.sh javascript-basics.md "JavaScript a böngészőben" "A nyelv, a DOM, az űrlapok és a szerver" "JavaScript a böngészőben" "https://github.com/JuhaszZoltan/JavaScriptBasics2027/blob/main/"
rm -f javascript-basics.md
echo "kész: javascript-basics.pdf"
