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
.row{{display:flex;align-items:center;justify-content:space-between;margin-top:24px}}
.box{{width:400px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:20px 22px}}
.box h3{{font-weight:800;font-size:23px;letter-spacing:1.5px;color:#cfd3dc;margin-bottom:6px}}
.box p{{font-weight:700;font-size:23px;margin-top:12px;display:flex;gap:12px;align-items:center}}
.box p i{{font-style:normal;font-size:26px;width:40px;text-align:center}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:350px;border:3px solid #1fa39a;border-radius:16px;padding:16px 20px;background:rgba(31,163,154,.08)}}
.att h3{{text-align:center;font-weight:800;font-size:23px;letter-spacing:1.5px;margin-bottom:4px}}
.msg{{margin-top:10px;border:2px dashed #1fa39a;border-radius:10px;padding:8px 14px}}
.msg b{{display:block;color:#7fe0d6;font-weight:800;font-size:23px}}.msg span{{display:block;color:#cfd3dc;font-size:19px;margin-top:3px}}
.ok2{{margin:22px auto 0;width:860px;border:3px solid #1fa39a;border-radius:16px;padding:16px 24px;text-align:center;font-weight:800;font-size:26px;color:#7fe0d6}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Ai iPhone? Fă-ți timp azi pentru o actualizare. Pe 14 decembrie, Apple a lansat <b>iOS 27.3</b>, care repară <b>137 de probleme de securitate</b>. Una dintre ele putea lăsa o aplicație să vadă <b>ce tastezi în alte aplicații</b>. Altele puteau fi declanșate de pagini web periculoase. Apple nu spune că ar fi fost deja folosite în atacuri, dar acum sunt publice, deci nu amâna. În plus, WhatsApp a anunțat că va cere actualizarea pe iPhone-urile cu <b>versiuni vechi, vulnerabile</b>: fără ea, nu te mai poți conecta.</div>
<div class=ig><h2>IPHONE-UL TĂU ARE<br>O ACTUALIZARE IMPORTANTĂ</h2><div class=s>137 de probleme reparate în iOS 27.3.</div>
<div class=row><div class=box><h3>NEACTUALIZAT</h3><p><i>⌨</i>TASTELE POT FI CITITE</p><p><i>🌐</i>SITE-URI PERICULOASE</p><p><i>💬</i>WHATSAPP BLOCAT*</p></div>
<div class=arr>→</div>
<div class=att><h3>CE VERSIUNE CAUȚI</h3><div class=msg><b>iOS 27.3</b><span>iPhone 11 sau mai nou</span></div><div class=msg><b>iOS 26.7.4</b><span>dacă rămâi pe iOS 26</span></div><div class=msg><b>iOS 18.7.12</b><span>iPhone XS, XS Max, XR</span></div></div></div>
<div class=ok2>Configurări → General → Actualizare software</div>
<div class=ft><span>*pe versiunile iOS vulnerabile. Surse: Apple, WhatsApp, dec. 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></body></html>"""
items=[("✓","Ai iPhone 11 sau mai nou?","Configurări → General → Actualizare software. Instalează iOS 27.3 sau, dacă rămâi pe iOS 26, versiunea 26.7.4."),
("!","Ai iPhone XS, XS Max sau XR?","Nu primesc iOS 27. Verifică să ai cel puțin iOS 18.7.12."),
("!","WhatsApp îți cere să actualizezi?","Nu apăsa pe linkuri primite în mesaje. Actualizează doar din Configurări."),
("✕","Telefonul nu mai primește actualizări?","Nu-l mai folosi pentru bancă și emailul de serviciu. Plănuiește înlocuirea.")]
li="".join(f'<div class=it><div class="ic {"ok" if a=="✓" else "no" if a=="✕" else "wa"}">{a}</div><div><b>{b}</b><span>{c}</span></div></div>' for a,b,c in items)
s2=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.ig2{{padding:40px 44px;flex:1;display:flex;flex-direction:column;gap:56px}}
h1{{font-weight:800;font-size:64px;letter-spacing:-2px;line-height:1}}h1 span{{color:#e5484d}}
.it{{display:flex;gap:24px;align-items:flex-start}}
.ic{{flex:none;width:64px;height:64px;border-radius:50%;border:4px solid #14141a;color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center}}
.ok{{background:#1fa39a}}.wa{{background:#e8743b}}.no{{background:#e5484d}}
.it b{{display:block;font-size:34px;font-weight:800;margin-bottom:6px}}.it span{{font-size:29px;line-height:1.35;color:#3a3f4b}}
.cta{{margin-top:auto;background:#121218;color:#fff;border-radius:24px;padding:28px 34px;font-size:30px;font-weight:700;line-height:1.35}}.cta em{{font-style:normal;color:#ff8a70}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · ce faci acum</small></div></div>
<div class=ig2><h1>Ce faci <span>acum</span></h1>{li}
<div class=cta>Pornește și „Actualizări automate” și trimite postarea cuiva cu iPhone. Întrebări? <em>Scrie-ne în DM</em>.</div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("iphone_update_1",s1),("iphone_update_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
