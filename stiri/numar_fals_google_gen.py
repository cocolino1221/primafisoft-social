import asyncio
from playwright.async_api import async_playwright
F="/home/claude/fonts"
FONTS="".join(f'<link rel="stylesheet" href="file://{F}/fontsource-inter-5.3.0/{w}.css">' for w in [400,500,600,700,800])
CSS="""*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Inter;background:radial-gradient(900px 800px at 50% 0%,#10233a,#0b0f16 70%);color:#14141a}
.card{position:absolute;left:60px;right:60px;top:60px;bottom:60px;border-radius:36px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 40px 90px rgba(0,0,0,.5)}
.hd{display:flex;align-items:center;gap:18px;padding:34px 44px 10px}
.av{width:72px;height:72px;border-radius:50%;background:#1fa39a;color:#fff;font-weight:800;font-size:38px;display:flex;align-items:center;justify-content:center;border:4px solid #14141a}
.nm{font-weight:800;font-size:34px}.nm small{display:block;font-weight:500;font-size:22px;color:#6b6f78}
.tx{padding:14px 44px 30px;font-size:29px;line-height:1.38;font-weight:500}
.tx b{font-weight:800}
.ig{background:#121218;color:#fff;flex:1;padding:34px 40px;position:relative}
.ig h2{font-weight:800;font-size:44px;letter-spacing:-1px;text-align:center;line-height:1.2}
.ig .s{color:#ff5a4f;font-weight:700;font-size:26px;text-align:center;margin-top:10px}
.mono{font-family:'DejaVu Sans Mono',monospace}
"""
s1=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.row{{display:flex;align-items:center;justify-content:space-between;margin-top:24px}}
.ser{{width:420px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:18px 20px}}
.ser h3{{font-weight:800;font-size:23px;letter-spacing:1px;color:#cfd3dc}}.ser p{{font-weight:800;font-size:23px;margin-top:14px;display:flex;gap:12px}}.ser i{{font-style:normal;color:#ff5a4f}}
.q{{border:2px dashed #ff5a4f;border-radius:10px;padding:8px 14px;margin-top:10px;font-size:20px;color:#cfd3dc}}.q b{{display:block;color:#ff5a4f;font-size:23px;font-weight:800}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:330px;border:3px solid #ff5a4f;border-radius:16px;padding:20px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:25px;letter-spacing:1.5px;margin-bottom:6px}}
.att p{{font-weight:800;font-size:23px;line-height:1.15;margin-top:14px;display:flex;gap:14px;align-items:center}}
.att p i{{font-style:normal;font-size:30px;width:34px;text-align:center}}
.bub{{margin-top:16px;background:#2a2e38;border-radius:4px 18px 18px 18px;padding:16px 18px;font-size:23px;line-height:1.35;font-weight:500;color:#e8eaef}}.lk{{display:block;margin-top:10px;color:#6cb6ff;text-decoration:underline;font-weight:700;font-size:22px}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Ai cardul blocat sau zborul anulat și cauți pe <b>Google</b> numărul băncii sau al companiei? Google avertizează că escrocii plantează <b>numere false de „relații cu clienții”</b> pe forumuri, în documente PDF și pe pagini sparte ale unor școli sau primării, ca să pară de încredere. Apar chiar și în reclame sau în răspunsuri generate de AI. <b>Tu suni singur</b>, convins că vorbești cu banca. „Operatorul” îți cere apoi <b>codul din SMS</b>, să instalezi o aplicație de <b>control de la distanță</b> sau o „taxă” de reprogramare.</div>
<div class=ig><h2>PRIMUL NUMĂR DIN GOOGLE<br>NU E MEREU AL BĂNCII.</h2><div class=s>Escrocii își pun numerele pe pagini care par de încredere.</div>
<div class=row><div class=ser><h3>CE GĂSEȘTI CĂUTÂND</h3><div class=bub>🔍 <b>număr telefon bancă</b><span class=lk>Relații clienți NON-STOP</span><span style="display:block;margin-top:8px;font-weight:800;font-size:26px">☎ 07xx xxx xxx</span><span style="display:block;margin-top:8px;color:#9a9aa6;font-size:20px">pe un forum · într-un PDF · pe o pagină spartă</span></div></div>
<div class=arr>→</div>
<div class=att><h3>CE ÎȚI CER</h3><div class=q><b>Codul din SMS</b>„ca să vă deblocăm”</div><div class=q><b>O aplicație</b>„ca să vă ajutăm”</div><div class=q><b>O taxă</b>„de reprogramare”</div></div></div>
<div style="margin:24px auto 0;width:900px;border:3px solid #1fa39a;border-radius:16px;padding:14px 24px;text-align:center;font-weight:800;font-size:26px;color:#7fe0d6">✓ Sună la numărul de pe spatele cardului sau din aplicația oficială.</div>
<div class=ft><span>Surse: Google, Digi FM, Știrile ProTV · decembrie 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></div></body></html>"""
items=[("✓","Ai nevoie de banca ta?","Sună la numărul de pe spatele cardului sau din aplicația băncii, nu la primul rezultat din Google."),
("✓","Zbor anulat sau colet întârziat?","Ia numărul din confirmarea rezervării sau de pe site-ul oficial, scris de tine în bară."),
("✕","„Operatorul” îți cere codul din SMS sau o aplicație?","Închide. Banca nu-ți cere coduri, acces la telefon sau plata cu carduri cadou."),
("!","Ai dat deja date sau bani?","Sună imediat la bancă, blochează cardul și raportează la 1911 (DNSC) sau pe pnrisc.dnsc.ro.")]
li="".join(f'<div class=it><div class="ic {"ok" if a=="✓" else "no" if a=="✕" else "wa"}">{a}</div><div><b>{b}</b><span>{c}</span></div></div>' for a,b,c in items)
s2=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.ig2{{padding:40px 44px;flex:1;display:flex;flex-direction:column;gap:38px}}
h1{{font-weight:800;font-size:64px;letter-spacing:-2px;line-height:1}}h1 span{{color:#e5484d}}
.it{{display:flex;gap:24px;align-items:flex-start}}
.ic{{flex:none;width:64px;height:64px;border-radius:50%;border:4px solid #14141a;color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center}}
.ok{{background:#1fa39a}}.wa{{background:#e8743b}}.no{{background:#e5484d}}
.it b{{display:block;font-size:32px;font-weight:800;margin-bottom:6px}}.it span{{font-size:27px;line-height:1.35;color:#3a3f4b}}
.cta{{margin-top:auto;background:#121218;color:#fff;border-radius:24px;padding:28px 34px;font-size:30px;font-weight:700;line-height:1.35}}.cta em{{font-style:normal;color:#ff8a70}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · ce faci acum</small></div></div>
<div class=ig2><h1>Ce faci <span>acum</span></h1>{li}
<div class=cta>Nu ești sigur dacă un număr e real? <em style="white-space:nowrap">Scrie-ne în DM</em>.<div style="margin-top:14px;padding-top:14px;border-top:2px solid #2e2f3a;font-size:28px">Ți-a fost util? <em>Dă-ne follow</em> pentru un sfat nou de securitate în fiecare zi.</div></div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("numar_fals_google_1",s1),("numar_fals_google_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
