import {
  site, links, nav, groupById, formatPrice, kc, groupMin, itemById, priceGroups, promo, promoOver,
} from './data.mjs';
import { getServicePages, areaMeta } from './content.mjs';
import {
  t, tList, getLang, LANGS, LANG_META, pathFor, lp, keyForCsPath, localizeLinks,
} from './i18n/index.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s) => String(s).replace(/<[^>]*>/g, '');

/* ---------- icons (Lucide-style, stroke) ---------- */
const ICON_PATHS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  calendar: '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
};
export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;

/* ---------- flags (inline SVG – emoji flags do not render on Windows) ---------- */
const FLAGS = {
  cs: '<rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#d7141a"/><path d="M0 0 30 20 0 40Z" fill="#11457e"/>',
  en: '<rect width="60" height="40" fill="#012169"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0 60 40M60 0 0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="7"/>',
  de: '<rect width="60" height="13.4" fill="#000"/><rect y="13.3" width="60" height="13.4" fill="#d00"/><rect y="26.6" width="60" height="13.4" fill="#ffce00"/>',
};
export const flag = (l) => `<svg class="flag" viewBox="0 0 60 40" width="24" height="16" aria-hidden="true" focusable="false">${FLAGS[l]}</svg>`;

/** Language switch: every page links to its twin in the other languages (never auto-redirects). */
const langSwitch = (key, variant, alternates) => {
  const items = LANGS.map((l) => {
    const meta = LANG_META[l];
    const alternate = alternates?.items.find((item) => item.hreflang === meta.htmlLang);
    const href = alternate?.href || pathFor(key || 'home', l);
    const cur = l === getLang();
    return `<a class="lang-btn${cur ? ' is-current' : ''}" href="${href}" hreflang="${meta.htmlLang}" lang="${meta.htmlLang}"${cur ? ' aria-current="true"' : ''} title="${meta.name}" aria-label="${meta.name}" data-track="click_lang_${l}">${flag(l)}<span class="lang-name">${meta.name}</span></a>`;
  }).join('');
  return `<div class="lang lang--${variant}" role="group" aria-label="${esc(t('nav.langAria'))}">${items}</div>`;
};

/* ---------- CTA buttons ---------- */
// data-track feeds the GA4 / GTM dataLayer events (see js/main.js)
// `place` (optional) names the spot on the page – js/cta.js reports it as cta_placement (hero, band, final …)
const placeAttr = (place) => (place ? ` data-cta="${place}"` : '');
// Two CTAs everywhere: “Rezervovat termín” (primary, opens Setmore – the service on service pages) and “Zavolat”.
export const btnBook = (label = t('btn.book'), cls = '', place = '') =>
  `<a class="btn btn--book ${cls}" href="${links.book}" target="_blank" rel="noopener" data-track="click_book"${placeAttr(place)}>${icon('calendar')}<span>${label}</span></a>`;
export const btnCall = (label = t('btn.call'), cls = '', place = '') =>
  `<a class="btn btn--ghost ${cls}" href="${links.call}" data-track="click_call"${placeAttr(place)}>${icon('phone')}<span>${label}</span></a>`;

/* ---------- time-limited promotion (15 % off all services until the end of 2026) ---------- */
// Everything promo carries `data-promo-live`: it is hidden by CSS once <html> has the class `promo-over`
// (set at build time after the end date, and by the inline script in <head> for visitors on an older deploy).
export const promoBadge = (cls = '') => `<span class="promo-badge${cls ? ` ${cls}` : ''}" data-promo-live><b>${t('promo.badge')}</b><span>${t('promo.dates')}</span></span>`;
export const promoPill = (tone = 'dark') => `<a class="promo-pill promo-pill--${tone}" href="${promo.path}" data-promo-live data-track="click_promo">${promoBadge('promo-badge--inline')}<span class="promo-pill-text">${t('promo.pill')}</span>${icon('arrow')}</a>`;
export const promoBand = () => `
  <section class="band promo-band" data-promo-live aria-label="${esc(t('promo.band.title'))}">
    <div class="wrap band-in">
      <div class="promo-band-mark" aria-hidden="true"><b>${t('promo.badge')}</b></div>
      <div class="band-copy"><p class="eyebrow">${t('promo.band.eyebrow')}</p><p class="band-title">${t('promo.band.title')}</p><p>${t('promo.band.text')}</p></div>
      <div class="band-actions"><a class="btn btn--light btn--lg" href="${promo.path}" data-track="click_promo">${t('promo.band.more')} ${icon('arrow')}</a>${btnBook(t('btn.book'), 'btn--lg', 'band')}</div>
    </div>
  </section>`;
export const promoFor = (slug) => promo.slugs.includes(slug);
// Popup (native <dialog>): shown once per browser session by js/promo-popup.js, never on the promotion page itself.
export const promoPopup = () => `
  <dialog class="promo-popup" data-promo-popup data-promo-live aria-labelledby="promo-popup-title" aria-label="${esc(t('promo.popup.aria'))}">
    <button type="button" class="promo-popup-close" data-promo-popup-close aria-label="${esc(t('promo.popup.close'))}">${icon('close')}</button>
    <p class="eyebrow">${t('promo.popup.eyebrow')}</p>
    <p class="promo-popup-mark" aria-hidden="true">${t('promo.badge')}</p>
    <h2 class="promo-popup-title" id="promo-popup-title">${t('promo.popup.title')}</h2>
    <p class="promo-popup-text">${t('promo.popup.text')}</p>
    <div class="promo-popup-code">
      <span class="promo-popup-code-label">${t('promo.popup.codeLabel')}</span>
      <strong class="promo-popup-code-value" data-promo-code>${promo.code}</strong>
      <button type="button" class="promo-popup-copy" data-promo-copy data-label-copy="${esc(t('promo.popup.copy'))}" data-label-copied="${esc(t('promo.popup.copied'))}">${t('promo.popup.copy')}</button>
    </div>
    <div class="promo-popup-actions">
      ${btnBook(t('btn.book'), 'btn--lg', 'promo-popup')}
      <a class="btn btn--ghost btn--lg" href="${promo.path}" data-track="click_promo" data-cta="promo-popup">${t('promo.popup.more')}</a>
    </div>
  </dialog>`;

