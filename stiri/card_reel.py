#!/usr/bin/env python3
"""Card-știre -> Reel 9:16 cu voce (Instagram/Facebook Reel, TikTok, YouTube Short).

Folosire (din rădăcina repository-ului):
    python3 stiri/card_reel.py <slug>
Are nevoie de:
    stiri/<slug>_1.jpg, stiri/<slug>_2.jpg   (cardurile 1080x1350)
    stiri/<slug>.voice.txt, cu formatul:
        HOOK: Te sună „suportul” Coinbase?        <- textul mare de sus, cum apare pe ecran
        LABEL: SFATUL ZILEI                       <- opțional (implicit: ȘTIREA ZILEI)
        ---
        textul vocii pentru imaginea 1 (fonetic pentru Piper: numere în litere, „uai-fai” etc.)
        ---
        textul vocii pentru imaginea 2 (ce faci acum + 1911)
Rezultat: clips/stire_<slug>.mp4 (~25-40 s) + clips/stire_<slug>_cover.jpg
Dependențe: pip install piper-tts --break-system-packages; ffmpeg; python playwright;
            fonturi Inter în /home/claude/fonts (le descarcă singur dacă lipsesc).
"""
import json, os, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.path.join(ROOT, "video/pipeline/voice")
BEAT = os.path.join(ROOT, "video/pipeline/beat.wav")
FONTS = "/home/claude/fonts/fontsource-inter-5.3.0"
W, H, FPS = 1080, 1920, 30
BAND_H, CARD_Y = 470, 470


def sh(cmd, **kw):
    return subprocess.run(cmd, shell=True, check=True, **kw)


def dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", path], capture_output=True, text=True, check=True).stdout
    return float(json.loads(out)["format"]["duration"])


def ensure_assets():
    if not os.path.exists(os.path.join(VOICE, "ro.onnx")):
        os.makedirs(VOICE, exist_ok=True)
        for e in ("onnx", "onnx.json"):
            sh(f'curl -sL -o {VOICE}/ro.{e} "https://huggingface.co/rhasspy/piper-voices/resolve/main/ro/ro_RO/mihai/medium/ro_RO-mihai-medium.{e}"')
    if not os.path.exists(FONTS):
        os.makedirs("/home/claude/fonts", exist_ok=True)
        sh("cd /home/claude/fonts && npm pack @fontsource/inter@5.3.0 >/dev/null 2>&1 && mkdir -p fontsource-inter-5.3.0 && tar xzf fontsource-inter-5.3.0.tgz -C fontsource-inter-5.3.0 --strip-components=1")


def voice(text, out, tmp):
    raw = os.path.join(tmp, os.path.basename(out) + ".raw.wav")
    p = subprocess.run([sys.executable, "-m", "piper", "-m", f"{VOICE}/ro.onnx", "-f", raw, "--length-scale", "0.84", "--noise-scale", "0.75", "--noise-w-scale", "0.9", "--sentence-silence", "0.15"], input=text.encode(), capture_output=True)
    if p.returncode:
        sys.exit("piper a eșuat: " + p.stderr.decode()[-500:])
    # same voice chain as video/pipeline/make_episode.sh
    sh(f'ffmpeg -loglevel error -y -i {raw} -af "asetrate=22050*1.09,aresample=22050,atempo=1/1.09,highpass=f=90,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=3,acompressor=threshold=0.08:ratio=4:attack=5:release=80" -ar 48000 -ac 1 {out}')


def render_pngs(hook, tmp, label="ȘTIREA ZILEI"):
    from playwright.sync_api import sync_playwright
    fonts = "".join(f'<link rel="stylesheet" href="file://{FONTS}/{w}.css">' for w in (500, 700, 800))
    base = "*{margin:0;padding:0;box-sizing:border-box}body{font-family:Inter;background:#0b0f16;color:#fff;overflow:hidden}"
    band = f"""<!doctype html><html><head><meta charset=utf-8>{fonts}<style>{base}
    body{{width:{W}px;height:{BAND_H}px;display:flex;flex-direction:column;justify-content:center;padding:70px 70px 20px}}
    .t{{font-family:'DejaVu Sans Mono',monospace;color:#e8743b;font-size:30px;letter-spacing:4px;margin-bottom:26px}}
    h1{{font-weight:800;font-size:76px;line-height:1.08;letter-spacing:-2px}}</style></head>
    <body><div class=t>SECURITATE ONLINE · {label}</div><h1 id=h>{hook}</h1></body></html>"""
    end = f"""<!doctype html><html><head><meta charset=utf-8>{fonts}<style>{base}
    body{{width:{W}px;height:{H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#17171c}}
    .n{{font-weight:800;font-size:92px;letter-spacing:-2px}}.s{{font-weight:500;font-size:36px;color:#bdbdc7;margin-top:18px}}
    .b{{margin-top:80px;background:#e8743b;font-weight:800;font-size:60px;padding:24px 48px;border-radius:24px;border:5px solid #14141a}}
    .d{{font-weight:500;font-size:36px;color:#bdbdc7;margin-top:28px}}</style></head>
    <body><div class=n>PrimafiSoft</div><div class=s>Securitate și IT, pe înțelesul tuturor</div>
    <div class=b>👉 Dă follow @primafisoft</div><div class=d>Un sfat nou de securitate în fiecare zi</div></body></html>"""
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, html, (w, h) in (("band", band, (W, BAND_H)), ("end", end, (W, H))):
            pg = b.new_page(viewport={"width": w, "height": h})
            f = os.path.join(tmp, name + ".html")
            open(f, "w").write(html)
            pg.goto("file://" + f)
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(300)
            if name == "band":
                # shrink the hook until it fits in 3 lines
                for size in (76, 68, 60, 54):
                    pg.evaluate(f"document.getElementById('h').style.fontSize='{size}px'")
                    if pg.evaluate("document.getElementById('h').getBoundingClientRect().bottom") <= BAND_H - 24:
                        break
                else:
                    sys.exit("HOOK prea lung: scurtează-l (max ~3 rânduri)")
            pg.screenshot(path=os.path.join(tmp, name + ".png"))
        b.close()


