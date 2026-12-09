# Word timestamps (faster-whisper) aliniate pe textul afișat (episodes/epXX.display.txt)
import sys, json, re, difflib, wave, numpy as np
from faster_whisper import WhisperModel
wav, disp_path, out = sys.argv[1:4]
w = wave.open(wav); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(a, language="ro", word_timestamps=True)
M = []
for s in segs:
    for x in s.words:
        t = x.word.strip()
        if t.startswith("-") and M: M[-1]["w"] += t; M[-1]["e"] = x.end
        else: M.append({"w": t, "s": x.start, "e": x.end})
disp = open(disp_path).read().split()
norm = lambda s: re.sub(r"[^a-zăâîșț0-9]", "", s.lower())
sm = difflib.SequenceMatcher(a=[norm(x["w"]) for x in M], b=[norm(x) for x in disp], autojunk=False)
T = [None] * len(disp)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1): T[j1 + k] = (M[i1 + k]["s"], M[i1 + k]["e"])
    elif tag == "replace":
        s, e, n = M[i1]["s"], M[i2 - 1]["e"], j2 - j1
        for k in range(n): T[j1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
for i, t in enumerate(T):
    if t is None:
        p = next((T[j] for j in range(i - 1, -1, -1) if T[j]), (0, 0)); T[i] = (p[1], p[1] + 0.2)
json.dump([{"w": d, "s": round(t[0], 2), "e": round(t[1], 2)} for d, t in zip(disp, T)], open(out, "w"), ensure_ascii=False)
print("aligned", len(disp), "words")
