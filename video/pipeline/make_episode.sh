#!/usr/bin/env bash
# Usage: pipeline/make_episode.sh ep02   (needs episodes/ep02.txt = textul vocii)
set -e
EP=$1; ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"
V=pipeline/voice; mkdir -p $V
[ -f $V/ro.onnx ] || for e in onnx onnx.json; do curl -sL -o $V/ro.$e "https://huggingface.co/rhasspy/piper-voices/resolve/main/ro/ro_RO/mihai/medium/ro_RO-mihai-medium.$e"; done
python3 -m piper -m $V/ro.onnx -f /tmp/${EP}_raw.wav --length-scale 0.84 --noise-scale 0.75 --noise-w-scale 0.9 --sentence-silence 0.15 < episodes/$EP.txt
ffmpeg -loglevel error -y -i /tmp/${EP}_raw.wav -af "asetrate=22050*1.09,aresample=22050,atempo=1/1.09,highpass=f=90,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=0.08:ratio=4:attack=5:release=80,loudnorm=I=-14" -ar 48000 /tmp/${EP}_vo.wav
ffmpeg -loglevel error -y -i /tmp/${EP}_vo.wav -stream_loop -1 -i pipeline/beat.wav -filter_complex "[1]volume=0.5[m];[m][0]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=400[d];[0][d]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14" -ar 48000 public/$EP.wav
ffmpeg -loglevel error -y -i /tmp/${EP}_raw.wav -ar 16000 -ac 1 /tmp/${EP}_16.wav
python3 pipeline/align.py /tmp/${EP}_16.wav episodes/$EP.display.txt src/episodes/$EP.words.json
echo "OK: public/$EP.wav + src/episodes/$EP.words.json. Acum scrie src/episodes/$EP.tsx, adaugă-l în index.ts și randează:"
echo "npx remotion render src/index.ts ${EP^} out/$EP.mp4 --codec=h264 --crf=20 --concurrency=2"
