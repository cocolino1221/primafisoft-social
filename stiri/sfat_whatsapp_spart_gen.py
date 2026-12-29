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
.ser{{width:430px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:18px 20px}}
.ser h3{{font-weight:800;font-size:23px;letter-spacing:1px;color:#cfd3dc}}
.q{{border:2px dashed #ff5a4f;border-radius:10px;padding:8px 14px;margin-top:10px;font-size:20px;color:#cfd3dc}}.q b{{display:block;color:#ff5a4f;font-size:23px;font-weight:800}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:330px;border:3px solid #ff5a4f;border-radius:16px;padding:20px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:25px;letter-spacing:1.5px;margin-bottom:6px}}
.bub{{margin-top:16px;background:#2a2e38;border-radius:4px 18px 18px 18px;padding:16px 18px;font-size:23px;line-height:1.35;font-weight:500;color:#e8eaef}}
.code{{display:inline-block;margin-top:10px;background:#0b0f16;border:2px solid #ff5a4f;border-radius:10px;padding:6px 16px;font-family:'DejaVu Sans Mono',monospace;font-size:30px;letter-spacing:6px;color:#fff}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · sfatul zilei</small></div></div>
<div class=tx>Prietenii primesc de la tine pe <b>WhatsApp</b> mesaje ciudate, linkuri sau <b>cereri de bani</b>? Ți-a scris cineva că ți-a trimis „din greșeală” un <b>cod de 6 cifre</b> și te roagă să i-l dai? Contul tău poate fi deja pe mâna altcuiva. Codul primit prin SMS e <b>cheia contului</b>: cine îl are îți poate folosi numărul pe WhatsApp. Escrocii se dau drept prieteni sau „suport WhatsApp”, iau codul și apoi <b>scriu în numele tău</b> rudelor și prietenilor. Vestea bună: contul se poate recupera.</div>
<div class=ig><h2>CODUL DE 6 CIFRE<br>E CHEIA CONTULUI TĂU.</h2><div class=s>Nu-l dai nimănui, nici prietenilor, nici „suportului”.</div>
<div class=row><div class=ser><h3>MESAJUL ESCROCULUI</h3><div class=bub>„Scuze, ți-am trimis un cod din greșeală. Mi-l dai și mie?”<br><span class=code>● ● ● ● ● ●</span></div></div>
<div class=arr>→</div>
<div class=att><h3>CE FACE APOI</h3><div class=q><b>Scrie în numele tău</b>în grupuri și conversații</div><div class=q><b>Cere bani</b>rudelor „urgent”</div><div class=q><b>Trimite linkuri</b>prietenilor tăi</div></div></div>
<div style="margin:26px auto 0;width:900px;border:3px solid #1fa39a;border-radius:16px;padding:14px 24px;text-align:center;font-weight:800;font-size:26px;color:#7fe0d6">✓ Pornește verificarea în doi pași din WhatsApp, cu un PIN al tău.</div>
<div class=ft><span>Surse: WhatsApp, Bitdefender, Profit.ro</span><span class=mono>primafisoft.com</span></div></div>
</div></div></body></html>"""
items=[("✓","Intră din nou în WhatsApp cu numărul tău","Pe telefonul tău, cere un cod nou prin SMS și introdu-l doar tu. Nu primești codul? Sună la operatorul de telefonie."),
("✓","Verifică dispozitivele conectate","În setările WhatsApp, la „Dispozitive conectate”, deconectează tot ce nu recunoști."),
("!","Anunță familia și prietenii","Să nu trimită bani și să nu apese pe linkuri primite „de la tine”. Au trimis deja bani? Sună la bancă și raportează la 1911 (DNSC)."),
("✕","Nu mai da niciodată codul","Nici prietenilor, nici „suportului WhatsApp”. Nimeni care chiar te ajută nu ți-l cere.")]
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
<div class=ig2><h1>Ți s-a spart <span>WhatsApp-ul?</span></h1>{li}
<div class=cta>Nu reușești să-ți iei contul înapoi? <em style="white-space:nowrap">Scrie-ne în DM</em>.<div style="margin-top:14px;padding-top:14px;border-top:2px solid #2e2f3a;font-size:27px">Ți-a fost util? <em>Dă-ne follow</em> pentru un sfat nou de securitate în fiecare zi.</div></div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("sfat_whatsapp_spart_1",s1),("sfat_whatsapp_spart_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
