# GEO & SEO Funnel Analysis — ICONO STUDIO (`icono-studio.cz`)

**Datum analýzy:** 25. listopadu 2026  
**Cíl funnelu:** Zvýšení organických poptávek a rezervací termínu na `https://iconostudio.setmore.com/` a telefonických objednávek (`+420 721 376 737`), napříč klasickým Google Search i AI vyhledáváním (Google AI Overviews, Google AI Mode, ChatGPT Search, Perplexity, Bing Copilot).  
**Podklady:** Google Search Console export `icono-studio.cz` (`2026-10-08` až `2026-11-23`), audit zdrojového kódu a výstupu (`75` statických stránek), živá kontrola `GTM-5LQGCHTJ` / `G-WXLSVQBN3C` v headless Chrome.

---

## 1. GEO Readiness Score: 74 / 100 (po 1. vlně úprav)

| Oblast | Skóre | Poznámka po 1. vlně |
|---|---|---|
| Statické HTML (SSR / SSG) & crawlability | 18 / 20 | 100 % předrenderované HTML bez nutnosti JS pro obsah, čistý `robots.txt` a vícejazyčný `sitemap.xml` |
| Struktura odpovědí & citovatelnost pasáží | 16 / 20 | Answer-first TL;DR boxy, HTML srovnávací tabulky, nově inline SVG grafy a EN/DE průvodci v `src/guides.mjs` |
| Strukturovaná data (Entity & Offer graph) | 15 / 20 | `BeautySalon`/`HairSalon`/`NailSalon`, `Review` (6 ověřených recenzí), `Service`, `OfferCatalog`, `BlogPosting` (`mentions`) |
| Externí autorita, backlinky & brand mentions | 6 / 20 | Nejslabší článek: 0 odkazů v českých katalozích (`firmy.cz` zobrazuje starého nájemce), chybí zpětný odkaz z `matejboska.cz` |
| Multijazyčné pokrytí pro AI dotazy (CS/EN/DE) | 19 / 20 | Plné pokrytí CS (`/blog/` + `/caste-dotazy/`), EN (`/en/faq/` + `/en/guides/`), DE (`/de/faq/` + `/de/ratgeber/`) |
| **Celkem** | **74 / 100** | **Silný on-page základ; hlavní nevyužitý potenciál leží off-page (entity, adresáře, recenze, autorská bio)** |

> **Metodická poznámka (Google Search Relations — AI Optimization Guide, 2026):**  
> Veškerá doporučení níže odlišují doložené technické standardy (kvalita obsahu, statický HTML rendering, struktura entity, GBP, reálné recenze) od neověřených mýtů (`llms.txt` Google Search ignoruje; `FAQPage` rich snippets Google ukončil 7. 5. 2026).

---

## 2. Platform Breakdown (AI Search & LLM Visibility)

| Platforma | Skóre (po 1. vlně) | Hlavní signály citování | Stav pro ICONO STUDIO |
|---|---|---|---|
| **Google AI Overviews** | 76 / 100 | Silně koreluje s pozicí v klasickém Search + answer-first bloky | Top 10 pozice už u `kolik stojí gelové nehty` (poz. 2,91), `footlogix co to je` (8,58), `barber belehradska` (5,81); po 1. vlně přidány přímé cenové přehledy v titulcích a grafech |
| **Google AI Mode** | 71 / 100 | Méně závislé na top 5 pozicích; čerpá z čerstvosti (<3 měsíce), entitní jasnosti a konkrétních dat | Silná čerstvost (`2026-11-25`), jednoznačné ceny z `src/data.mjs`, ale bez externích citací a bez pojmenovaných odborníků (`Person` schema) |
| **ChatGPT Search** | 58 / 100 | `OAI-SearchBot` crawl + autoritativní třetí strany (adresáře, weby tvůrců, Reddit/fóra, Bing/indexové zdroje) | Bot povolen a web čitelný bez JS; v ChatGPT zatím schází třetí-stranové zmínky o `ICONO STUDIO` mimo vlastní doménu a GBP |
| **Perplexity** | 56 / 100 | `PerplexityBot` crawl + komunitní/lokální zmínky a strukturovaná fakta | Přímé srovnávací tabulky (`Shellac vs. Gellak`, `Footlogix vs. klasická`, `EN/DE průvodci`) jsou ideální pro extrakci, chybí externí zmínky |
| **Bing Copilot** | 64 / 100 | Bing index + IndexNow + strukturovaná lokální fakta | V repu připraven `scripts/indexnow.mjs`; po nasazení na Vercel nutno odeslat a propojit Bing Webmaster Tools |

