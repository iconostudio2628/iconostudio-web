# GEO & SEO Funnel Analysis — ICONO STUDIO (`icono-studio.cz`)

**Datum analýzy:** 4. prosince 2026 (aktualizace po 2. vlně; původní audit 25. listopadu 2026)  
**Cíl funnelu:** Zvýšení organických poptávek a rezervací termínu na `https://iconostudio.setmore.com/` a telefonických objednávek (`+420 721 376 737`), napříč klasickým Google Search i AI vyhledáváním (Google AI Overviews, Google AI Mode, ChatGPT Search, Perplexity, Bing Copilot).  
**Podklady:** Google Search Console export `icono-studio.cz` (`2026-10-08` až `2026-12-02`), audit zdrojového kódu a výstupu (`75` statických stránek), živá kontrola `GTM-5LQGCHTJ` / `G-WXLSVQBN3C`.

---

## 1. GEO Readiness Score: 83 / 100 (po 2. vlně úprav)

| Oblast | Skóre | Poznámka po 2. vlně (`2026-12-04`) |
|---|---|---|
| Statické HTML (SSR / SSG) & crawlability | 19 / 20 | 100 % předrenderované HTML včetně přímého Google Maps `<iframe>` v `/kontakt/` a patičce, čistý `robots.txt`, vícejazyčný `sitemap.xml` (`lastmod 2026-12-04`) |
| Struktura odpovědí & citovatelnost pasáží | 17 / 20 | Answer-first TL;DR boxy, HTML srovnávací tabulky, inline SVG grafy + nově inline Setmore CRO callouty u článků a EN/DE průvodců |
| Strukturovaná data (Entity & Offer graph) | 19 / 20 | `BeautySalon`/`HairSalon`/`NailSalon`, ověřené `AggregateRating` (`5.0` / `20` recenzí), `Review` položky, `Service`, `OfferCatalog`, `BlogPosting` (`mentions`), `ImageGallery` (`22` fotek) |
| Externí autorita, backlinky & brand mentions | 9 / 20 | Založen a v `sameAs` napojen oficiální profil **`firmy.cz`** (`14105215`); stále chybí dofollow odkaz z `matejboska.cz` a URL sociálních sítí |
| Multijazyčné pokrytí pro AI dotazy (CS/EN/DE) | 19 / 20 | Plné pokrytí CS (`/blog/` + `/caste-dotazy/`), EN (`/en/faq/` + `/en/guides/`), DE (`/de/faq/` + `/de/ratgeber/`) včetně `Nagelstudio Prag Preise` |
| **Celkem** | **83 / 100** | **Výrazný skok v entitních signálech a sociálním důkazu (`20` recenzí + `Firmy.cz` + `22` reálných fotek); prioritou zůstává `matejboska.cz` odkaz, Setmore GA4 a sociální sítě** |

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
- **Co obsahuje po 2. vlně (`2026-12-04`):**
  - Základní NAP fakta (adresa, telefon, otevírací doba, IČO `24640077`), Setmore URL, odkaz na Google Business Profile (`5.0/5` · `20` recenzí) a nově i profil **`Firmy.cz`** (`14105215`).
  - Všech `10` služeb, CS/EN/DE FAQ huby (`/caste-dotazy/`, `/en/faq/`, `/de/faq/`), všech `14` českých blogových článků i sekce `/en/guides/` a `/de/ratgeber/`.
- **Realistické očekávání:** Google Search `llms.txt` aktivně nevyužívá. Soubor slouží jako čistá strojová mapa faktů a URL pro AI asistenty a MCP nástroje pracující na vyžádání.

---

## 5. Backlink Profile & Brand Mention Analysis

> **Backlink Health Score: INSUFFICIENT DATA**  
> Numerické metriky backlink profilu (Domain Authority/Rating, celkový počet odkazujících domén, dofollow/nofollow poměr, toxic score) jsou **`Not Assessed`** — externí SEO API (Ahrefs, Moz, Bing Webmaster, DataForSEO) nejsou v prostředí nakonfigurována a index `Common Crawl` (`CC-MAIN-2026-39`) neobsahoval pro `icono-studio.cz/*` žádné záznamy.

### Přímá ověřená zjištění (aktualizace k 4. 12. 2026)