/* ---------- breadcrumbs ---------- */
export const breadcrumbs = (trail) => {
  const items = [{ name: t('crumbs.home'), href: '/' }, ...trail];
  return `<nav class="crumbs" aria-label="${esc(t('crumbs.aria'))}"><ol>${items
    .map((it, i) => (i === items.length - 1
      ? `<li aria-current="page">${esc(it.name)}</li>`
      : `<li><a href="${it.href}">${esc(it.name)}</a></li>`))
    .join('')}</ol></nav>`;
};
export const breadcrumbSchema = (trail, absolute) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: t('crumbs.home'), href: '/' }, ...trail].map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: absolute(lp(it.href)),
  })),
});

/* ---------- opening hours ---------- */
const dayLabel = (h) => t(`days.${h.dayKey}`);
export const hoursRows = () => `${site.hours.map((h) => `<div><dt>${esc(dayLabel(h))}</dt><dd>${esc(h.display)}</dd></div>`).join('')}<div><dt>${esc(t('days.sun'))}</dt><dd>${esc(t('hours.sundayText'))}</dd></div>`;
export const hoursList = () => `<dl class="hours">${hoursRows()}</dl>`;
/** “Po–Pá 9:00–19:30, So 10:00–19:00” */
export const hoursSummary = () => site.hours.map((h) => `${dayLabel(h)} ${h.display}`).join(', ');

// Regular hours as minutes-from-midnight per weekday (0 = Sunday) for the live “open now” badge.
const hoursJson = (() => {
  const dayIdx = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 0 };
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const out = {};
  for (const h of site.hours) for (const d of h.schemaDays) out[dayIdx[d]] = [toMin(h.opens), toMin(h.closes)];
  return JSON.stringify(out);
})();
const badgeStrings = () => esc(JSON.stringify({
  open: t('badge.open'), before: t('badge.before'), next: t('badge.next'), tomorrow: t('badge.tomorrow'), days: tList('badge.days'),
}));
export const openBadge = (cls = '') => {
  const first = site.hours[0];
  return `<p class="open-badge ${cls}" data-open-badge data-hours='${hoursJson}' data-txt="${badgeStrings()}"><span class="open-dot" aria-hidden="true"></span><span data-open-text>${dayLabel(first)} ${first.display}</span></p>`;
};

/* ---------- map / location ---------- */
export const mapEmbed = () => `
  <div class="map" data-map data-src="${links.mapEmbed}" data-title="${esc(t('map.title'))}">
    <iframe src="${links.mapEmbed}" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${esc(t('map.title'))}"></iframe>
  </div>`;

export const trustBadge = (tone = 'light') => (site.googleBusinessUrl && site.ratingSummary ? `
  <a class="trust-pill trust-pill--${tone}" href="${site.googleBusinessUrl}" target="_blank" rel="noopener" data-track="click_reviews_all">
    <span class="trust-stars" aria-hidden="true">★★★★★</span>
    <strong>${site.ratingSummary.value} / 5</strong>
    <span aria-hidden="true">·</span>
    <span>${t('reviews.trustCount', { count: site.ratingSummary.count })}</span>
  </a>` : '');

export const idLine = () => `<p class="ico-line">${esc(site.legalName)} · ${t('legal.ico')} ${site.ico}</p>`;
export const addressLine = () => `${site.postalCode} ${t('city')} – ${site.district}`;

export const locationSection = ({ heading = t('location.heading'), tone = 'light', photo = true } = {}) => {
  const e = photo ? site.photos.entrance : null;
  const text = `
      <div data-reveal>
        <p class="eyebrow">${t('location.eyebrow')}</p>
        <h2>${heading}</h2>
        <address class="address">
          <strong>${site.name}</strong><br>
          ${site.street}<br>
          ${addressLine()}<br>
          <a href="${links.call}" data-track="click_call">${site.phoneDisplay}</a>
        </address>
        <div class="hours-block">
          <p class="hours-title">${icon('clock')}<span>${t('hours.title')}</span></p>
          ${openBadge()}
          ${hoursList()}
        </div>
        ${idLine()}
        <p class="lead">${t('location.lead')}</p>
        <div class="btn-row">
          <a class="btn ${tone === 'dark' ? 'btn--light' : 'btn--dark'}" href="${links.directions}" target="_blank" rel="noopener" data-track="click_directions">${icon('pin')}<span>${t('btn.directions')}</span></a>
          ${btnBook(t('btn.book'))}
          ${btnCall(t('btn.call'))}
        </div>
      </div>`;
  return `
  <section class="section section--${tone}" id="lokalita">
    <div class="wrap">
      <div class="${e ? 'loc-top' : 'split-2'}">
        ${text}
        ${e ? `<figure class="loc-photo" data-reveal><img src="${e.src}" srcset="${e.srcset}" sizes="(min-width: 900px) 50vw, 100vw" alt="${esc(t('photos.entrance'))}" width="${e.width}" height="${e.height}" loading="lazy" decoding="async"></figure>` : `<div data-reveal>${mapEmbed()}</div>`}
      </div>
      ${e ? `<div class="loc-map" data-reveal>${mapEmbed()}</div>` : ''}
    </div>
  </section>`;
};

