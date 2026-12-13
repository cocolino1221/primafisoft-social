import asyncio
from playwright.async_api import async_playwright
F="/home/claude/fonts"
FONTS="".join(f'<link rel="stylesheet" href="file://{F}/fontsource-inter-5.3.0/{w}.css">' for w in [400,500,600,700,800])
CSS="""*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Inter;background:radial-gradient(900px 800px at 50% 0%,#3a1216,#120c0e 70%);color:#14141a}
.card{position:absolute;left:60px;right:60px;top:60px;bottom:60px;border-radius:36px;overflow:hidden;background:#fff;display:flex;flex-direction:column;box-shadow:0 40px 90px rgba(0,0,0,.5)}
.hd{display:flex;align-items:center;gap:18px;padding:34px 44px 10px}
.av{width:72px;height:72px;border-radius:50%;background:#1fa39a;color:#fff;font-weight:800;font-size:38px;display:flex;align-items:center;justify-content:center;border:4px solid #14141a}
.nm{font-weight:800;font-size:34px}.nm small{display:block;font-weight:500;font-size:22px;color:#6b6f78}
.tx{padding:14px 44px 30px;font-size:29px;line-height:1.38;font-weight:500}
.tx b{font-weight:800}
.ig{background:#121218;color:#fff;flex:1;padding:34px 40px;position:relative}
.ig h2{font-weight:800;font-size:44px;letter-spacing:-1px;text-align:center;line-height:1.05}
.ig .s{color:#ff5a4f;font-weight:700;font-size:26px;text-align:center;margin-top:10px}
.mono{font-family:'DejaVu Sans Mono',monospace}
"""
s1=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.row{{display:flex;align-items:center;justify-content:space-between;margin-top:34px}}
.ser{{width:420px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:18px 20px}}
.bar{{border:2px solid #3a3f4b;border-radius:30px;padding:8px 16px;color:#cfd3dc;font-size:20px;font-weight:600}}
.res{{margin-top:16px;border:3px dashed #ff5a4f;border-radius:10px;padding:12px 14px;background:rgba(255,90,79,.08)}}
.res b{{display:block;color:#8ab4ff;font-size:21px;font-weight:700}}.res span{{display:block;color:#ff5a4f;font-weight:800;font-size:26px;margin-top:6px}}
.ln{{height:10px;border-radius:5px;background:#3a3f4b;margin-top:12px}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:330px;border:3px solid #ff5a4f;border-radius:16px;padding:20px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:25px;letter-spacing:1.5px;margin-bottom:6px}}
.att p{{font-weight:800;font-size:23px;line-height:1.15;margin-top:14px;display:flex;gap:14px;align-items:center}}
.att p i{{font-style:normal;font-size:30px;width:34px;text-align:center}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Cauți pe internet numărul băncii sau al companiei aeriene? Atenție de unde îl iei. Pe 10 decembrie, Google a avertizat că escrocii pun <b>numere false de „suport clienți”</b> pe site-uri de încredere sparte, pe forumuri și chiar în <b>broșuri PDF ascunse</b>. Lovesc când ești stresat: zbor anulat, card blocat, colet întârziat. La telefon, un „operator” amabil îți cere <b>codul din SMS</b> sau să instalezi o aplicație „de asistență”. Un angajat real nu face asta niciodată.</div>
<div class=ig><h2>NUMĂRUL DE „SUPORT”<br>POATE FI AL ESCROCULUI</h2><div class=s>Linii false de ajutor, ascunse în rezultate.</div>
<div class=row><div class=ser><div class=bar>🔍 bancă număr asistență</div>
<div class=res><b>Asistență clienți 24/7 · PDF</b><span>☎ 07•• ••• •••</span></div>
<div class=ln style="width:85%"></div><div class=ln style="width:60%"></div><div class=ln style="width:72%"></div></div>
<div class=arr>→</div>
<div class=att><h3>„OPERATORUL” CERE</h3><p><i>✉</i>CODUL DIN SMS</p><p><i>⌨</i>PAROLA SAU PIN-UL</p><p><i>⇄</i><span>APLICAȚIE DE<br><span style="color:#ff5a4f">ACCES LA DISTANȚĂ</span></span></p></div></div>
<div style="margin:40px auto 0;width:820px;border:3px solid #1fa39a;border-radius:16px;padding:18px 24px;text-align:center;font-weight:800;font-size:27px;color:#7fe0d6">✓ Numărul real e pe spatele cardului sau în aplicația oficială.</div>
<div class=ft><span>Sursa: avertizarea Google din 10 decembrie 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></body></html>"""
items=[("✓","Ai nevoie de bancă?","Sună la numărul de pe spatele cardului sau din aplicația oficială."),
("!","Număr găsit pe un forum, într-un PDF sau o reclamă?","Verifică-l pe site-ul oficial, scriind tu adresa în browser."),
("✕","Îți cere codul din SMS sau să instalezi o aplicație?","Închide imediat. E țeapă, oricât de convingător pare."),
("!","Ai dat deja date sau bani?","Sună la bancă și raportează la 1911 (DNSC) sau pe pnrisc.dnsc.ro.")]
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
<div class=cta>Vrei să-ți protejezi echipa sau părinții de astfel de țepe? <em>Scrie-ne în DM</em>.</div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("suport_fals_1",s1),("suport_fals_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