| Zdroj / entita | Zjištěný stav | Dopad a náprava |
|---|---|---|
| `https://matejboska.cz/` | Zobrazuje logo ICONO STUDIO a textovou referenci, ale obsahuje **0 odkazů** na `https://icono-studio.cz/` (zatímco `icono-studio.cz` z patičky odkazuje ven na `matejboska.cz`) | **Okamžitá oprava:** přidat v portfoliu na `matejboska.cz` přímý dofollow odkaz na `https://icono-studio.cz/` + krátký case study popis (`Bělehradská 643/77, Praha 2`). Mimo tento repozitář (nutno udělat v repu portfolia). |
| `firmy.cz` & `mapy.cz` | **✅ Profil `ICONO STUDIO` založen** (`firmy.cz/detail/14105215-icono-studio-praha-vinohrady.html`) a od 4. 12. 2026 propojen z webu (`sameAs`, patička, `/kontakt/`, `llms.txt`) | Na adrese `Bělehradská 643/77` u `firmy.cz` případně ověřit archivaci předchozího subjektu, aby Mapy.cz ukazovaly čistě `ICONO STUDIO`. |
| `najisto.centrum.cz` & `zlatestranky.cz` | **0 indexovaných záznamů** pro `"ICONO STUDIO"` | Vytvořit konzistentní NAP zápisy (`ICONO STUDIO`, `Bělehradská 643/77, 120 00 Praha 2`, `+420 721 376 737`, `https://icono-studio.cz/`). |
| Wikipedia, Reddit, YouTube, LinkedIn | Žádná zjištěná brandová zmínka mimo Google Business Profile a Firmy.cz | Pro ChatGPT & Perplexity autoritu přidat profil na sociálních sítích (`sameAs` v `src/data.mjs` je připraven na `instagram` a `facebook`, momentálně `null`) a krátká showcase videa / Reels s odkazem v profilu. |
| Google Search Console (`Pages.csv`) | Parametrické URL `/?rwg_token=...` (Reserve with Google) na `/` | V pořádku — stránky mají správně nastavený `<link rel="canonical" href="https://icono-studio.cz/">`, tokeny nekanibalizují a netřeba je blokovat v `robots.txt`. |

---

## 6. GSC Funnel Data & Passage-Level Citability (`2026-10-08` – `2026-12-02`)

- **Celkem v GSC:** `186` kliknutí, `6 038` zobrazení, CTR `3,08 %` (po nasazení 1. vlny `25. 11.` – `2. 12.` zrychlilo tempo kliků ze `2,96/den` na **`5,50/den`**, zobrazení z `86,5/den` na **`235,5/den`**).
- **Zařízení:** Mobil `142` kliknutí / `4 313` zobr. (`3,29 %` CTR, poz. `6,49`), Desktop `43` / `1 684` (`2,55 %` CTR, poz. `13,64`), Tablet `1` / `41`.
- **Země:** CZ `160` / `5 053` (`poz. 7,97`), DACH dohromady **`514` zobr. / `11` kliknutí** (DE `302/5`, AT `174/4`, CH `38/2`), EN stránka `/en/` má `11` kliků / `255` zobr. a `/en/gel-acrylic-nails-prague-2/` narostla na `211` zobr. (`5` kliků).
- **Citovatelnost pasáží po 2. vlně:**
  - Všechny články v `src/blog*.mjs` a průvodci v `src/guides.mjs` mají answer-first `<aside class="post-tldr">`, odstavce `≤ 75` slov, srovnávací `<table class="cmp cmp--text">`, inline SVG grafy a ve klíčových cenových/barber článcích nově i inline konverzní blok `<aside class="post-callout">`.

---

## 7. Server-Side Rendering Check

- **Výsledek:** **PASS (Statický HTML build, `0` klientské závislosti pro obsah a schema).**
- Každá z `75` vygenerovaných stránek obsahuje kompletní `<h1>`, cenové tabulky, srovnávací grafy (SVG), FAQ sekci, interní odkazy i JSON-LD přímo v HTML odpovědi. JavaScript obsluhuje pouze animace, lightbox galerie, mobilní menu, cookie consent (`js/consent.js`) a GA4/GTM eventy (`js/cta.js`).

---

