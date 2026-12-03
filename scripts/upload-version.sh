#!/usr/bin/env bash
# Make the upload copy of a finished film: ~1/4 the size, same look after the platform re-encodes it.
# Big originals uploading from outside China to 小红书 / 抖音 / 视频号 crawl at ~100 KB/s and fail; 58 MB went in ~1 min.
# usage: scripts/upload-version.sh in.mp4 [out.mp4]
set -euo pipefail
in="$1"; out="${2:-${in%.*}-upload.mp4}"
ffmpeg -nostdin -y -loglevel error -i "$in" -c:v libx264 -preset slow -crf 27 -maxrate 1800k -bufsize 3600k \
  -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$out"
ls -lh "$out" | awk '{print $5, $NF}'
