# Analytika, Consent Mode v2 a měření poptávek (GA4 + GTM + Setmore)

Technický přehled implementace nasazené v kódu webu `https://icono-studio.cz/` (`src/layout.mjs`, `js/consent.js`, `js/cta.js`, `js/showcase.js`) a checklist pro nastavení v účtech Google Analytics 4 a Setmore.

---

## 1. Jak je měření postaveno

* **Kontejner v `<head>`:** `https://www.googletagmanager.com/gtm.js?id=GTM-5LQGCHTJ` (Google Tag pro GA4 property **`G-WXLSVQBN3C`**).
* **Consent Mode v2 (GDPR):**
  * Ještě před načtením `gtm.js` nastavuje `<head>` výchozí stav:
    * `ad_storage: 'denied'`
    * `ad_user_data: 'denied'`
    * `ad_personalization: 'denied'`
    * `analytics_storage: 'denied'`
    * `functionality_storage: 'granted'`
    * `security_storage: 'granted'`
    * `wait_for_update: 500`
  * Zapnuto `ads_data_redaction: true` a `url_passthrough: true`.
  * Pro návratné návštěvníky se v `<head>` synchronně obnovuje volba z `localStorage['icono_consent_v1']` ještě před odesláním prvního `page_view`.
* **Cross-domain tracking:** V `<head>` je nastaven `gtag('set', 'linker', { domains: ['icono-studio.cz', 'iconostudio.setmore.com'] })`, takže při prokliku na Setmore se předává parametr `_gl` pro zachování session.
* **Technický detail ověřený v Chrome DevTools:** Všude se volá funkce `window.gtag(...)` (která vkládá `Arguments` objekt do `window.dataLayer`, nikoli prosté JS pole). Živá verifikace na `http://localhost:5173/` potvrdila:
  * Před souhlasem: `POST .../g/collect?tid=G-WXLSVQBN3C` odchází s `gcs=G100` (`[204]`).
  * Po odmítnutí („Jen nezbytné“): `gcd=13q3q3q2q5l1` (`consent_update`, `[204]`).
  * Po přijetí („Povolit vše“): `gcs=G111&gcd=13r3r3r2r5l1` (`[204]`) a všechny kliky a konverze odcházejí plnohodnotně přes `transport_type: 'beacon'`.

---

## 2. Katalog měřených událostí (`js/cta.js`, `js/consent.js`, `js/showcase.js`)

### A. Key Events (hlavní poptávkové události)
V **GA4 → Správce → Zobrazení dat → Události** označte hvězdičkou (**Označit jako klíčovou událost / Key Event**):

| Název události | Kdy se spustí | Hlavní parametry |
|---|---|---|
| **`generate_lead`** *(primární souhrnná konverze)* | Klik na Setmore rezervaci, klik na `tel:` nebo odeslání kontaktního formuláře | `lead_type` (`booking` \| `phone` \| `form`), `lead_channel` (`setmore` \| `tel` \| `contact_form`), `cta_placement`, `service_slug`, `booking_url`, `value`, `currency` (`CZK`) |
| **`click_book`** | Klik na libovolný odkaz vedoucí na `iconostudio.setmore.com` | `cta_placement` (`hero`, `band`, `table`, `sig`, `option`, `final`, `sticky`, `header`, `footer`, `post`, `gallery`), `booking_url`, `service_slug`, `is_direct_service`, `link_text` |
| **`click_call`** | Klik na telefonní odkaz (`tel:+420721376737`) | `cta_placement`, `phone_number` |
| **`contact_form_submit`** | Odeslání libovolného `<form>` (`submit` event na dokumentu) | `form_id`, `form_name`, `cta_placement` |
| **`click_directions`** | Klik na navigaci do Google Maps | `cta_placement`, `link_url` |

> **Poznámka k `cta_click`:** Pro zpětnou kompatibilitu se dál posílá i `cta_click` (`cta_placement`, `cta_channel`: `book` | `call`).