## 8. Další doporučené kroky mimo repozitář (po 2. vlně)

1. **Propojit Setmore s GA4 `G-WXLSVQBN3C` a nastavit Key Events v GA4 Adminu:** Bez toho měříte proklik na Setmore (`click_book`, `generate_lead`), ale nevidíte dokončení rezervace uvnitř `iconostudio.setmore.com`.
2. **Doplnit zpětný odkaz z `matejboska.cz` + zápisy `najisto.centrum.cz` / `zlatestranky.cz`:** Odblokuje přímý dofollow backlink a posílí entitní autoritu pro `barber praha 2` (poz. `45,33`) i `barber ip pavlova` (poz. `4,67`).
3. **Vyplnit `site.instagram` a `site.facebook` v `src/data.mjs` + rozjet Google Business Profile (služby s cenami + Q&A + týdenní posty):** Uzavře `sameAs` entitní graf v `LocalBusiness` JSON-LD.
4. **Doplnit reálný kontaktní formulář (nebo potvrdit e-mail pro příjem poptávek) na `/kontakt/`:** Sledování `contact_form_submit` + `generate_lead` je už v `js/cta.js` připravené, ale na webu zatím fyzicky není `<form>` ani e-mailová adresa studia.
5. **Přidat reálná jména a medailonky týmu (`site.team` v `src/data.mjs`) a autentické fotky z barber křesla (úprava vousů / břitva):** Odemkne `Person` schema + zlepší E-E-A-T signály a konverzi u `úprava vousů`.

---

## 9. Schema Status & Recommendations

| Schema typ | Kde je nasazeno | Stav |
|---|---|---|
| `BeautySalon` / `HairSalon` / `NailSalon` (`/#business`) | Všech `75` stránek | ✅ Doplněno `knowsAbout` (CS/EN/DE), `ReserveAction`, otevírací doba, IČO, `Firmy.cz` + GBP `sameAs`; na homepage `17` neprázdných `Review` položek z celkových `20` Google recenzí. |
| `AggregateRating` | Všech `75` stránek (`/#business`) | ✅ Nasazeno ověřené skóre **`5.0` z `5`** při **`20` recenzích** na Googlu. |
| `Service` + `OfferCatalog` | 10 služeb × 3 jazyky + `/cenik/` (3 jazyky) | ✅ Generuje `Product snippets` v Search (`552` zobr. / `8` kliknutí, CTR `1,45 %` v `Search appearance.csv`). |
| `BlogPosting` | `14` CS článků + `6` EN/DE průvodců | ✅ Obsahuje `wordCount`, `datePublished`, `dateModified`, `mentions` (propojení na konkrétní `Service` URL). |
| `FAQPage` | Stránky s viditelným FAQ | ℹ️ Synchronní s viditelným textem (hlídá `check.mjs`), Google FAQ rich results ukončil 7. 5. 2026 — ponechat jako čistý datový popis bez spoléhání na SERP rozšíření. |
| `Person` (autor / tým) | *Zatím `Organization`* | ⏳ Napojit, jakmile majitel dodá reálná jména a praxi barbera/manikérky. |

---

## 10. Content Reformatting Suggestions (Pro 2. vlnu)

1. **Posílení ne-brand barber dotazů (`barber praha 2`, `pánské kadeřnictví praha 2`):** Jakmile dorazí fotky ze stříhání vousů a interiéru barbershopu, nahradit v článcích o barberu opakovanou fotku vchodu za reálné fotky práce (před/po, fade, břitva) a přidat krátký odstavec „Co říct barberovi“ na `/panske-strihy-praha-2/`.
2. **Důkaz ceny a času u EN/DE návštěvníků:** Uvést u Setmore tlačítka na EN/DE průvodcích orientační délku návštěvy, až ji majitel potvrdí z reálného Setmore nastavení (dnes se délka návštěvy nevymýšlí).
3. **Sledování kanibalizace v GSC po 4 týdnech (`~2026-12-23`):** Zkontrolovat dotazy `pedikúra cena praha`, `gel lak vs gelové nehty`, `manikúra cena`, `nagelstudio prag preise`, `walk in barber prague`, `eyelash extensions` a potvrdit, že Google zobrazuje cílové články/průvodce nebo transakční stránky bez míchání.
