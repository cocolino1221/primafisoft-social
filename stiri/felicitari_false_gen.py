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
<div class=tx>Ai primit pe WhatsApp o „felicitare de Crăciun” cu un link? <b>DNSC</b> avertizează că, de sărbători, circulă mesaje <b>false</b> deghizate în felicitări digitale, cadouri, concursuri sau notificări de livrare. Un singur clic te poate duce pe o pagină care îți cere <b>datele cardului</b> sau te pune să instalezi o aplicație necunoscută. Atenție: mesajul poate veni chiar de la un <b>prieten</b>, dacă i-a fost spart contul. O felicitare adevărată nu îți cere niciodată cardul, parole sau coduri din SMS.</div>
<div class=ig><h2>O FELICITARE NU-ȚI CERE<br>DATELE CARDULUI.</h2><div class=s>Linkul din mesaj te duce altundeva decât crezi.</div>
<div class=row><div class=ser><h3>MESAJUL PRIMIT</h3><div class=bub>🎄 Crăciun fericit! Ți-am făcut o felicitare video cu numele tău. Deschide aici:<span class=lk>felicitare-video.●●●/deschide</span></div></div>
<div class=arr>→</div>
<div class=att><h3>PAGINA CERE</h3><div class=q><b>Datele cardului</b>„ca să vezi felicitarea”</div><div class=q><b>Instalează aplicația</b>„player video necesar”</div><div class=q><b>Codul din SMS</b>„pentru confirmare”</div></div></div>
<div style="margin:24px auto 0;width:860px;border:3px solid #1fa39a;border-radius:16px;padding:14px 24px;text-align:center;font-weight:800;font-size:27px;color:#7fe0d6">✓ Nicio felicitare nu cere card, parolă sau cod.</div>
<div class=ft><span>Sursa: avertizarea DNSC, 22 decembrie 2026</span><span class=mono>primafisoft.com</span></div></div>
</div></div></body></html>"""
items=[("✓","Primești o felicitare cu link?","Nu deschide linkul. Dacă pare de la cineva cunoscut, sună-l și întreabă-l dacă ți-a trimis-o el."),
("✕","Ți se cer cardul, parola sau codul din SMS?","Închide pagina. Pentru o felicitare sau un „cadou” nu e nevoie de așa ceva."),
("!","Ți se cere să instalezi o aplicație?","Nu o instala. Ia aplicații doar din magazinul oficial al telefonului."),
("!","Ai apăsat și ai dat datele?","Sună imediat la bancă, schimbă parolele de pe un dispozitiv sigur și raportează la 1911 (DNSC) sau pe pnrisc.dnsc.ro.")]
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
<div class=cta>Vrei ca echipa ta să recunoască mesajele false? <em style="white-space:nowrap">Scrie-ne în DM</em>.</div></div>
</div></body></html>"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350})
        for n,h in [("felicitari_false_1",s1),("felicitari_false_2",s2)]:
            open(f"/tmp/{n}.html","w").write(h); await pg.goto(f"file:///tmp/{n}.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"{n}.jpg",type="jpeg",quality=93)
        await b.close()
asyncio.run(main())
