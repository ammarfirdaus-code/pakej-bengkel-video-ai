#!/usr/bin/env bash
# PASANG-MAC.sh - pasang semua alat enjin video (macOS)
# Cara jalan (Terminal, dari folder pakej):   bash 00_PASANG/PASANG-MAC.sh
# Tambah --remotion untuk pasang Remotion Skills (pilihan; Remotion perlukan macOS 15 atau lebih baharu).
# Selamat dijalankan berulang kali: alat yang sudah ada akan dilangkau.
set -u
AKAR="$(cd "$(dirname "$0")/.." && pwd)"
tajuk() { printf "\n== %s ==\n" "$1"; }

if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew tiada. Pasang dahulu dari https://brew.sh (salin arahan di laman itu ke Terminal), kemudian jalankan semula skrip ini."
  exit 1
fi

tajuk "1/5 Alat asas (Git, Node.js, Python, FFmpeg, GitHub CLI)"
for pasangan in "git:git" "node:node" "python3:python@3.12" "ffmpeg:ffmpeg" "gh:gh"; do
  cmd="${pasangan%%:*}"; formula="${pasangan##*:}"
  if command -v "$cmd" >/dev/null 2>&1; then echo "[ada]    $cmd"; else echo "[pasang] $formula ..."; brew install "$formula"; fi
done
major="$(node -v 2>/dev/null | sed 's/^v\([0-9]*\).*/\1/')"
if [ "${major:-0}" -lt 22 ]; then echo "Node.js terlalu lama. Naik taraf: brew upgrade node"; fi

tajuk "2/5 Pustaka enjin video (GSAP, Playwright, Chromium)"
( cd "$AKAR/ENJIN-VIDEO" && npm install --no-audit --no-fund && npx --yes playwright install chromium )

tajuk "3/5 Alat transkrip dan Excel (faster-whisper, openpyxl)"
python3 -m pip install --upgrade pip 2>/dev/null
python3 -m pip install faster-whisper openpyxl || python3 -m pip install --user --break-system-packages faster-whisper openpyxl

tajuk "4/5 Remotion Skills (pilihan)"
if [ "${1:-}" = "--remotion" ]; then npx -y skills@latest add remotion-dev/skills -g -y; else echo "Dilangkau. Untuk pasang: bash 00_PASANG/PASANG-MAC.sh --remotion"; fi

tajuk "5/5 Semak"
node "$AKAR/00_PASANG/semak.js"
