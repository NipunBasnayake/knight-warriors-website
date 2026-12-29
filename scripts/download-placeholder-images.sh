#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/public/images/placeholders"
mkdir -p "$OUT"

fetch() {
  local name="$1" url="$2"
  echo "Downloading $name ..."
  if curl --fail --location --retry 2 --retry-delay 1 --user-agent "KnightWarriorsWebsiteAssetSetup/1.0" "$url" --output "$OUT/$name"; then
    if command -v file >/dev/null 2>&1; then file "$OUT/$name"; fi
  else
    echo "WARNING: Could not download $name. See docs/ASSET_MANIFEST.md for the source URL." >&2
    rm -f "$OUT/$name"
  fi
}

fetch "stock-classroom-learning.jpg" "https://images.pexels.com/photos/8465433/pexels-photo-8465433.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8465433.jpg&fm=jpg"
fetch "stock-students-coaching.jpg" "https://images.pexels.com/photos/8466017/pexels-photo-8466017.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8466017.jpg&fm=jpg"
fetch "stock-tournament-action.jpg" "https://images.pexels.com/photos/28397727/pexels-photo-28397727.jpeg?cs=srgb&dl=pexels-oskelaq-28397727.jpg&fm=jpg"
fetch "stock-tournament-overview.jpg" "https://images.pexels.com/photos/29595922/pexels-photo-29595922.jpeg?cs=srgb&dl=pexels-anilknhk-29595922.jpg&fm=jpg"
fetch "stock-chess-pieces-grey.jpg" "https://unsplash.com/photos/EHzVStpohCg/download?force=true"
fetch "stock-chess-pieces-dark.jpg" "https://unsplash.com/photos/Qiy1jeG9m-o/download?force=true"

echo "Finished attempting stock placeholder downloads. Check each file and keep docs/ASSET_MANIFEST.md with the project."
