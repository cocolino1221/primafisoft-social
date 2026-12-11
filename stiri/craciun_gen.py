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
.row{{display:flex;align-items:center;justify-content:space-between;margin-top:30px}}
.win{{width:400px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:16px}}
.dots span{{display:inline-block;width:13px;height:13px;border-radius:7px;margin-right:7px;background:#ff5a4f}}
.dots span+span{{background:#f5b843}}.dots span+span+span{{background:#43c46a}}
.ln{{height:10px;border-radius:5px;background:#3a3f4b;margin-top:12px}}
.hid{{margin-top:18px;border:3px dashed #ff5a4f;border-radius:10px;color:#ff5a4f;font-weight:800;font-size:24px;text-align:center;padding:12px 0;background:rgba(255,90,79,.08)}}
.arr{{font-size:70px;color:#ff5a4f;font-weight:800}}
.att{{width:330px;border:3px solid #ff5a4f;border-radius:16px;padding:22px;background:rgba(255,90,79,.06)}}
.att h3{{text-align:center;font-weight:800;font-size:28px;letter-spacing:2px;margin-bottom:16px}}
.att p{{font-weight:800;font-size:24px;line-height:1.15;margin-top:16px;display:flex;gap:14px;align-items:center}}
.att p i{{font-style:normal;font-size:34px}}
.ft{{position:absolute;left:40px;right:40px;bottom:24px;display:flex;justify-content:space-between;font-size:20px;color:#9a9aa6}}

.ad{{width:360px;border:3px solid #3a3f4b;border-radius:16px;background:#1e2029;padding:16px}}
.ad .top{{display:flex;gap:10px;align-items:center;color:#cfd3dc;font-weight:700;font-size:19px}}
.ad .top i{{width:30px;height:30px;border-radius:50%;background:#5a6070;display:inline-block}}
.ad .img{{margin-top:12px;height:120px;border-radius:10px;background:linear-gradient(135deg,#2f3442,#454b5c);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:44px;color:#ffd166}}
.ad .tm{{margin-top:12px;color:#ff5a4f;font-weight:800;font-size:22px;text-align:center}}
.url{{margin-top:12px;border:3px dashed #ff5a4f;border-radius:10px;color:#ff5a4f;font-weight:700;font-size:19px;text-align:center;padding:8px 0;background:rgba(255,90,79,.08)}}
</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · știrea zilei</small></div></div>
<div class=tx>Cumperi cadouri de pe telefon? Pe 9 decembrie, <b>DNSC</b> a avertizat că infractorii profită de cumpărăturile de sărbători. Vezi pe Facebook sau Instagram o reclamă cu un magazin cunoscut și reduceri mari. Linkul duce la o <b>copie</b>: același nume, același logo, alt site. Un ceas numără invers ca să nu mai verifici. Uneori ți se cere să te loghezi cu <b>contul de Facebook</b> „ca să vezi produsul”. Parola ajunge la hoți, care le cer apoi bani prietenilor tăi.</div>
<div class=ig><h2>MAGAZINUL DIN RECLAMĂ<br>POATE FI O COPIE</h2><div class=s>Avertizare DNSC pentru sărbători</div>
<div class=row><div class=ad><div class=top><i></i>Sponsorizat</div>
<div class=img>−70%</div><div class=tm>⏱ Oferta expiră în 09:59</div>
<div class=url>adresă aproape identică</div></div>
<div class=arr>→</div>
<div class=att><h3>HOȚUL</h3><p><i>▭</i>IA DATELE CARDULUI</p><p><i>⚿</i><span>IA PAROLA<br><span style="color:#ff5a4f">DE FACEBOOK</span></span></p></div></div>
<div style="margin-top:44px;text-align:center;font-weight:800;font-size:30px;color:#fff">Nu intra din reclamă. <span style="color:#43c46a">Scrie tu adresa magazinului.</span></div>
<div class=ft><span>Sursa: DNSC, 9 decembrie 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></body></html>"""
items=[("✓","Îți place o ofertă din reclamă?","Scrie tu adresa magazinului în browser sau deschide aplicația lui oficială."),
("!","Ceas care numără invers?","E presiune, nu ofertă. Verifică adresa completă, firma, contactul și condițiile de retur."),
("✕","Îți cere login cu Facebook?","Închide pagina. Ca să vezi un produs nu-ți trebuie parola contului."),
("✕","Premiu pentru care plătești?","Nu plăti și nu da datele cardului sau codurile primite prin SMS.")]
li="".join(f'<div class=it><div class="ic {"ok" if a=="✓" else "no" if a=="✕" else "wa"}">{a}</div><div><b>{b}</b><span>{c}</span></div></div>' for a,b,c in items)
s2=f"""<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}
.ig2{{padding:40px 44px;flex:1;display:flex;flex-direction:column;gap:26px}}
h1{{font-weight:800;font-size:64px;letter-spacing:-2px;line-height:1}}h1 span{{color:#e5484d}}
.it{{display:flex;gap:24px;align-items:flex-start}}
.ic{{flex:none;width:64px;height:64px;border-radius:50%;border:4px solid #14141a;color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center}}
.ok{{background:#1fa39a}}.wa{{background:#e8743b}}.no{{background:#e5484d}}
.it b{{display:block;font-size:32px;font-weight:800;margin-bottom:6px}}.it span{{font-size:27px;line-height:1.35;color:#3a3f4b}}
.cta{{margin-top:auto;background:#121218;color:#fff;border-radius:24px;padding:28px 34px;font-size:30px;font-weight:700;line-height:1.35}}.cta em{{font-style:normal;color:#ff8a70}}

</style></head><body><div class=card>
<div class=hd><div class=av>P</div><div class=nm>PrimafiSoft<small>Securitate online · ce faci acum</small></div></div>
<div class=ig2><h1>Ce faci <span>acum</span></h1>{li}
<div class=cta>Ai dat deja datele? <em>Sună imediat la bancă</em> (numărul de pe spatele cardului) și raportează la <em>1911</em> sau pnrisc.dnsc.ro. Întrebări? Scrie-ne în DM.</div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("craciun_1",s1),("craciun_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
