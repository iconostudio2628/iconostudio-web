# SEO & GEO strategie ICONO STUDIO (stav 2026-11-25)

Podklad: export Google Search Console `icono-studio.cz` (`Chart.csv`, `Pages.csv`, `Queries.csv`, `Countries.csv`, `Devices.csv`, `Filters.csv`, `Search appearance.csv`; **2026-10-08 až 2026-11-23**) + audit GTM/GA4 (`GTM-5LQGCHTJ` / `G-WXLSVQBN3C`).  
Položky hotové v 1. vlně jsou označeny ✅, akce vyžadující zásah majitele nebo externí účty ⏳.

---

## 1. Co říkají data z Google Search Console (`2026-10-08` – `2026-11-23`)

| Ukazatel | Hodnota | Interpretace a dopad |
|---|---|---|
| Kliknutí / zobrazení / CTR | `138` / `3 945` / `3,50 %` | Růst oproti prvním 4 týdnům (`48` / `836` v prvních 24 dnech → **`90` / `3 109` v posledních 23 dnech**) |
| Zařízení | Mobil: `113` kliknutí / `2 893` zobr. (`3,91 %`, poz. `6,0`) · Desktop: `25` / `1 023` (`2,44 %`, poz. `15,32`) | Mobil přináší `82 %` kliknutí; sticky CTA a rychlá rezervace přes Setmore jsou kritické |
| Hlavní trhy | CZ: `118` / `3 304` (poz. `8,23`) · DACH: **`350` zobr.** (`DE 200`, `AT 120`, `CH 30`) | DACH + mezinárodní EN (`en/` `205` zobr., `en/gel-acrylic-nails-prague-2/` `168` zobr.) tvoří druhý největší potenciál |
| Problém CTR u cenových dotazů | `/blog/kolik-stoji-gelove-nehty-praha/` (`8` / `763`, CTR `1,05 %`), `kolik stojí gelové nehty` (`0` / `55`, poz. `2,91`), `kolik stoji gelove nehty` (`0` / `18`, poz. `2,06`), `manikúra cena` (`0` / `10`, poz. `2,2`), `/cenik/` (`1` / `293`, poz. `22,58`) | Vysoké pozice bez kliků — v titulcích a popiscích chyběly konkrétní částky v Kč (`650 Kč`, `350 Kč` apod.) |
| Neobsloužené dotazy (1. vlna přidala obsah) | `pedikúra cena praha`, `gel lak cena salon`, `péče o nehty po sundání gelových`, `nagelstudio prag`, `prag nägel machen`, `walk in barber prague`, `eyelash extensions` | Přidány `3` nové CS články, přeloženo FAQ do EN/DE (`/en/faq/`, `/de/faq/`) a přidáno `6` EN/DE průvodců (`/en/guides/`, `/de/ratgeber/`) |
| Search appearance | `Product snippets`: `2` kliknutí / `378` zobr. (`0,53 %`, poz. `6,4`) | Ceny ze strukturovaných dat se v Google už zobrazují jako Product snippets; 1. vlna zpřesnila titulky a `Review` schema |
| Parametrické URL `/?rwg_token=` | `147` URL z Reserve with Google (`1` klik) | Správně sjednoceno přes `<link rel="canonical">`, neblokovat |

---

## 2. Co bylo realizováno v 1. vlně (25. 11. 2026) ✅

### A. Analytika, Consent Mode v2 a měření poptávek (Key Events)
* V `src/layout.mjs` nasazen Google Consent Mode v2 (`default denied` v `<head>` před `gtm.js?id=GTM-5LQGCHTJ`), synchronní obnova volby z `localStorage` (`icono_consent_v1`), `ads_data_redaction`, `url_passthrough` a cross-domain `linker` pro `['icono-studio.cz', 'iconostudio.setmore.com']`.
* Vytvořen banner souhlasu `js/consent.js` + lokalizované texty v `src/i18n/ui.{cs,en,de}.mjs` a styly v `css/style.css` (na mobilu plave čistě nad sticky CTA barem, bez překryvu; tlačítko `"Nastavení cookies"` v patičce).
* V `js/cta.js` (a odstraněním duplicitního trackeru z `js/main.js`, plus sjednocením `js/showcase.js`) nasazeno jednotné volání přes `window.gtag` (`Arguments` push — ověřeno v Chrome DevTools živými `204` požadavky na `G-WXLSVQBN3C`):
  * **Key Events:** `generate_lead` (Setmore rezervace, `tel:` zavolání, odeslání formuláře `submit`), `click_book` (s `cta_placement`, `booking_url`, `service_slug`, `is_direct_service`), `click_call`, `contact_form_submit`, `click_directions`.
  * **Funnel události:** `view_service` (`price_from`), `view_hub`, `view_price_list`, `view_contact`, `view_blog_article`, `view_guide`, `view_faq`, `view_promo`, `view_not_found`, `click_service_card`, `click_blog_card`, `price_anchor_click`, `faq_expand`, `scroll_depth` (`25/50/75/90`), `gallery_open`, `language_switch`, `outbound_click`, `consent_update`.

