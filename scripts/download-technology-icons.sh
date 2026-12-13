#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="$ROOT/public/icons/technologies"
REPO=https://github.com/devicons/devicon.git
REF="${DEVICON_REF:-$(git ls-remote "$REPO" refs/heads/master | cut -f1)}"
[[ "$REF" =~ ^[0-9a-f]{40}$ ]] || { echo 'Invalid Devicon revision' >&2; exit 1; }
BASE="https://raw.githubusercontent.com/devicons/devicon/$REF"
TEMP="$(mktemp -d)"
trap 'rm -rf "$TEMP"' EXIT
fetch() { curl --fail --silent --show-error --location --retry 2 --connect-timeout 15 --max-time 60 "$1" -o "$2"; }
icon() {
  echo "Downloading $1"
  fetch "$BASE/icons/$1/$2.svg" "$TEMP/$1.svg"
  grep -q '<svg' "$TEMP/$1.svg"
}
icon go go-original-wordmark
icon python python-original
icon javascript javascript-original
icon typescript typescript-original
icon nodejs nodejs-original
icon angular angular-original
icon vuejs vuejs-original
icon tailwindcss tailwindcss-original
icon postgresql postgresql-original
icon mongodb mongodb-original
icon docker docker-original
icon git git-original
icon github github-original
icon linux linux-original
icon postman postman-original
fetch "$BASE/LICENSE" "$TEMP/LICENSE"
printf 'Source: https://github.com/devicons/devicon\nRevision: %s\nLogos belong to their respective owners.\n' "$REF" > "$TEMP/SOURCE.txt"
mkdir -p "$TARGET"
cp "$TEMP/"*.svg "$TEMP/LICENSE" "$TEMP/SOURCE.txt" "$TARGET/"
echo "Installed 15 SVG icons at $TARGET"