/* ---------- FAQ / CTA ---------- */
// Every faqSection() call also registers its questions; layout() turns them into one FAQPage JSON-LD block, so the
// markup always matches the visible text (a hard Google requirement) and cannot drift. Google no longer shows FAQ rich
// results, the markup is kept for other search engines and AI assistants that read structured data.
let collectedFaq = [];
const plain = (h) => String(h).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const faqSchema = () => {
  const items = collectedFaq;
  collectedFaq = [];
  if (!items.length) return null;
  const seen = new Set();
  return (abs) => ({
    '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: LANG_META[getLang()].locale.replace('_', '-'),
    mainEntity: items.filter((q) => !seen.has(q.q) && seen.add(q.q)).map((q) => ({
      '@type': 'Question', name: plain(q.q), acceptedAnswer: { '@type': 'Answer', text: plain(q.a) },
    })),
    publisher: { '@id': bizId(abs) },
  });
};
export const faqSection = (items, { heading = t('faq.heading'), tone = 'light', eyebrow = t('faq.eyebrow'), id = 'faq' } = {}) => {
  collectedFaq.push(...items);
  return `
  <section class="section section--${tone}" id="${id}">
    <div class="wrap faq-wrap">
      <div data-reveal><p class="eyebrow">${eyebrow}</p><h2>${heading}</h2></div>
      <div class="faq" data-stagger>
        ${items.map((q) => `
        <details class="faq-item">
          <summary><span>${esc(q.q)}</span>${icon('plus', 'icon faq-icon')}</summary>
          <div class="faq-body"><p>${q.a}</p></div>
        </details>`).join('')}
      </div>
    </div>
  </section>`;
};

export const finalCta = ({ heading = t('cta.heading'), text = t('cta.text') } = {}) => `
  <section class="section section--black final-cta" id="objednat">
    <div class="wrap">
      <div class="final-cta-copy" data-reveal>
        <h2>${heading}</h2>
        <p class="lead">${text}</p>
      </div>
      <div class="final-cta-actions" data-stagger>
        ${btnBook(t('btn.book'), 'btn--xl', 'final')}
        ${btnCall(t('btn.call'), 'btn--xl', 'final')}
      </div>
    </div>
  </section>`;

/* ---------- prices ---------- */
const priceMini = (it) => `<li class="pm-row"><span class="pm-name">${esc(it.name)}${it.includes ? `<span class="pm-inc">${it.includes.map(esc).join(' • ')}</span>` : ''}${it.note ? `<span class="pm-inc">${esc(it.note)}</span>` : ''}</span><strong class="pm-price">${formatPrice(it)}</strong></li>`;