### B. CTR optimalizace podle GSC dat
* Aktualizovány `<title>` a `<meta name="description">` pro stránky s vysokými zobrazeními a nízkým CTR:
  * CS/EN/DE huby (`nails`, `barber`) a `cenik` v `src/i18n/ui.{cs,en,de}.mjs`.
  * DE/EN stránky `gelove-akrylove-nehty-praha-2` v `src/i18n/content.{de,en}.mjs` (`ab 590 CZK` / `from 590 CZK`).
  * Existující články v `src/blog.mjs` a `src/blog-posts-2.mjs` (`kolik-stoji-gelove-nehty-praha`, `manikura-cena-praha-2`, `sundani-gelovych-nehtu`, `pedikura-footlogix-vs-klasicka`, `pansky-strih-praha-2-cena`, `shellac-vs-gellak`, `head-spa-co-to-je`, `gel-nebo-akryl-gel-x`, `uprava-vousu-jak-casto`), všechna data `modified` posunuta na `2026-11-25`.

### C. Nový rich content, SVG grafy & vícejazyčné huby
* **`src/blog-posts-3.mjs` (3 nové CS články):**
  * `/blog/pedikura-cena-praha-2/` (cíleno na `pedikúra cena praha`) + inline SVG cenový graf.
  * `/blog/gel-lak-vs-gelove-nehty/` (cíleno na `gel lak cena salon` / výběr zpevnění vs. modelace) + inline SVG cenový graf.
  * `/blog/pece-o-nehty-po-sundani-gelu/` (cíleno na `péče o nehty po sundání gelových`) + inline SVG graf péče/doplnění.
* **Inline SVG bar chart helper** (`barChart()` v `src/blog-kit.mjs`, stylovaný v `css/style.css`) přidaný i k vybraným cenovým článkům (`kolik-stoji-gelove-nehty-praha`, `pansky-strih-praha-2-cena`, `shellac-vs-gellak`, `manikura-cena-praha-2`).
* **Lokalizovaný FAQ hub (`src/faq-hub.mjs` + `src/i18n/index.mjs`):** `/caste-dotazy/` (CS), `/en/faq/` (EN), `/de/faq/` (DE) s dynamickými cenami z `src/data.mjs` a vzájemným `hreflang`.
* **Noví EN/DE průvodci (`src/guides.mjs`, 8 stránek celkem):**
  * Huby `/en/guides/` a `/de/ratgeber/`.
  * Pár 1: `/en/guides/nail-salon-prague-prices/` ↔ `/de/ratgeber/nagelstudio-prag-preise/`.
  * Pár 2: `/en/guides/walk-in-barber-prague-2/` ↔ `/de/ratgeber/barber-prag-ohne-termin-preise/`.
  * Pár 3: `/en/guides/eyelash-extensions-head-spa-prague/` ↔ `/de/ratgeber/wimpern-head-spa-prag-preise/`.
* **Interní prolinkování & sitemap (`src/pages.mjs`, `scripts/build.mjs`, `scripts/check.mjs`):**
  * Všechny CS služby nyní linkují až `6` relevantních článků (`articlesFor(..., 6)`); každý článek má nyní `7–14` příchozích odkazů.
  * Všechny EN a DE huby, ceník i konkrétní služby nově prolinkovávají své jazykové průvodce (`/en/guides/...`, `/de/ratgeber/...`).
  * `sitemap.xml` má `lastmod` `2026-11-25` a `xhtml:link` alternatívy včetně FAQ a EN/DE průvodců; expirovaná listopadová akce se po `2026-11-16` automaticky skryla v HTML i `llms.txt`.
  * Celkový výstup prošel bez chyb: **`Built 75 pages (cs, en, de)`**, **`All checks passed`**.

---

## 3. Off-page & Backlink plán (co nelze upravit z tohoto repozitáře) ⏳