### B. Funnel, obsahové a UX události
| Událost | Význam v trychtýři |
|---|---|
| `view_service` | Zobrazení detailu služby (`service_slug`, `price_from` v CZK) |
| `view_hub` | Zobrazení rozcestníku (`hub_type`: `nails` \| `barber`) |
| `view_price_list` | Zobrazení kompletního ceníku |
| `view_contact` | Zobrazení kontaktní stránky a otevírací doby |
| `view_blog_article` | Zobrazení českého blogového článku (`article_slug`, `article_category`) |
| `view_guide` | Zobrazení EN/DE průvodce (`guide_slug`) |
| `view_faq` | Zobrazení stránky Časté dotazy (`/caste-dotazy/`, `/en/faq/`, `/de/faq/`) |
| `view_promo` / `view_not_found` | Zobrazení promo stránky / stránky 404 (`requested_path`) |
| `click_service_card` | Proklik ze sekce karet služeb nebo duo hero na konkrétní službu |
| `click_blog_card` | Proklik na blogový článek nebo EN/DE průvodce |
| `price_anchor_click` | Klik na rychlé kotvy v ceníku / FAQ (`target_anchor`) |
| `faq_expand` | Rozkliknutí otázky v akordeonu (`question_text`) |
| `scroll_depth` | Dosažení `25 %`, `50 %`, `75 %`, `90 %` délky stránky |
| `gallery_open` | Otevření lightboxu galerie nehtů (`gallery_item`, `gallery_tag`) |
| `language_switch` | Přepnutí jazyka CZ / EN / DE (`target_lang`, `link_url`) |
| `click_review` / `click_reviews_all` / `click_promo` | Klik na napsání recenze, zobrazení Google recenzí, akci |
| `outbound_click` | Jiný externí odkaz mimo `icono-studio.cz` |
| `consent_update` | Uložení nebo změna cookie souhlasu (`analytics_consent`, `marketing_consent`) |

---

## 3. Doporučené kroky v GA4 Admin & Setmore (po nasazení)

1. **Setmore — napojení GA4:**
   * Přihlaste se do Setmore → **Integrations (Apps & Integrations) → Google Analytics**.
   * Vložte Measurement ID **`G-WXLSVQBN3C`** (Content Security Policy Setmore už `googletagmanager.com` i `google-analytics.com` povoluje).
   * Tím změříte nejen proklik z webu (`click_book` / `generate_lead`), ale i průchod rezervačním kalendářem a dokončení rezervace přímo na `iconostudio.setmore.com`.
2. **GA4 — Vyloučení nežádoucích odkazujících stránek (Referral Exclusions):**
   * **Správce → Datové streamy → Web (`icono-studio.cz`) → Konfigurovat nastavení značek → Seznam nežádoucích odkazujících stránek**:
   * Přidejte `iconostudio.setmore.com` a `setmore.com`, aby návrat uživatele ze Setmore nepřepsal původní zdroj (Google / ChatGPT / Instagram).
3. **GA4 — Vlastní dimenze (Custom Dimensions) pro reporty:**
   * Zaregistrujte v GA4 tyto parametry událostí, ať je vidíte v Průzkumech (Explorations):
     * `cta_placement`, `service_slug`, `lead_type`, `lead_channel`, `page_route`, `lang`, `article_slug`, `guide_slug`, `percent_scrolled`.
4. **Kontaktní formulář na webu:**
   * Na stránce `/kontakt/` v tuto chvíli **není** žádný `<form>` ani zveřejněný e-mail studia (v repozitáři nebyl potvrzený cílový e-mail ani backend pro odesílání).
   * Listener pro `submit` (`contact_form_submit` + `generate_lead`) v `js/cta.js` je už připravený a otestovaný. Jakmile potvrdíte cílový e-mail nebo službu (např. Formspree / Resend), můžeme formulář bezpečně doplnit na `/kontakt/`.
