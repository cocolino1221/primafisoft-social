# Clipuri informative PrimafiSoft (Remotion)

Seria „Securitate online”: mascotă PrimafiSoft, scene animate, subtitrare cuvânt cu cuvânt, voce Piper (ro_RO mihai) + beat.

## Episod nou
1. `episodes/epXX.txt` – textul pentru voce (numerele în litere, ex. „unu, nouă, unu, unu”)
2. `episodes/epXX.display.txt` – același text, cum apare pe ecran (ex. „1911”)
3. `pip install piper-tts faster-whisper --break-system-packages && npm ci && ./pipeline/make_episode.sh epXX`
4. `src/episodes/epXX.tsx` – scenele (model: ep01.tsx; componente comune în `src/lib.tsx`), ancorate pe cuvinte cu `scenesFromAnchors`
5. adaugă episodul în `src/episodes/index.ts`
6. `npx remotion render src/index.ts EpXX out/epXX.mp4 --codec=h264 --crf=20 --concurrency=2 --browser-executable=<chrome-headless-shell>`
7. copiază în `../clips/`, push, programează în Metricool (blogId 8554327) cu linkul raw GitHub.