Podrobná diagnóza viz [`GEO-ANALYSIS.md`](../GEO-ANALYSIS.md#5-backlink-profile--brand-mention-analysis) (`Backlink Health Score: INSUFFICIENT DATA`). Zjištěné konkrétní mezery:

1. **`matejboska.cz` (nejrychlejší kvalitní zpětný odkaz):** Portfolio dnes zobrazuje logo a recenzi ICONO STUDIO bez prokliku. Přidat v projektu portfolia čistý odkaz `https://icono-studio.cz/` s relevantním textem (`ICONO STUDIO — Barber & Nail Salon Praha 2`).
2. **`firmy.cz` & `mapy.cz` (kritické pro lokální SEO + AI vyhledávání v ČR):**
   * Založit a ověřit zápis `ICONO STUDIO` (`Bělehradská 643/77, 120 00 Praha 2 – Nové Město`, `+420 721 376 737`, `IČO 24640077`, `https://icono-studio.cz/`, kategorie Nehtová studia + Pánské kadeřnictví / Barbershop).
   * Na stejné adrese `Bělehradská 643/77` u `firmy.cz` požádat o archivaci/přesun neaktuálního záznamu **`CHOP-CHOP PRAHA`**, aby Seznam/Mapy nespojovaly adresu se starým nájemcem.
3. **`najisto.centrum.cz` a `zlatestranky.cz`:** Vložit konzistentní NAP zápisy (shodné znak po znaku se `src/data.mjs`).
4. **Sociální profily (`sameAs`):** Po dodání URL Instagramu a Facebooku zapsat do `src/data.mjs` (`instagram`, `facebook`) — automaticky se propíší do patičky i JSON-LD `sameAs`.
5. **Google Business Profile (GBP):** Přidat kompletní položky služeb s cenami (odpovídající `src/data.mjs`), nahrát čerstvé fotky interiéru + nehtů a pravidelně týdně přidávat příspěvky s odkazem na `https://icono-studio.cz/` nebo rezervační URL.

---

## 4. Kontaktní formulář & Setmore GA4 napojení (další kroky) ⏳

Viz detailní technický postup v [`docs/analytics-setup.md`](./analytics-setup.md):
* **Setmore GA4:** Vložit `G-WXLSVQBN3C` do Setmore (`Integrations -> Google Analytics`) a v GA4 přidat `iconostudio.setmore.com` + `setmore.com` mezi *Referral Exclusions*, jinak se vrací návštěvník jako nový referral a ztrácí se zdroj akvizice (Google / ChatGPT).
* **Kontaktní formulář na `/kontakt/`:** V repozitáři ani v GBP zatím není potvrzený e-mail studia. Jakmile majitel dodá cílový e-mail nebo službu (např. Resend / Formspree endpoint), přidáme formulář na `/kontakt/` — jeho event `contact_form_submit` + `generate_lead` už v `js/cta.js` běží.

---

## 5. Růstový plán a kontrolní milníky (30 / 60 / 90 dnů)

| Horizont | Akce | Co měřit |
|---|---|---|
| **Den 1 (ihned po deployi na Vercel)** | `node scripts/publish.mjs` → odeslat `sitemap.xml` v GSC + spustit `node scripts/indexnow.mjs` pro Bing/Copilot; označit Key Events v GA4 Adminu; napojit `G-WXLSVQBN3C` v Setmore; opravit `firmy.cz` a odkaz z `matejboska.cz` | Všechny nové URL (`/en/faq/`, `/de/faq/`, `/en/guides/*`, `/de/ratgeber/*`, 3 nové články) bez 4xx chyb; 301 redirect `/gelove-akrylové-nehty-praha-2/` ověřen přes `curl -I` |
| **30 dnů (~25. 12. 2026)** | Audit GSC CTR u upravených článků (`kolik stojí gelové nehty`, `manikúra cena`, `sundání gelových nehtů`) a prvních impresí `en/guides/*`, `de/ratgeber/*`; kontrola GA4 reportu `generate_lead` podle `cta_placement` | Nárůst CTR u top-5 cenových dotazů na `≥ 3–5 %`; stabilní sběr `click_book`, `click_call` a `generate_lead` |
| **60 dnů (~25. 1. 2027)** | Nasadit jména & role týmu do `site.team` + `Person` schema; přidat tématické reálné fotky k článkům; ověřit viditelnost v ChatGPT / Perplexity po zaindexování katalogů (`firmy.cz`, `mapy.cz`, `matejboska.cz`) | Top 10 u `barber ip pavlova`, `pedikúra cena praha 2`, `nagelstudio prag preise`, `walk in barber prague 2`; první měřitelné konverze z AI Search referrerů (`chatgpt.com`, `perplexity.ai`) |
| **90 dnů (~25. 2. 2027)** | Rozšířit CS/EN/DE průvodce podle reálných dotazů v GSC (např. svatební/sezónní manikúra, detailnější péče pro muže) + A/B vyhodnocení umístění Setmore CTA v GA4 (`hero` vs. `band` vs. `sticky`) | Trvalý měsíční růst ne-brand kliknutí a přímých rezervací na `iconostudio.setmore.com` |