---

## 3. AI Crawler Access Status (`robots.txt`)

Soubor `robots.txt` (`https://icono-studio.cz/robots.txt`) explicitně povoluje klíčové vyhledávací boty a přes `User-agent: * / Allow: /` neblokuje žádného trénovacího ani vyhledávacího bota. Níže jsou role odděleny:

### A. Search & Real-Time Citation Crawlers (živá citovatelnost v AI odpovědích)
| Crawler | Provozovatel | Stav v `robots.txt` | Řízená schopnost |
|---|---|---|---|
| `OAI-SearchBot` | OpenAI (ChatGPT Search) | **Allowed** (explicitně + `*`) | Živé vyhledávání a citování stránek v ChatGPT Search |
| `Googlebot` | Google Search / AIO / AI Mode | **Allowed** (explicitně + `*`) | Klasické vyhledávání, Google AI Overviews, AI Mode |
| `Bingbot` | Microsoft Bing / Copilot | **Allowed** (explicitně + `*`) | Index pro Bing Search a Microsoft Copilot |
| `PerplexityBot` | Perplexity AI | **Allowed** (explicitně + `*`) | Indexování a živé odpovědi v Perplexity |
| `Claude-SearchBot` | Anthropic | **Allowed** (explicitně + `*`) | Vyhledávání a citace v Claude Search |
| `Applebot` | Apple (Siri / Spotlight / Search) | **Allowed** (explicitně + `*`) | Apple vyhledávání a lokální karty |
| `ChatGPT-User` | OpenAI (uživatelské procházení na vyžádání) | **Allowed** (přes `*`) | On-demand načtení URL z ChatGPT promptu |

### B. Foundation-Model Training Crawlers (trénink modelů)
| Crawler | Provozovatel | Stav v `robots.txt` | Řízená schopnost |
|---|---|---|---|
| `GPTBot` | OpenAI | **Allowed** (přes `*`) | Trénink budoucích modelů OpenAI |
| `Google-Extended` | Google Gemini | **Allowed** (přes `*`) | Použití obsahu pro trénink/uzemnění Gemini |
| `CCBot` | Common Crawl | **Allowed** (přes `*`) | Veřejný webový korpus pro LLM |
| `ClaudeBot` | Anthropic | **Allowed** (přes `*`) | Trénink modelů Anthropic |
| `Applebot-Extended` | Apple Intelligence | **Allowed** (přes `*`) | Trénink modelů Apple |

---

## 4. `llms.txt` Status

- **Stav:** **Přítomno a aktualizováno** (`https://icono-studio.cz/llms.txt`).
- **Co obsahuje po 1. vlně:**
  - Základní NAP fakta (adresa, telefon, otevírací doba, IČO `24640077`), Setmore URL a odkaz na Google Business Profile.
  - Automaticky odstraněna expirovaná akce (`promoOver() === true`, akce skončila `2026-11-16`).
  - Všech `10` služeb, CS/EN/DE FAQ huby (`/caste-dotazy/`, `/en/faq/`, `/de/faq/`), všech `14` českých blogových článků i nové sekce `/en/guides/` a `/de/ratgeber/`.
- **Realistické očekávání:** Google Search `llms.txt` aktivně nevyužívá. Soubor slouží jako čistá strojová mapa faktů a URL pro AI asistenty a MCP nástroje pracující na vyžádání.

---

## 5. Backlink Profile & Brand Mention Analysis

> **Backlink Health Score: INSUFFICIENT DATA**  
> Numerické metriky backlink profilu (Domain Authority/Rating, celkový počet odkazujících domén, dofollow/nofollow poměr, toxic score) jsou **`Not Assessed`** — externí SEO API (Ahrefs, Moz, Bing Webmaster, DataForSEO) nejsou v prostředí nakonfigurována a index `Common Crawl` (`CC-MAIN-2026-39`) neobsahoval pro `icono-studio.cz/*` žádné záznamy.

### Přímá ověřená zjištění (live web / SERP kontrola k 25. 11. 2026)

