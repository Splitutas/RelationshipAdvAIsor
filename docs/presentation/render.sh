#!/usr/bin/env bash
# Renders forge-demo.html into forge-before.png / forge-after.png with headless Chrome (2x, 430x900).
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
URL="file:///$(cygpath -m "$PWD")/forge-demo.html"
for state in before after; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=430,900 --virtual-time-budget=2000 \
    --screenshot="$(cygpath -w "$PWD/forge-$state.png")" "$URL?state=$state" 2>/dev/null
done
ls -la forge-*.png