def segment(img, seconds, band, out, zoom_in=True):
    n = int(round(seconds * FPS))
    z = "1+0.045*on/{n}" if zoom_in else "1.045-0.045*on/{n}"
    z = z.format(n=n)
    sh(f'ffmpeg -loglevel error -y -f lavfi -i color=c=0x0b0f16:s={W}x{H}:r={FPS} -i {band} -i {img} '
       f'-filter_complex "[2]scale={W}:1350,zoompan=z=\'{z}\':x=\'iw/2-(iw/zoom/2)\':y=\'ih/2-(ih/zoom/2)\':d={n}:s={W}x1350:fps={FPS}[c];'
       f'[0][1]overlay=0:0[b];[b][c]overlay=0:{CARD_Y}:shortest=1,format=yuv420p[v]" '
       f'-map "[v]" -frames:v {n} -c:v libx264 -preset veryfast -crf 20 {out}')


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    slug = sys.argv[1]
    os.chdir(ROOT)
    img1, img2, vt = (f"stiri/{slug}_1.jpg", f"stiri/{slug}_2.jpg", f"stiri/{slug}.voice.txt")
    for f in (img1, img2, vt):
        if not os.path.exists(f):
            sys.exit("lipsește " + f)
    parts = [x.strip() for x in open(vt, encoding="utf-8").read().split("\n---\n")]
    if len(parts) != 3 or not parts[0].startswith("HOOK:"):
        sys.exit("formatul .voice.txt: HOOK: ... / --- / text 1 / --- / text 2")
    head = parts[0].splitlines()
    hook = head[0][5:].strip()
    # optional second line "LABEL: SFATUL ZILEI" (default: ȘTIREA ZILEI)
    label = next((l[6:].strip().upper() for l in head[1:] if l.startswith("LABEL:")), "ȘTIREA ZILEI")
    ensure_assets()
    out = f"clips/stire_{slug}.mp4"
    with tempfile.TemporaryDirectory() as tmp:
        v1, v2 = os.path.join(tmp, "v1.wav"), os.path.join(tmp, "v2.wav")
        voice(parts[1], v1, tmp)
        voice(parts[2], v2, tmp)
        d1, d2 = dur(v1), dur(v2)
        XF, PAD1, PAD2, END = 0.4, 0.5, 0.9, 2.4
        s1, s2 = d1 + PAD1 + XF, d2 + PAD2      # slide 1 holds until its voice is done, then slides away
        render_pngs(hook, tmp, label)
        band = os.path.join(tmp, "band.png")
        segment(img1, s1, band, os.path.join(tmp, "s1.mp4"), True)
        segment(img2, s2, band, os.path.join(tmp, "s2.mp4"), False)
        sh(f'ffmpeg -loglevel error -y -loop 1 -t {END} -i {tmp}/end.png -vf "fps={FPS},format=yuv420p" -c:v libx264 -preset veryfast -crf 20 {tmp}/e.mp4')
        total = s1 - XF + s2 - XF + END
        # voice track: v1 at 0.2 s, v2 right after slide 2 has arrived; beat under everything, ducked by the voice
        t2 = s1 - XF + 0.15
        sh(f'ffmpeg -loglevel error -y -i {v1} -i {v2} -filter_complex "[0]adelay=200|200[a];[1]adelay={int(t2*1000)}|{int(t2*1000)}[b];[a][b]amix=inputs=2:duration=longest:normalize=0,apad=whole_dur={total:.2f},loudnorm=I=-14[vo]" -map "[vo]" -ar 48000 -ac 2 {tmp}/vo.wav')
        sh(f'ffmpeg -loglevel error -y -i {tmp}/vo.wav -stream_loop -1 -i {BEAT} -filter_complex "[1]volume=0.45,aformat=channel_layouts=stereo[m];[m][0]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=400[d];[0][d]amix=inputs=2:duration=first:normalize=0,afade=t=out:st={total-1.2:.2f}:d=1.2,loudnorm=I=-14[a]" -map "[a]" -ar 48000 {tmp}/mix.wav')
        sh(f'ffmpeg -loglevel error -y -i {tmp}/s1.mp4 -i {tmp}/s2.mp4 -i {tmp}/e.mp4 -i {tmp}/mix.wav '
           f'-filter_complex "[0][1]xfade=transition=slideleft:duration={XF}:offset={s1-XF:.3f}[x];[x][2]xfade=transition=fade:duration={XF}:offset={s1-XF+s2-XF:.3f},format=yuv420p[v]" '
           f'-map "[v]" -map 3:a -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 160k -shortest -movflags +faststart {out}')
        sh(f'ffmpeg -loglevel error -y -ss 0.3 -i {out} -frames:v 1 -q:v 3 clips/stire_{slug}_cover.jpg')
    print(f"OK: {out} ({dur(out):.1f} s), copertă clips/stire_{slug}_cover.jpg")


if __name__ == "__main__":
    main()