| Zdroj / entita | Zjištěný stav | Dopad a náprava |
|---|---|---|
| `https://matejboska.cz/` | Zobrazuje logo ICONO STUDIO a textovou referenci, ale obsahuje **0 odkazů** na `https://icono-studio.cz/` (zatímco `icono-studio.cz` z patičky odkazuje ven na `matejboska.cz`) | **Okamžitá oprava:** přidat v portfoliu na `matejboska.cz` přímý dofollow odkaz na `https://icono-studio.cz/` + krátký case study popis (`Bělehradská 643/77, Praha 2`). Mimo tento repozitář (nutno udělat v repu portfolia). |
| `firmy.cz` & `mapy.cz` | Pro `"ICONO STUDIO"` **0 indexovaných profilů**; na adrese `Bělehradská 643/77` je na `firmy.cz` stále veden předchozí podnik **`CHOP-CHOP PRAHA`** | **Kritický místní blokátor:** zaregistrovat `ICONO STUDIO` na `firmy.cz` (napojí se do `mapy.cz` a českého Seznam ekosystému) a nahlásit přesun/uzavření starého profilu `CHOP-CHOP PRAHA` na této adrese. |
| `najisto.centrum.cz` & `zlatestranky.cz` | **0 indexovaných záznamů** pro `"ICONO STUDIO"` | Vytvořit konzistentní NAP zápisy (`ICONO STUDIO`, `Bělehradská 643/77, 120 00 Praha 2`, `+420 721 376 737`, `https://icono-studio.cz/`). |
| Wikipedia, Reddit, YouTube, LinkedIn | Žádná zjištěná brandová zmínka mimo Google Business Profile | Pro ChatGPT & Perplexity autoritu přidat profil na sociálních sítích (`sameAs` v `src/data.mjs` je připraven na `instagram` a `facebook`, momentálně `null`) a krátká showcase videa / Reels s odkazem v profilu. |
| Google Search Console (`Pages.csv`) | `147` parametrických URL `/?rwg_token=...` (Reserve with Google) s `1` kliknutím | V pořádku — stránky mají správně nastavený `<link rel="canonical" href="https://icono-studio.cz/">`, tokeny nekanibalizují a netřeba je blokovat v `robots.txt`. |

---

## 6. GSC Funnel Data & Passage-Level Citability (`2026-10-08` – `2026-11-23`)

- **Celkem v GSC:** `138` kliknutí, `3 945` zobrazení, CTR `3,50 %` (posledních 23 dnů: `90` kliknutí / `3 109` zobr. vs. prvních 24 dnů `48` / `836` — organický dosah roste ~`3,7×`).
- **Zařízení:** Mobil `113` kliknutí / `2 893` zobr. (`3,91 %` CTR, poz. `6,0`), Desktop `25` kliknutí / `1 023` zobr. (`2,44 %` CTR, poz. `15,32`).
- **Země:** CZ `118` / `3 304` (`poz. 8,23`), DACH dohromady `350` zobr. (DE `200`, AT `120`, CH `30`), EN/mezinárodní návštěvnost roste na `/en/` (`205` zobr.) a `/en/gel-acrylic-nails-prague-2/` (`168` zobr.).
- **Citovatelnost pasáží po 1. vlně:**
  - Všechny články v `src/blog.mjs`, `src/blog-posts-2.mjs`, nově `src/blog-posts-3.mjs` a průvodci v `src/guides.mjs` mají answer-first `<aside class="post-tldr">`, odstavce `≤ 75` slov, srovnávací `<table class="cmp cmp--text">` a inline SVG grafy (`<figure class="post-chart">`), vše v prvních 25–30 % textu a s reálnými čísly z `src/data.mjs`.

---

## 7. Server-Side Rendering Check

- **Výsledek:** **PASS (Statický HTML build, `0` klientské závislosti pro obsah a schema).**
- Každá z `75` vygenerovaných stránek obsahuje kompletní `<h1>`, cenové tabulky, srovnávací grafy (SVG), FAQ sekci, interní odkazy i JSON-LD přímo v HTML odpovědi. JavaScript obsluhuje pouze animace, lightbox galerie, mobilní menu, cookie consent (`js/consent.js`) a GA4/GTM eventy (`js/cta.js`).

---

## 8. Top 5 Highest-Impact Next Changes (2. vlna)

