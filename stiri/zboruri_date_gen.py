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
.box p i{{font-style:normal;font-size:26px;width:30px;text-align:center}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:350px;border:3px solid #ff5a4f;border-radius:16px;padding:20px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:23px;letter-spacing:1.5px;margin-bottom:4px}}
.msg{{margin-top:14px;border:2px dashed #ff5a4f;border-radius:10px;padding:10px 14px}}
.msg b{{display:block;color:#ff5a4f;font-weight:800;font-size:23px}}.msg span{{display:block;color:#cfd3dc;font-size:19px;margin-top:3px}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Zbori cu Ryanair sau Wizz Air? Fii atent la mesajele din următoarele săptămâni. Pe 11 decembrie, Ryanair a anunțat că datele a circa <b>500.000 de pasageri</b> (nume, date de contact și cod de rezervare) au fost furate de la un furnizor de plăți. Separat, Wizz Air a confirmat că cineva a accesat <b>adresele de email și parolele, în formă protejată</b>, ale unor conturi. Datele de card nu au fost afectate, spun companiile. Riscul: cu numele și codul tău de rezervare, escrocii pot trimite <b>emailuri foarte credibile</b>.</div>
<div class=ig><h2>EMAILUL DE LA „COMPANIA AERIANĂ”<br>POATE FI O CAPCANĂ</h2><div class=s>Datele scurse fac țepele mai convingătoare.</div>
<div class=row><div class=box><h3>CE AU AFLAT HACKERII</h3><p><i>👤</i>NUMELE TĂU</p><p><i>✉</i>EMAIL ȘI TELEFON</p><p><i>✈</i>CODUL DE REZERVARE</p><p><i>🔑</i>PAROLA (WIZZ, PROTEJATĂ)</p></div>
<div class=arr>→</div>
<div class=att><h3>MESAJE FALSE</h3><div class=msg><b>„Rambursare 89 €”</b><span>confirmă cardul aici…</span></div><div class=msg><b>„Zbor anulat”</b><span>alege alt zbor din link…</span></div><div class=msg><b>„Plată restantă”</b><span>altfel pierzi locul…</span></div></div></div>
<div style="margin:26px auto 0;width:860px;border:3px solid #1fa39a;border-radius:16px;padding:18px 24px;text-align:center;font-weight:800;font-size:26px;color:#7fe0d6">✓ Verifică rezervarea doar în aplicația oficială.</div>
<div class=ft><span>Surse: anunțurile Ryanair și Wizz Air, 10–11 decembrie 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></body></html>"""
items=[("✓","Ai cont la Wizz Air?","Schimbă parola acum, și oriunde ai folosit aceeași parolă."),
("!","Email sau SMS despre rambursare ori zbor anulat?","Nu apăsa pe link. Intră tu în aplicația sau pe site-ul oficial."),
("✕","Ți se cer datele cardului ca să „confirmi” rezervarea?","Închide imediat. E țeapă, oricât de exact ți-ar ști datele."),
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
<div class=cta>Zbori de sărbători sau ai pe cineva drag care zboară? Trimite-i postarea. Întrebări? <em>Scrie-ne în DM</em>.</div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("zboruri_date_1",s1),("zboruri_date_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
