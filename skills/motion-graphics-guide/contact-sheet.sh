#!/usr/bin/env bash
# Contact sheets for the review loop.
# Usage:
#   ./contact-sheet.sh <video.mp4> <outdir>                      # full set
#   ./contact-sheet.sh <video.mp4> <outdir> <start> <end> <step>  # scrub strip of one transition
set -euo pipefail
V="$1"; OUT="${2:-frames}"; mkdir -p "$OUT"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
FONT=$(fc-match -f '%{file}' 'DejaVu Sans Mono' 2>/dev/null || true)
label() { echo "drawtext=fontfile=${FONT}:text='%{pts\:hms\:${1:-0}}':x=8:y=h-th-8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6"; }
LABEL=$(label 0)

if [ $# -ge 5 ]; then
  S="$3"; E="$4"; STEP="$5"
  N=$(python3 -c "import math;print(int(round(($E-$S)/$STEP))+1)")
  COLS=$(( N < 6 ? N : 6 )); ROWS=$(( (N + COLS - 1) / COLS ))
  ffmpeg -v error -y -ss "$S" -i "$V" -t "$(python3 -c "print($E-$S+0.001)")" \
    -vf "fps=1/$STEP,scale=480:-1,$(label $S),tile=${COLS}x${ROWS}:padding=4" -frames:v 1 -update 1 "$OUT/scrub_${S}_${E}.jpg"
  echo "$OUT/scrub_${S}_${E}.jpg"; exit 0
fi

# 1) overview: a tile every 0.5 s, 6 columns
N=$(python3 -c "import math;print(math.ceil($DUR/0.5))")
ROWS=$(( (N + 5) / 6 ))
ffmpeg -v error -y -i "$V" -vf "fps=2,scale=320:-1,$LABEL,tile=6x${ROWS}:padding=4" -frames:v 1 -update 1 "$OUT/sheet.jpg"
# 2) phone readability: 1 fps at 360 px wide
N1=$(python3 -c "import math;print(math.ceil($DUR))"); R1=$(( (N1 + 4) / 5 ))
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=360:-1,tile=5x${R1}:padding=4" -frames:v 1 -update 1 "$OUT/phone.jpg"
# 3) end hold: last 2.5 s every 0.25 s
ES=$(python3 -c "print(max(0,$DUR-2.5))")
ffmpeg -v error -y -ss "$ES" -i "$V" -vf "fps=4,scale=480:-1,$(label $ES),tile=5x2:padding=4" -frames:v 1 -update 1 "$OUT/end.jpg"
# 4) full-res PNG at every beat (0.5 s), offset 0.25 s so motion has settled
mkdir -p "$OUT/beats"
ffmpeg -v error -y -ss 0.25 -i "$V" -vf "fps=2" "$OUT/beats/b_%02d.png"
echo "wrote $OUT/sheet.jpg $OUT/phone.jpg $OUT/end.jpg $OUT/beats/"
