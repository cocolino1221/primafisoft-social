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
.row{{display:flex;align-items:center;justify-content:space-between;margin-top:26px}}
.ser{{width:410px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:18px 20px}}
.ser h3{{font-weight:800;font-size:23px;letter-spacing:1px;color:#cfd3dc}}
.q{{border:2px dashed #ff5a4f;border-radius:10px;padding:8px 14px;margin-top:10px;font-size:20px;color:#cfd3dc}}.q b{{display:block;color:#ff5a4f;font-size:23px;font-weight:800}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:350px;border:3px solid #ff5a4f;border-radius:16px;padding:20px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:25px;letter-spacing:1.5px;margin-bottom:6px}}
.bub{{margin-top:12px;background:#2a2e38;border-radius:4px 18px 18px 18px;padding:16px 18px;font-size:23px;line-height:1.35;font-weight:500;color:#e8eaef}}
.lnk{{color:#6fb7ff;text-decoration:underline}}
.fld{{margin-top:10px;background:#2a2e38;border-radius:8px;padding:10px 14px;font-size:20px;color:#9aa3b5;display:flex;justify-content:space-between}}.fld b{{color:#e8eaef}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Ai primit un SMS că ai de primit o <b>rambursare de 124,50 lei</b>? Directoratul Național de Securitate Cibernetică (<b>DNSC</b>) avertizează despre o campanie de <b>mesaje false în numele BCR</b> și al aplicației George. Linkul din SMS duce pe o <b>pagină falsă</b> care copiază site-urile băncii și promite „Moneyback”. Ți se cere să alegi banca și tipul cardului, apoi <b>numărul cardului, data expirării și codul CVV</b>. Cu ele, escrocii pot plăti din contul tău. BCR nu cere datele cardului prin linkuri din SMS.</div>
<div class=ig><h2>„BANI ÎNAPOI” PRIN SMS<br>= ȚEAPĂ.</h2><div class=s>Nu-ți pune datele cardului pe o pagină deschisă dintr-un SMS.</div>
<div class=row><div class=ser><h3>CE PRIMEȘTI</h3><div class=bub>„Aveți o rambursare de <b>124,50 lei</b>. Revendicați aici: <span class=lnk>link-scurt…</span>”</div>
<div class=bub style="margin-top:14px;border-radius:12px"><b style="color:#ff8a70;font-size:19px">PAGINA FALSĂ</b><div class=fld>Număr card <b>•••• ••••</b></div><div class=fld>Expiră <b>••/••</b></div><div class=fld>CVV <b>•••</b></div></div></div>
<div class=arr>→</div>
<div class=att><h3>SEMNALE</h3><div class=q><b>Bani pe care nu-i aștepți</b>„rambursare”, „Moneyback”</div><div class=q><b>Link în SMS</b>nu adresa oficială a băncii</div><div class=q><b>Cere CVV-ul</b>ca să-ți „dea” bani</div></div></div>
<div class=ft><span>Sursă: avertizarea DNSC (via Ziua de Constanța, Sătmăreanul, 31.12.2026–1.01.2027)</span><span class=mono>primafisoft.com</span></div></div>
</div></div></body></html>"""
items=[("✓","Ai primit SMS cu bani de primit?","Nu deschide linkul. Intră singur în aplicația oficială a băncii: dacă ai de primit ceva, vezi acolo."),
("!","Nu ești sigur?","Sună la bancă la numărul de pe spatele cardului, nu la cel din mesaj."),
("✕","Pagina îți cere numărul cardului și CVV-ul?","Închide-o. Ca să primești bani nu ai nevoie niciodată de codul CVV."),
("!","Ai introdus deja datele?","Sună imediat la bancă să blochezi cardul, verifică plățile și raportează la 1911 (DNSC) sau pe pnrisc.dnsc.ro.")]
li="".join(f'<div class=it><div class="ic {"ok" if a=="✓" else "no" if a=="✕" else "wa"}">{a}</div><div><b>{b}</b><span>{c}</span></div></div>' for a,b,c in items)
s2=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.ig2{{padding:36px 44px;flex:1;display:flex;flex-direction:column;gap:32px}}
h1{{font-weight:800;font-size:64px;letter-spacing:-2px;line-height:1}}h1 span{{color:#e5484d}}
.it{{display:flex;gap:24px;align-items:flex-start}}
.ic{{flex:none;width:64px;height:64px;border-radius:50%;border:4px solid #14141a;color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center}}
.ok{{background:#1fa39a}}.wa{{background:#e8743b}}.no{{background:#e5484d}}
.it b{{display:block;font-size:31px;font-weight:800;margin-bottom:6px}}.it span{{font-size:26px;line-height:1.35;color:#3a3f4b}}
.cta{{margin-top:auto;background:#121218;color:#fff;border-radius:24px;padding:26px 34px;font-size:29px;font-weight:700;line-height:1.35}}.cta em{{font-style:normal;color:#ff8a70}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · ce faci acum</small></div></div>
<div class=ig2><h1>Ce faci <span>acum</span></h1>{li}
<div class=cta>Ai primit un mesaj ciudat de la „bancă”? <em style="white-space:nowrap">Scrie-ne în DM</em>.<div style="margin-top:14px;padding-top:14px;border-top:2px solid #2e2f3a;font-size:27px">Ți-a fost util? <em>Dă-ne follow</em> pentru un sfat nou de securitate în fiecare zi.</div></div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("bcr_rambursare_falsa_1",s1),("bcr_rambursare_falsa_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
