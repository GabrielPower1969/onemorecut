#!/bin/sh
# Stand-in media for the demo, made locally with ffmpeg: a 16:9 "take" and a photo. Replace them with your own.
set -e; cd "$(dirname "$0")/../demo/public"
[ -f take.mp4 ] || ffmpeg -v error -f lavfi -i "testsrc2=size=1920x1080:rate=30:duration=13" -vf "drawbox=x=760:y=300:w=400:h=520:color=0xE6F3FF@0.9:t=fill" -pix_fmt yuv420p take.mp4
[ -f photo.jpg ] || ffmpeg -v error -f lavfi -i "testsrc=size=2400x1800:rate=1" -frames:v 1 photo.jpg
echo "demo/public: $(ls)"