/** One price group as a clean list (used on service pages and on /cenik/). */
export const priceTable = (groupId, { headingTag = 'h3', link = false } = {}) => {
  const g = groupById(groupId);
  return `
  <div class="ptable" id="cenik-${g.id}">
    <div class="ptable-head">
      <${headingTag}>${esc(g.title)}</${headingTag}>
      ${promo.groups.includes(g.id) ? promoBadge() : ''}
      ${g.subtitle ? `<span class="ptable-sub">${esc(g.subtitle)}</span>` : ''}
      ${link && g.page ? `<a class="text-link" href="/${g.page}/">${t('prices.more')}</a>` : ''}
    </div>
    ${g.sections.map((s) => `
    ${s.label ? `<p class="ptable-label">${esc(s.label)}</p>` : ''}
    <ul class="ptable-list">
      ${s.items.map((it) => `
      <li class="prow">
        <div class="prow-main"><span class="prow-name">${esc(it.name)}</span>${it.note ? `<span class="prow-note">${esc(it.note)}</span>` : ''}</div>
        <span class="prow-price">${formatPrice(it)}</span>
        ${it.includes ? `<ul class="prow-inc">${it.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      </li>`).join('')}
    </ul>`).join('')}
    ${g.note ? `<p class="ptable-note">${esc(g.note)}</p>` : ''}
  </div>`;
};

// `cta(option)` (optional) returns extra markup placed under the price rows, e.g. an “order this variant” button
export const optionCards = (items, cta = null) => `
  <div class="opts" data-stagger>
    ${items.map((o) => `
    <article class="opt">
      <h3>${esc(o.title)}</h3>
      <p>${o.text}</p>
      ${o.ids && o.ids.length ? `<ul class="pm">${o.ids.map((id) => priceMini(itemById(id))).join('')}</ul>` : ''}
      ${cta ? cta(o) : ''}
    </article>`).join('')}
  </div>`;

/* ---------- service cards ---------- */
export const fromPrice = (page) => kc(groupMin(page.groups.filter((id) => !['zdobeni', 'ostatni'].includes(id))));
// service photos (generated, colour-matched to the site): images/service/<art>-{160,640,1120}.webp, 4:5
export const svcPhoto = (art) => ({ src: `/images/service/${art}-1120.webp`, srcset: `/images/service/${art}-640.webp 640w, /images/service/${art}-1120.webp 1120w`, thumb: `/images/service/${art}-160.webp`, width: 1120, height: 1400 });
const DARK_ART = new Set(['gelove-nehty', 'prodluzovani-ras', 'head-spa', 'pansky-strih', 'panska-kosmetika']);
export const artTone = (page) => (DARK_ART.has(page.art) ? 'dark' : 'light');

export const serviceCard = (page, { eager = false } = {}) => `
  <a class="svc svc--${artTone(page)}" href="/${page.slug}/">
    <span class="svc-img">${promoFor(page.slug) ? promoBadge('promo-badge--card') : ''}<img src="${svcPhoto(page.art).src}" srcset="${svcPhoto(page.art).srcset}" sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 92vw" alt="" width="1120" height="1400" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></span>
    <span class="svc-body">
      <span class="svc-area">${t(`areas.${page.area}.label`)}</span>
      <h3 class="svc-name">${esc(page.name)}</h3>
      <span class="svc-text">${esc(page.cardText)}</span>
      <span class="svc-foot"><span class="svc-price">${t('from')} ${fromPrice(page)}</span><span class="svc-cta" aria-hidden="true">${icon('arrow')}</span></span>
    </span>
  </a>`;

export const serviceGrid = (pages, opts = {}) => `<div class="svc-grid" data-stagger>${pages.map((p) => serviceCard(p, opts)).join('')}</div>`;

/* ---------- the shop front: real photographs supplied by the owner ---------- */
export const studioSection = (tone = 'light') => {
  const shots = site.photos.studio || [];
  if (!shots.length) return '';
  return `
  <section class="section section--${tone}" id="studio">
    <div class="wrap">
      <div class="section-head" data-reveal><div><p class="eyebrow">${t('studio.eyebrow')}</p><h2>${t('studio.heading')}</h2><p class="lead">${t('studio.lead')}</p></div></div>
      <div class="studio-grid" data-stagger>
        ${shots.map((p, i) => `<figure class="studio-shot studio-shot--${i}"><img src="${p.src}" srcset="${p.srcset}" sizes="${i === 0 ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 40vw, 100vw'}" alt="${esc(t(`photos.${p.key}`))}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"></figure>`).join('')}
      </div>
    </div>
  </section>`;
};

/* ---------- real work: three tall photos, staggered rise (js/main.js animates [data-work]) ---------- */
export const workSection = (tone = 'light') => {
  const shots = site.photos.work || [];
  if (!shots.length) return '';
  return `
  <section class="section section--${tone} work" id="prace">
    <div class="wrap">
      <div class="section-head" data-reveal><div><p class="eyebrow">${t('work.eyebrow')}</p><h2>${t('work.heading')}</h2><p class="lead">${t('work.lead')}</p></div></div>
      <ul class="work-grid" data-work>
        ${shots.map((p, i) => `<li class="work-card work-card--${i}"><figure><img src="${p.src}" srcset="${p.srcset}" sizes="(min-width: 900px) 30vw, 78vw" alt="${esc(t(`photos.${p.key}`))}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"><figcaption class="work-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</figcaption></figure></li>`).join('')}
      </ul>
    </div>
  </section>`;
};

/* ---------- reviews / team / gallery (rendered only when real content exists) ---------- */
export const galleryGrid = (items) => {
  const alts = tList('showcase.items');
  return `
  <div class="gallery" data-stagger>
    ${items.map((g, i) => {
      const alt = g.showcaseIndex !== undefined && alts[g.showcaseIndex] ? alts[g.showcaseIndex].alt : (g.alt || '');
      const srcset = g.srcset ? ` srcset="${g.srcset}" sizes="(min-width: 900px) 30vw, 48vw"` : '';
      return `<figure class="gallery-item gallery-item--${i % 6}"><img src="${g.src}"${srcset} alt="${esc(alt)}" width="${g.width}" height="${g.height}" loading="lazy" decoding="async"></figure>`;
    }).join('')}
  </div>`;
};

/* ---------- reviews: two marquee rows moving in opposite directions (pure CSS, pauses on hover / focus) ---------- */
const initials = (name) => name.replace(/[.“”]/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const reviewCard = (r, hidden) => `
        <figure class="rv-card"${hidden ? ' aria-hidden="true"' : ''}>
          <div class="rv-stars" role="img" aria-label="${r.stars || 5} ${t('reviews.stars')}">${'★'.repeat(r.stars || 5)}</div>
          <blockquote${r.text ? '' : ' class="rv-quote-empty"'}><p lang="${r.text ? (r.lang || 'cs') : getLang()}">${r.text ? esc(r.text) : t('reviews.starsOnly')}</p></blockquote>
          <figcaption><span class="rv-avatar" aria-hidden="true">${esc(initials(r.author))}</span><span class="rv-who"><strong>${esc(r.author)}</strong><small>${t('reviews.source')}${r.note ? ` · ${t(`reviews.${r.note}`)}` : ''}</small></span></figcaption>
        </figure>`;
const reviewRow = (items, reverse) => `
      <div class="rv-row${reverse ? ' rv-row--rev' : ''}">${[0, 1, 2, 3].map((k) => `<div class="rv-set">${items.map((r) => reviewCard(r, k > 0)).join('')}</div>`).join('')}
      </div>`;
export const reviewsSection = (tone = 'light') => {
  const all = site.reviews || [];
  if (!all.length) return '';
  const half = Math.ceil(all.length / 2);
  return `
  <section class="section section--${tone} reviews-sec" id="recenze" aria-label="${esc(t('reviews.aria'))}">
    <div class="wrap">
      <div class="section-head" data-reveal><div><p class="eyebrow">${t('reviews.eyebrow')}</p><h2>${t('reviews.heading')}</h2><p class="lead">${t('reviews.lead')}</p></div>${trustBadge(tone === 'black' ? 'dark' : 'light')}</div>
    </div>
    <div class="rv-marquee">${reviewRow(all.slice(0, half), false)}${reviewRow(all.slice(half), true)}
    </div>
    <div class="wrap rv-links">
      ${site.googleBusinessUrl ? `<a class="text-link" href="${site.googleBusinessUrl}" target="_blank" rel="noopener" data-track="click_reviews_all">${t('reviews.all')}</a>` : ''}
      ${site.firmyUrl ? `<a class="text-link" href="${site.firmyUrl}" target="_blank" rel="noopener" data-track="click_firmy">${t('reviews.firmy')}</a>` : ''}
      ${site.googleReviewsUrl ? `<a class="btn btn--dark" href="${site.googleReviewsUrl}" target="_blank" rel="noopener" data-track="click_review">${t('reviews.write')}</a>` : ''}
    </div>
  </section>`;
};

export const teamSection = () => (site.team.length ? `
  <section class="section section--black" id="tym">
    <div class="wrap">
      <div data-reveal><p class="eyebrow">${t('team.eyebrow')}</p><h2>${t('team.heading')}</h2></div>
      <div class="team" data-stagger>
        ${site.team.map((m) => `
        <figure class="team-card">
          <img src="${m.src}" alt="${esc(m.name)} – ${esc(m.role)} ${t('team.at')}" width="${m.width}" height="${m.height}" loading="lazy" decoding="async">
          <figcaption><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>` : '');

/* ---------- interactive “Naše práce” carousel (js/showcase.js): tilted cards, drag / arrows, lightbox ---------- */
const chev = (dir) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
const showcaseEntries = () => {
  const texts = tList('showcase.items');
  return (site.photos.showcase || [])
    .map((photo, i) => ({ photo, ...texts[i] }))
    .sort((a, b) => Number(Boolean(b.photo.featured)) - Number(Boolean(a.photo.featured)));
};
export const showcaseSection = (tone = 'light') => {
  const shots = showcaseEntries();
  if (!shots.length) return '';
  const card = ({ photo: p, alt, tag }, i) => `
        <li class="showcase-card" data-i="${i}">
          <button type="button" class="showcase-btn" data-open="${i}" data-full="${p.src1200}" data-w="${p.w1200}" data-h="${p.h1200}" data-tag="${esc(tag)}">
            <span class="showcase-inner${p.featured ? ' showcase-inner--full-photo' : ''}">
              <img src="${p.src640}" width="${p.w640}" height="${p.h640}" alt="${esc(alt)}" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async" draggable="false" style="--pos:${p.pos}">
              <span class="showcase-tag">${esc(tag)}</span>
            </span>
          </button>
        </li>`;
  return `
  <section class="section section--${tone} showcase" id="nase-prace" data-showcase aria-roledescription="carousel" aria-label="${esc(t('showcase.group'))}">
    <div class="wrap">
      <div class="section-head" data-reveal><div><p class="eyebrow">${t('showcase.eyebrow')}</p><h2>${t('showcase.heading')}</h2><p class="lead">${t('showcase.lead')}</p></div></div>
    </div>
    <ul class="showcase-track" data-track tabindex="0">${shots.map(card).join('')}
    </ul>
    <div class="wrap showcase-ui">
      <div class="showcase-nav">
        <button type="button" class="showcase-arrow" data-prev aria-label="${esc(t('showcase.prev'))}">${chev('prev')}</button>
        <p class="showcase-count" aria-live="polite"><span data-now>01</span> ${t('showcase.of')} ${String(shots.length).padStart(2, '0')}</p>
        <button type="button" class="showcase-arrow" data-next aria-label="${esc(t('showcase.next'))}">${chev('next')}</button>
      </div>
      <p class="showcase-hint">${t('showcase.hint')}</p>
    </div>
    <dialog class="lightbox" data-lightbox aria-label="${esc(t('showcase.group'))}">
      <button type="button" class="lightbox-close" data-close aria-label="${esc(t('showcase.close'))}">${icon('close')}</button>
      <figure class="lightbox-fig"><img data-lb-img src="" alt="" decoding="async"><figcaption><span class="lightbox-tag" data-lb-tag></span><span class="lightbox-n" data-lb-n></span></figcaption></figure>
      <button type="button" class="lightbox-arrow lightbox-arrow--prev" data-lb-prev aria-label="${esc(t('showcase.prev'))}">${chev('prev')}</button>
      <button type="button" class="lightbox-arrow lightbox-arrow--next" data-lb-next aria-label="${esc(t('showcase.next'))}">${chev('next')}</button>
      <div class="lightbox-cta">${btnBook(t('showcase.cta'), '', 'gallery')}</div>
    </dialog>
  </section>`;
};
export const showcaseSchema = (absolute) => {
  return {
    '@context': 'https://schema.org', '@type': 'ImageGallery', name: t('showcase.heading'), inLanguage: LANG_META[getLang()].locale.replace('_', '-'),
    about: { '@id': bizId(absolute) },
    image: showcaseEntries().map(({ photo: p, alt }) => ({ '@type': 'ImageObject', contentUrl: absolute(p.src1200), thumbnailUrl: absolute(p.src640), width: p.w1200, height: p.h1200, name: alt, caption: alt, creator: { '@id': bizId(absolute) }, copyrightHolder: { '@id': bizId(absolute) } })),
  };
};

/* ---------- structured data ---------- */
const bizId = (absolute) => (site.url ? absolute('/#business') : '#business');
const PRICE_MIN_MAX = (() => {
  const core = priceGroups.filter((g) => !['zdobeni', 'ostatni'].includes(g.id)).flatMap((g) => g.sections.flatMap((s) => s.items));
  const all = core.flatMap((it) => (it.variants ? it.variants.map((v) => v.price) : [it.price]));
  return `${Math.min(...all)}–${Math.max(...all)} CZK`;
})();

export function localBusinessSchema(absolute, { includeReviews = false } = {}) {
  const sameAs = [site.instagram, site.facebook, site.googleBusinessUrl, site.googleShortUrl, site.firmyUrl].filter(Boolean);
  const obj = {
    '@context': 'https://schema.org',
    '@type': ['BeautySalon', 'HairSalon', 'NailSalon'],
    '@id': bizId(absolute),
    name: site.name,
    legalName: site.legalName,
    description: t('schema.description'),
    telephone: site.phone,
    identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: site.ico },
    priceRange: PRICE_MIN_MAX,
    ...(site.ratingSummary ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: site.ratingSummary.value,
        bestRating: '5',
        worstRating: '1',
        ratingCount: String(site.ratingSummary.count),
        reviewCount: String(site.ratingSummary.count),
      },
    } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: 'Praha',
      postalCode: site.postalCode,
      addressCountry: 'CZ',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: [{ '@type': 'City', name: 'Praha' }, { '@type': 'AdministrativeArea', name: 'Praha 2' }, { '@type': 'AdministrativeArea', name: 'Vinohrady' }, { '@type': 'AdministrativeArea', name: 'Nové Město' }],
    hasMap: links.mapPlace,
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: site.booking.page, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
      result: { '@type': 'Reservation', name: t('btn.book') },
    },
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes,
    })),
    currenciesAccepted: 'CZK',
    knowsLanguage: ['cs', 'en', 'de'],
    slogan: site.tagline,
    knowsAbout: [
      'barbershop', 'pánský střih', 'úprava vousů', 'nail salon', 'manikúra', 'gelové nehty', 'akrylové nehty', 'pedikúra', 'Footlogix', 'prodlužování řas', 'Head Spa',
      'men\'s haircut Prague', 'gel nails Prague', 'Nagelstudio Prag', 'Herrenhaarschnitt Prag',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t('schema.catalog'),
      itemListElement: getServicePages().map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.name, url: absolute(pathFor(p.slug)) },
      })),
    },
  };
  if (includeReviews && site.reviews && site.reviews.length) {
    obj.review = site.reviews.filter((r) => r.text).map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      reviewRating: { '@type': 'Rating', ratingValue: String(r.stars || 5), bestRating: '5' },
      reviewBody: r.text,
      inLanguage: r.lang || 'cs',
    }));
  }
  if (site.url) {
    obj.url = absolute('/');
    obj.logo = absolute('/images/logo-black.png');
    obj.image = absolute('/images/og-image.png');
  }
  if (sameAs.length) obj.sameAs = sameAs;
  return obj;
}