1. **Propojit Setmore s GA4 `G-WXLSVQBN3C` a nastavit Key Events v GA4 Adminu:** Bez toho měříte proklik na Setmore (`click_book`, `generate_lead`), ale nevidíte dokončení rezervace uvnitř `iconostudio.setmore.com`.
2. **Založit `firmy.cz` / `mapy.cz` + opravit starý profil `CHOP-CHOP PRAHA` + doplnit zpětný odkaz z `matejboska.cz`:** Okamžité odblokování lokálních backlinků a správného přiřazení adresy `Bělehradská 643/77` v českých mapách a AI vyhledávačích.
3. **Vyplnit `site.instagram` a `site.facebook` v `src/data.mjs` + rozjet Google Business Profile (služby s cenami + Q&A + týdenní posty):** Uzavře `sameAs` entitní graf v `LocalBusiness` JSON-LD a zlepší viditelnost na lokální dotazy `barber praha 2` (poz. `44,25`) a `barber ip pavlova` (poz. `4,74`).
4. **Doplnit reálný kontaktní formulář (nebo potvrdit e-mail pro příjem poptávek) na `/kontakt/`:** Sledování `contact_form_submit` + `generate_lead` je už v `js/cta.js` připravené, ale na webu zatím fyzicky není `<form>` ani e-mailová adresa studia.
5. **Přidat reálná jména a medailonky týmu (`site.team` v `src/data.mjs`) a autentické fotky k článkům (sundání nehtů, Head Spa, řasy):** Odemkne `Person` schema + zlepší E-E-A-T signály (Google "Who/How/Why") a konverzi v Search/AI.

---

## 9. Schema Status & Recommendations

| Schema typ | Kde je nasazeno | Stav |
|---|---|---|
| `BeautySalon` / `HairSalon` / `NailSalon` (`/#business`) | Všech `75` stránek | ✅ Doplněno `knowsAbout` (CS/EN/DE), `ReserveAction`, otevírací doba, IČO; na homepage nově `6` ověřených `Review` položek ze `site.reviews`. |
| `AggregateRating` | *Záměrně nenasazeno* | ⏳ Chybí ověřený aktuální počet všech GBP recenzí a průměrné skóre — vkládat až po ověření (nikdy nevymýšlet). |
| `Service` + `OfferCatalog` | 10 služeb × 3 jazyky + `/cenik/` (3 jazyky) | ✅ Generuje `Product snippets` v Search (`378` zobr. v `Search appearance.csv`). |
| `BlogPosting` | `14` CS článků + `6` EN/DE průvodců | ✅ Obsahuje `wordCount`, `datePublished`, `dateModified`, `mentions` (propojení na konkrétní `Service` URL). |
| `FAQPage` | Stránky s viditelným FAQ | ℹ️ Synchronní s viditelným textem (hlídá `check.mjs`), Google FAQ rich results ukončil 7. 5. 2026 — ponechat jako čistý datový popis bez spoléhání na SERP rozšíření. |
| `Person` (autor / tým) | *Zatím `Organization`* | ⏳ Napojit, jakmile majitel dodá reálná jména a praxi barbera/manikérky. |

---

## 10. Content Reformatting Suggestions (Pro 2. vlnu)

1. **Posílení ne-brand barber dotazů (`barber praha 2`, `pánské kadeřnictví praha 2`):** Jakmile dorazí fotky ze stříhání vousů a interiéru barbershopu, nahradit v článcích o barberu opakovanou fotku vchodu za reálné fotky práce (před/po, fade, břitva) a přidat krátký odstavec „Co říct barberovi“ na `/panske-strihy-praha-2/`.
2. **Důkaz ceny a času u EN/DE návštěvníků:** Uvést u Setmore tlačítka na EN/DE průvodcích orientační délku návštěvy, až ji majitel potvrdí z reálného Setmore nastavení (dnes se délka návštěvy nevymýšlí).
3. **Sledování kanibalizace v GSC po 4 týdnech (`~2026-12-23`):** Zkontrolovat dotazy `pedikúra cena praha`, `gel lak vs gelové nehty`, `manikúra cena`, `nagelstudio prag preise`, `walk in barber prague`, `eyelash extensions` a potvrdit, že Google zobrazuje cílové články/průvodce nebo transakční stránky bez míchání.
