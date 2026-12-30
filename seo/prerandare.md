# Pasul 1: site-ul citibil fără JavaScript

**Problema:** la 30 decembrie 2026, roboții care nu rulează JavaScript primeau de la primafisoft.com doar titlul și descrierea, fără text. Crawlerele AI (GPTBot, PerplexityBot, ClaudeBot) nu rulează JavaScript, iar Google randează paginile mai târziu și mai puțin sigur.

## Verificare (2 minute)

1. Deschide primafisoft.com, apoi clic dreapta → „View page source” (Ctrl+U).
2. Caută un text care se vede pe pagină (de exemplu „aplicații”). Dacă nu îl găsești în sursă, site-ul trebuie prerandat.
3. Sau, în terminal: `curl -s https://primafisoft.com | grep -i "aplica"`.

## Soluții, de la cea mai rapidă

| Stack | Ce faci | Efort |
| --- | --- | --- |
| React + Vite (SPA) | Prerandare la build: `vite-plugin-prerender` / `vite-ssg` sau `react-snap`, cu lista de rute de mai jos | 0,5–1 zi |
| React + Vite, mai multe pagini | Mutare pe **Astro** (pagini statice, React doar unde trebuie) sau **Next.js** (static export) | 2–4 zile |
| Lovable / Bolt / alt generator | Exportă codul și aplică una din variantele de mai sus, sau activează opțiunea SSR/SSG dacă există | variabil |

Rute de prerandat: `/`, `/clinical`, `/easyteam-crm`, `/payflow`, `/site-uri`, `/aplicatii`, `/automatizari`, `/proiecte/discoverbn`, `/bistrita` (după confirmare), `/blog` și fiecare articol.

## Pe fiecare pagină, în `<head>`

- `<title>` și `<meta name="description">` din antetul fișierului din `pagini/`
- `<link rel="canonical" href="https://primafisoft.com/<ruta>">`
- `<html lang="ro">`
- JSON-LD: `schema/organization.jsonld` pe toate paginile; din `schema/produse.jsonld` obiectul produsului pe pagina lui; `FAQPage` din întrebările de pe pagină

## La rădăcina site-ului

`robots.txt`, `sitemap.xml`, `llms.txt` din acest folder.

## După publicare

1. Google Search Console: adaugi domeniul, trimiți `sitemap.xml`, „Inspectare URL” → „Solicită indexarea” pentru fiecare pagină.
2. Bing Webmaster Tools: import din Search Console (Bing alimentează ChatGPT Search și Copilot).
3. PageSpeed Insights pe mobil: scorul verde la LCP, CLS, INP.