export const websiteSchema = (absolute) => ({
  '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: absolute(pathFor('home')), inLanguage: LANG_META[getLang()].locale.replace('_', '-'),
  publisher: { '@id': bizId(absolute) },
});

export const offerFor = (it, url) => {
  const base = { '@type': 'Offer', priceCurrency: 'CZK', url };
  if (it.variants) return it.variants.map((v) => ({ ...base, name: `${it.name} – ${v.label}`, price: String(v.price) }));
  if (it.from) return { ...base, name: it.name, priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CZK', minPrice: it.price } };
  return { ...base, name: it.name, price: String(it.price) };
};

/** The whole price list as one OfferCatalog (price page). Amounts come straight from priceGroups. */
export const priceListSchema = (absolute) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: t('cenik.h1'),
  url: absolute(pathFor('cenik')),
  inLanguage: LANG_META[getLang()].locale.replace('_', '-'),
  about: { '@id': bizId(absolute) },
  mainEntity: {
    '@type': 'OfferCatalog',
    name: t('cenik.h1'),
    itemListElement: priceGroups.map((g0) => {
      const g = groupById(g0.id);
      return {
        '@type': 'OfferCatalog',
        name: g.title,
        itemListElement: g.sections.flatMap((s) => s.items).flatMap((it) => offerFor(it, absolute(pathFor('cenik')))).map((o) => ({ ...o, seller: { '@id': bizId(absolute) } })),
      };
    }),
  },
});

