#!/usr/bin/env bash
# Rebuild the static page and publish site/ to the existing here.now slug.
# Does not print secrets. Relies on the standard here.now credentials lookup.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SLUG="onyx-cosmos-5mzn"
SITE="$ROOT/site"

python3 "$ROOT/build_page.py"

find_publish() {
  local p
  for p in \
    /home/box/agent-data/plugins/cache/cursor-public/here_now/*/skills/here-now/scripts/publish.sh \
    /home/box/sand-data/plugins/cache/cursor-public/here_now/*/skills/here-now/scripts/publish.sh
  do
    if [[ -x "$p" ]]; then
      echo "$p"
      return 0
    fi
  done
  return 1
}

PUBLISH="$(find_publish)" || {
  echo "error: could not find here.now publish.sh in the plugin cache" >&2
  exit 1
}

# Publish only site/, never the parent folder (raw files and state must stay private).
"$PUBLISH" "$SITE" --slug "$SLUG" --client cursor --title "Instantly PULSE-1: 7-day field report"
