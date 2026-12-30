#!/bin/sh
# Cuts the five clips of the hero out of the two reels and slows them down smoothly.
# usage: sh cut.sh <ai-everything reel.mp4> <women's panel reel.mp4>     (needs ffmpeg)
set -e
A=$(realpath "$1") W=$(realpath "$2")
cd "$(dirname "$0")"
MORE=mi_mode=mci:mc_mode=obmc:me_mode=bidir:me=epzs:vsbmc=0
cut() { # name, reel, start, length, crop and size, pictures a second
  mkdir -p "work/$1"
  ffmpeg -v error -y -ss "$3" -t "$4" -i "$2" -vf "$5,minterpolate=fps=$6:$MORE" "work/$1/%03d.png"
  echo "$1: $(ls "work/$1" | wc -l) pictures"
}
cut speaker "$A" 8.5 1.767 "scale=608:1080:flags=lanczos" 120
cut speaker-close "$A" 8.98 1.29 "crop=516:800:204:336" 180
cut face "$A" 12.70 0.60 "crop=584:860:136:195,scale=432:636:flags=lanczos" 240
cut vehicle "$A" 16.66 0.58 "crop=560:560:0:484" 240
# this reel repeats a picture five times; those are left out, or the movement would stutter
cut panel "$W" 9.65 1.75 "select='not(between(t\,0.40\,0.43)+between(t\,0.60\,0.63)+between(t\,0.80\,0.83)+between(t\,1.00\,1.03)+between(t\,1.20\,1.23))',crop=552:880:'160-120*t/1.75':400,scale=432:688:flags=lanczos" 120