export const serviceSchema = (page) => (absolute) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: page.h1,
  serviceType: page.name,
  description: page.description,
  url: absolute(pathFor(page.slug)),
  inLanguage: LANG_META[getLang()].locale.replace('_', '-'),
  provider: { '@id': bizId(absolute) },
  areaServed: { '@type': 'City', name: 'Praha' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${page.name} – ${t('schema.catalog')}`,
    itemListElement: page.groups.filter((id) => !['zdobeni', 'ostatni'].includes(id) || page.slug.startsWith('gelove'))
      .flatMap((id) => groupById(id).sections.flatMap((s) => s.items)).flatMap((it) => offerFor(it, absolute(pathFor(page.slug)))),
  },
});

/* ---------- navigation ---------- */
const menuGroups = () => [
  { area: 'nails', title: t('groups.nails'), href: '/nail-studio-praha-2/' },
  { area: 'beauty', title: t('groups.beauty'), href: '/nail-studio-praha-2/#beauty' },
  { area: 'barber', title: t('groups.barber'), href: '/barbershop-praha-2/' },
];
const menuLinks = (path, area) => getServicePages().filter((p) => p.area === area)
  .map((p) => `<a href="/${p.slug}/"${path === `/${p.slug}/` ? ' aria-current="page"' : ''}>${esc(p.name)}</a>`).join('');

/* ---------- sticky order bar ---------- */
// Fixed to the bottom on phones and tablets (call · book); hidden on desktop, where the header has both buttons.
// Service pages pass `cta` = { label, sub }: the book button then reads “Rezervovat · od 350 Kč” and opens that
// service in Setmore (see data.mjs setBookingSlug).
const stickyBar = (cta) => `
  <nav class="sticky-cta" data-sticky-cta aria-label="${esc(t('bar.aria'))}">
    <div class="sticky-cta-actions">
      <a class="sc-call" href="${links.call}" data-track="click_call" data-cta="sticky">${icon('phone')}<span>${t('bar.call')}</span></a>
      <a class="sc-book" href="${links.book}" target="_blank" rel="noopener" data-track="click_book" data-cta="sticky">${icon('calendar')}<span class="sc-text"><span class="sc-label">${esc(cta && cta.label ? cta.label : t('btn.bookShort'))}</span>${cta && cta.sub ? `<span class="sc-sub">${esc(cta.sub)}</span>` : ''}</span></a>
    </div>
  </nav>`;

const consentBanner = () => `
  <aside class="cookie-banner" id="cookie-consent" data-consent-banner role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title" aria-label="${esc(t('consent.aria'))}" hidden>
    <div class="cookie-banner-head">
      <p class="cookie-banner-title" id="cookie-consent-title">${esc(t('consent.title'))}</p>
      <p class="cookie-banner-text">${esc(t('consent.text'))}</p>
    </div>
    <div class="cookie-banner-panel" id="cookie-consent-panel" data-consent-panel hidden>
      <label class="cookie-opt is-locked">
        <input type="checkbox" checked disabled>
        <span><strong>${esc(t('consent.necessary'))}</strong><small>${esc(t('consent.necessaryDesc'))}</small></span>
      </label>
      <label class="cookie-opt" for="consent-analytics">
        <input type="checkbox" id="consent-analytics" data-consent-analytics checked>
        <span><strong>${esc(t('consent.analytics'))}</strong><small>${esc(t('consent.analyticsDesc'))}</small></span>
      </label>
      <label class="cookie-opt" for="consent-marketing">
        <input type="checkbox" id="consent-marketing" data-consent-marketing>
        <span><strong>${esc(t('consent.marketing'))}</strong><small>${esc(t('consent.marketingDesc'))}</small></span>
      </label>
      <div class="cookie-panel-actions">
        <button type="button" class="btn btn--light btn--sm" data-consent-save>${esc(t('consent.save'))}</button>
      </div>
    </div>
    <div class="cookie-banner-actions">
      <button type="button" class="btn btn--light btn--sm" data-consent-accept>${esc(t('consent.acceptAll'))}</button>
      <button type="button" class="btn btn--ghost btn--sm" data-consent-reject>${esc(t('consent.rejectAll'))}</button>
      <button type="button" class="cookie-settings-btn" data-consent-toggle aria-expanded="false" aria-controls="cookie-consent-panel">${esc(t('consent.settings'))}</button>
    </div>
  </aside>`;

/* ---------- page shell ---------- */
// `path` is the Czech path of the page (the route key); the language-specific URL is derived from it.
export function layout({ title, description, path, body, robots, schema = [], bodyClass = '', preload = null, home = false, cta = null, selfCanonical = false, ogType = 'website', scripts = [], alternatesOverride = null, pageType = '', priceFromValue = 0, articleSlug = '', articleCategory = '' }) {
  const l = getLang();
  const meta = LANG_META[l];
  const key = keyForCsPath(path);
  const own = key ? pathFor(key) : path;
  const absolute = (p) => `${site.url}${p}`;
  const canonical = site.url && (key || selfCanonical) ? `<link rel="canonical" href="${absolute(own)}">` : '';
  const alternates = site.url && alternatesOverride
    ? `${alternatesOverride.items.map((x) => `<link rel="alternate" hreflang="${x.hreflang}" href="${absolute(x.href)}">`).join('\n  ')}\n  <link rel="alternate" hreflang="x-default" href="${absolute(alternatesOverride.xDefault)}">`
    : (site.url && key
      ? `${LANGS.map((x) => `<link rel="alternate" hreflang="${LANG_META[x].htmlLang}" href="${absolute(pathFor(key, x))}">`).join('\n  ')}\n  <link rel="alternate" hreflang="x-default" href="${absolute(pathFor(key, 'cs'))}">`
      : '');
  const ogUrl = site.url && (key || selfCanonical) ? `<meta property="og:url" content="${absolute(own)}">` : '';
  const ogAlt = LANGS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${LANG_META[x].locale}">`).join('\n  ');
  const ogImage = site.url ? absolute('/images/og-image.png') : '/images/og-image.png';
  const faq = faqSchema();
  const schemas = [localBusinessSchema(absolute, { includeReviews: home }), ...(home && site.url ? [websiteSchema(absolute)] : []), ...schema.map((s) => (typeof s === 'function' ? s(absolute) : s)), ...(faq ? [faq(absolute)] : [])];
  const isActive = (href) => (href === path ? ' aria-current="page"' : '');
  const pages = getServicePages();
  const inServices = pages.some((p) => path === `/${p.slug}/`) || path === '/nail-studio-praha-2/' || path === '/barbershop-praha-2/';
  const groups = menuGroups();
  const bodyData = [
    `data-route="${key || ''}"`,
    `data-lang="${l}"`,
    pageType ? `data-page-type="${esc(pageType)}"` : '',
    priceFromValue ? `data-price-from="${Number(priceFromValue)}"` : '',
    articleSlug ? `data-article-slug="${esc(articleSlug)}"` : '',
    articleCategory ? `data-article-category="${esc(articleCategory)}"` : '',
  ].filter(Boolean).join(' ');

  const html = `<!DOCTYPE html>
<html lang="${meta.htmlLang}"${promoOver() ? ' class="promo-over"' : ''}>
<head>
  <meta charset="utf-8">
  <script>if(Date.now()>=${Date.parse(promo.endsAt)})document.documentElement.classList.add('promo-over')</script>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);
  gtag('set', 'linker', { domains: ['icono-studio.cz', 'iconostudio.setmore.com'] });
  try {
    var __ic = JSON.parse(localStorage.getItem('icono_consent_v1') || 'null');
    if (__ic && typeof __ic === 'object') {
      gtag('consent', 'update', {
        analytics_storage: __ic.analytics ? 'granted' : 'denied',
        ad_storage: __ic.marketing ? 'granted' : 'denied',
        ad_user_data: __ic.marketing ? 'granted' : 'denied',
        ad_personalization: __ic.marketing ? 'granted' : 'denied'
      });
    }
  } catch (e) {}
  gtag('js', new Date());
  </script>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5LQGCHTJ"></script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${robots ? `<meta name="robots" content="${robots}">` : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  ${canonical}
  ${alternates}
  ${site.url ? `<link rel="alternate" type="text/plain" title="llms.txt" href="${absolute('/llms.txt')}">` : ''}
  ${site.url ? `<link rel="alternate" type="text/plain" title="llms-full.txt" href="${absolute('/llms-full.txt')}">` : ''}
  ${site.url && (home || key === 'cenik') ? `<link rel="alternate" type="text/markdown" title="Structured Price List (Markdown)" href="${absolute('/pricing.md')}">` : ''}
  <meta name="theme-color" content="#000000">
  <meta property="og:type" content="${ogType}">
  <meta property="og:locale" content="${meta.locale}">
  ${ogAlt}
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(t('ogAlt'))}">
  ${ogUrl}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Space+Grotesk:wght@500;600;700&amp;family=Russo+One&amp;display=swap" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Space+Grotesk:wght@500;600;700&amp;family=Russo+One&amp;display=swap"></noscript>
  <link rel="stylesheet" href="/css/style.css">
  ${[].concat(preload || []).map((p) => `<link rel="preload" as="image" href="${p.href}"${p.srcset ? ` imagesrcset="${p.srcset}" imagesizes="${p.sizes || '100vw'}"` : ''}${p.media ? ` media="${p.media}"` : ''} fetchpriority="high">`).join('\n  ')}
  ${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ')}
</head>
<body class="${bodyClass}" ${bodyData}>
  <a class="skip-link" href="#main">${t('skip')}</a>
  <header class="site-header" data-header>
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="${esc(t('brandLabel'))}">
        <img src="/images/logo-white-460.png" width="460" height="121" alt="${esc(t('logoAlt'))}">
      </a>
      <nav class="nav-desktop" aria-label="${esc(t('nav.aria'))}">
        <div class="nav-item" data-menu>
          <button type="button" class="nav-btn${inServices ? ' is-current' : ''}" data-menu-toggle aria-expanded="false" aria-controls="menu-sluzby">${t('nav.services')} ${icon('chevron', 'icon nav-chevron')}</button>
          <div class="mega" id="menu-sluzby" hidden>
            <div class="mega-grid">
              ${groups.map((g) => `
              <div class="mega-col">
                <a class="mega-title" href="${g.href}">${g.title}</a>
                ${menuLinks(path, g.area)}
              </div>`).join('')}
            </div>
            <a class="mega-all" href="/cenik/">${t('nav.all')} ${icon('arrow')}</a>
          </div>
        </div>
        ${nav.map((n) => `<a href="${n.href}"${isActive(n.href)}>${t(n.key)}</a>`).join('')}
      </nav>
      <div class="header-actions">
        @@LANG_DESKTOP@@
        <a class="btn btn--ghost btn--sm header-call" href="${links.call}" data-track="click_call" aria-label="${esc(t('btn.call'))}">${icon('phone')}<span>${t('btn.call')}</span></a>
        <a class="btn btn--light btn--sm header-book" href="${links.book}" target="_blank" rel="noopener" data-track="click_book" data-cta="header">${icon('calendar')}<span>${t('btn.bookShort')}</span></a>
        <button type="button" class="burger" data-burger aria-label="${esc(t('burger.open'))}" data-label-open="${esc(t('burger.open'))}" data-label-close="${esc(t('burger.close'))}" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="${esc(t('nav.mobileAria'))}" hidden>
      <div class="wrap">
        @@LANG_MOBILE@@
        <a class="mobile-top" href="/"${isActive('/')}>${t('nav.home')}</a>
        ${groups.map((g) => `
        <div class="mobile-group">
          <a class="mobile-group-title" href="${g.href}">${g.title}</a>
          ${menuLinks(path, g.area)}
        </div>`).join('')}
        ${nav.map((n) => `<a class="mobile-top" href="${n.href}"${isActive(n.href)}>${t(n.key)}</a>`).join('')}
        <p class="mobile-nav-addr">${site.street}, ${t('city')}<br>${site.phoneDisplay}</p>
      </div>
    </nav>
  </header>

  <main id="main">
${body}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <img src="/images/logo-white-460.png" width="460" height="121" alt="${esc(t('logoAlt'))}" loading="lazy">
        <address>
          <strong>${site.name}</strong><br>
          ${site.street}, ${site.postalCode} ${t('city')}<br>
          <a href="${links.call}" data-track="click_call">${site.phoneDisplay}</a>
        </address>
        <p class="footer-title footer-title--hours">${t('hours.title')}</p>
        ${hoursList()}
        ${trustBadge('dark')}
        <p class="footer-ico">${esc(site.legalName)} · ${t('legal.ico')} ${site.ico}</p>
        <div class="footer-map">
          <iframe src="${links.mapEmbed}" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="${esc(t('map.title'))}"></iframe>
        </div>
      </div>
      <nav class="footer-links" aria-label="${esc(t('footer.servicesAria'))}">
        <p class="footer-title">${t('footer.services')}</p>
        ${pages.map((p) => `<a href="/${p.slug}/">${esc(p.name)}</a>`).join('')}
      </nav>
      <nav class="footer-links" aria-label="${esc(t('footer.linksAria'))}">
        <p class="footer-title">${t('footer.web')}</p>
        <a href="/nail-studio-praha-2/">${t('hubs.nails.crumb')}</a>
        <a href="/barbershop-praha-2/">${t('hubs.barber.crumb')}</a>
        ${nav.map((n) => `<a href="${n.href}">${t(n.key)}</a>`).join('')}
        ${l !== 'cs' ? `<a href="${l === 'en' ? '/en/guides/' : '/de/ratgeber/'}">${l === 'en' ? 'Guides' : 'Ratgeber'}</a>` : ''}
        <a href="/blog/"${l === 'cs' ? '' : ' hreflang="cs" lang="cs"'}>${t('footer.blog')}</a>
        <a href="/caste-dotazy/">${t('footer.faq')}</a>
        <a href="${promo.path}" data-promo-live>${t('promo.footer')}</a>
        <p class="footer-title footer-title--gap">${t('footer.order')}</p>
        <a href="${links.book}" target="_blank" rel="noopener" data-track="click_book">${t('btn.book')}</a>
        <a href="${links.call}" data-track="click_call">${t('btn.call')}</a>
        <a href="${links.directions}" target="_blank" rel="noopener" data-track="click_directions">${t('btn.directions')}</a>
        ${site.googleBusinessUrl ? `<a href="${site.googleBusinessUrl}" target="_blank" rel="noopener" data-track="click_reviews_all">${t('reviews.all')}</a>` : ''}
        ${site.googleReviewsUrl ? `<a href="${site.googleReviewsUrl}" target="_blank" rel="noopener" data-track="click_review">${t('footer.review')}</a>` : ''}
        ${site.firmyUrl ? `<a href="${site.firmyUrl}" target="_blank" rel="noopener" data-track="click_firmy">${t('footer.firmy')}</a>` : ''}
        ${site.instagram ? `<a href="${site.instagram}" target="_blank" rel="noopener me" data-track="click_instagram">Instagram</a>` : ''}
        ${site.facebook ? `<a href="${site.facebook}" target="_blank" rel="noopener me">Facebook</a>` : ''}
      </nav>
    </div>
    <div class="wrap footer-bottom">
      <span>© ${new Date().getFullYear()} ${site.name} · ${t('legal.ico')} ${site.ico}</span>
      <div class="footer-bottom-links">
        <button type="button" class="cookie-manage" data-consent-open>${esc(t('consent.manage'))}</button>
        <a class="credit" href="https://matejboska.cz" target="_blank" rel="noopener">DESIGN byboshka</a>
      </div>
    </div>
  </footer>

  ${stickyBar(cta)}
  ${key === 'akce' ? '' : promoPopup()}
  ${consentBanner()}

  <script src="/js/gsap.min.js" defer></script>
  <script src="/js/ScrollTrigger.min.js" defer></script>
  <script src="/js/main.js" defer></script>
  <script src="/js/consent.js" defer></script>
  <script src="/js/cta.js" defer></script>
  ${key === 'akce' ? '' : '<script src="/js/promo-popup.js" defer></script>'}
  ${scripts.map((src) => `<script src="${src}" defer></script>`).join('\n  ')}
</body>
</html>
`;
  // Rewrite Czech-path links to this language, then drop in the language switch (its links are already exact).
  return localizeLinks(html)
    .replace('@@LANG_DESKTOP@@', langSwitch(key, 'bar', alternatesOverride))
    .replace('@@LANG_MOBILE@@', langSwitch(key, 'menu', alternatesOverride));
}

export { stripTags };
