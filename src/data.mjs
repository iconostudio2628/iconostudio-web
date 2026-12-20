// Single source of truth for everything that must stay consistent between the website,
// structured data and Google Business Profile (NAP = name, address, phone).
//
// Anything set to null / [] is deliberately NOT invented. The templates simply leave that
// block out (or show a neutral fallback) until real data is filled in here.

import { t, tx, getLang } from './i18n/index.mjs';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const site = {
  name: 'ICONO STUDIO',
  legalName: 'Icono Studio',
  ico: '24640077',
  tagline: 'Nails & Barber',

  // Absolute production URL, e.g. 'https://www.example.cz'. Needed for canonical, og:url,
  // sitemap.xml and JSON-LD. Set it here or run:  SITE_URL=https://... npm run build
  url: (process.env.SITE_URL ?? 'https://icono-studio.cz').replace(/\/$/, ''),

  phone: '+420721376737',
  phoneDisplay: '+420 721 376 737',
  street: 'Bělehradská 643/77', // as on the Google Business Profile (NAP must match exactly)
  postalCode: '120 00',
  city: 'Praha 2',
  district: 'Nové Město', // as on the Google Business Profile
  // Pin coordinates matching the verified Google Business Profile embed for Bělehradská 77.
  geo: { lat: 50.07355, lng: 14.43282 },

  // Regular opening hours. `display` is what visitors read, the rest feeds JSON-LD and the “open now” badge.
  hours: [
    { dayKey: 'weekdays', opens: '09:00', closes: '19:30', display: '9:00–19:30', schemaDays: WEEKDAYS },
    { dayKey: 'sat', opens: '10:00', closes: '19:00', display: '10:00–19:00', schemaDays: ['Saturday'] },
  ],
  // Sunday has no regular hours (closed, or by reservation) – the wording lives in the UI strings (hours.sunday).
  hoursSunday: { dayKey: 'sun' },

  // Online booking (Setmore). `page` = the whole booking page, `services` = direct link per service page (route slug).
  // Service pages always send the visitor straight to “their” service; every other page uses `page`.
  booking: {
    page: 'https://iconostudio.setmore.com',
    services: {
      'manikura-praha-2': 'https://iconostudio.setmore.com/services/29c0ab4e-13ae-45b5-bfec-62654ee7b636',
      'gelove-akrylove-nehty-praha-2': 'https://iconostudio.setmore.com/services/7d7ede64-7cad-45c1-977b-7d749a67588d',
      'pedikura-praha-2': 'https://iconostudio.setmore.com/services/10b1a4e1-39e2-4244-b6a7-f84ee6c5a9d1',
      'prodluzovani-ras-praha-2': 'https://iconostudio.setmore.com/services/811a8397-9b73-4e64-a775-21b92c876048',
      // obočí + kosmetika share one Setmore service (“Obočí a kosmetika”) until the owner splits it in Setmore
      'oboci-praha-2': 'https://iconostudio.setmore.com/services/3dec34dc-6945-4fbf-b765-2e0dd2ed41ba',
      'kosmetika-praha-2': 'https://iconostudio.setmore.com/services/3dec34dc-6945-4fbf-b765-2e0dd2ed41ba',
      'head-spa-praha-2': 'https://iconostudio.setmore.com/services/76bfc9c7-b6b8-463c-81ab-ffd677d27852',
      'panske-strihy-praha-2': 'https://iconostudio.setmore.com/services/0bebd399-0ae6-40c3-aded-c44d8c338f78',
      'uprava-vousu-praha-2': 'https://iconostudio.setmore.com/services/9b550f16-bedd-4ce9-9a0c-94f25449f1bf',
      'panska-kosmetika-praha-2': 'https://iconostudio.setmore.com/services/b431679f-f310-44b8-8060-be258b20f163',
    },
  },

  // Profiles / links (leave null until confirmed)
  instagram: null,
  facebook: null,
  googleBusinessUrl: 'https://www.google.com/maps/place/ICONO+STUDIO/@50.0735508,14.432819,17z/data=!3m1!4b1!4m6!3m5!1s0x470b9578afba7bf7:0x137f218a62dbfa7!8m2!3d50.0735508!4d14.432819!16s%2Fg%2F11zz4322lt?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D',
  googleShortUrl: 'https://share.google/QKUBG4xTRUuR7ceYm', // GBP short link supplied by the owner (2026-10-09)
  googleReviewsUrl: 'https://g.page/r/Cae_LaYY8jcBEBM/review', // “Napsat recenzi” link from the Google Business Profile
  firmyUrl: 'https://www.firmy.cz/detail/14105215-icono-studio-praha-vinohrady.html',
  ratingSummary: { value: '5.0', count: 20 },

  // Photo alt texts are UI strings (photos.* / showcase.items.*). Real content only below – each entry renders automatically when present.
  //   gallery: [{ src: '/images/x.webp', width: 1080, height: 1350, showcaseIndex?: 12, services: ['manikura-praha-2'] }]
  //            `services` (optional) = service-page slugs where this work also appears (“Z naší práce” block)
  //   reviews: [{ text: '…', author: 'Jméno', stars: 5, services: ['manikura-praha-2'] }]
  //            `services` / `service` = service pages that show this review as well
  //   team:    [{ name: 'Jméno', role: 'Barber', src: '/images/x.webp', width: 800, height: 1000 }]
  gallery: [
    { showcaseIndex: 12, src: '/images/work/kratke-nude-stribrne-vlny-icono-studio-praha-2-1200.webp', srcset: '/images/work/kratke-nude-stribrne-vlny-icono-studio-praha-2-640.webp 640w, /images/work/kratke-nude-stribrne-vlny-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['manikura-praha-2'] },
    { showcaseIndex: 13, src: '/images/work/kratke-kvetinova-francie-icono-studio-praha-2-1200.webp', srcset: '/images/work/kratke-kvetinova-francie-icono-studio-praha-2-640.webp 640w, /images/work/kratke-kvetinova-francie-icono-studio-praha-2-1200.webp 958w', width: 958, height: 1024, services: ['manikura-praha-2'] },
    { showcaseIndex: 14, src: '/images/work/kratke-cow-print-design-icono-studio-praha-2-1200.webp', srcset: '/images/work/kratke-cow-print-design-icono-studio-praha-2-640.webp 640w, /images/work/kratke-cow-print-design-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['manikura-praha-2'] },
    { showcaseIndex: 19, src: '/images/work/ovalne-jemne-babyboomer-ombre-icono-studio-praha-2-1200.webp', srcset: '/images/work/ovalne-jemne-babyboomer-ombre-icono-studio-praha-2-640.webp 640w, /images/work/ovalne-jemne-babyboomer-ombre-icono-studio-praha-2-1200.webp 986w', width: 986, height: 1024, services: ['manikura-praha-2'] },
    { showcaseIndex: 20, src: '/images/work/kratke-cerna-francie-stribro-icono-studio-praha-2-1200.webp', srcset: '/images/work/kratke-cerna-francie-stribro-icono-studio-praha-2-640.webp 640w, /images/work/kratke-cerna-francie-stribro-icono-studio-praha-2-1200.webp 943w', width: 943, height: 1024, services: ['manikura-praha-2'] },
    { showcaseIndex: 15, src: '/images/work/ovalne-modrofialove-aura-ombre-icono-studio-praha-2-1200.webp', srcset: '/images/work/ovalne-modrofialove-aura-ombre-icono-studio-praha-2-640.webp 640w, /images/work/ovalne-modrofialove-aura-ombre-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 9, src: '/images/work/dlouhe-hrana-krajka-kaminky-icono-studio-praha-2-1200.webp', srcset: '/images/work/dlouhe-hrana-krajka-kaminky-icono-studio-praha-2-640.webp 640w, /images/work/dlouhe-hrana-krajka-kaminky-icono-studio-praha-2-1200.webp 1009w', width: 1009, height: 1024, services: ['gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 10, src: '/images/work/mandlove-cerna-francie-krystaly-icono-studio-praha-2-1200.webp', srcset: '/images/work/mandlove-cerna-francie-krystaly-icono-studio-praha-2-640.webp 640w, /images/work/mandlove-cerna-francie-krystaly-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 11, src: '/images/work/dlouhe-ledove-modre-trpytky-icono-studio-praha-2-1200.webp', srcset: '/images/work/dlouhe-ledove-modre-trpytky-icono-studio-praha-2-640.webp 640w, /images/work/dlouhe-ledove-modre-trpytky-icono-studio-praha-2-1200.webp 1024w', width: 1024, height: 830, services: ['gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 17, src: '/images/work/coffin-graficka-cerna-francie-icono-studio-praha-2-1200.webp', srcset: '/images/work/coffin-graficka-cerna-francie-icono-studio-praha-2-640.webp 640w, /images/work/coffin-graficka-cerna-francie-icono-studio-praha-2-1200.webp 1024w', width: 1024, height: 883, services: ['gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 18, src: '/images/work/mandlove-vinove-krystaly-icono-studio-praha-2-1200.webp', srcset: '/images/work/mandlove-vinove-krystaly-icono-studio-praha-2-640.webp 640w, /images/work/mandlove-vinove-krystaly-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['gelove-akrylove-nehty-praha-2'] },
    { showcaseIndex: 21, src: '/images/work/mandlove-cervene-kvety-francie-icono-studio-praha-2-1200.webp', srcset: '/images/work/mandlove-cervene-kvety-francie-icono-studio-praha-2-640.webp 640w, /images/work/mandlove-cervene-kvety-francie-icono-studio-praha-2-1200.webp 768w', width: 768, height: 1024, services: ['gelove-akrylove-nehty-praha-2'] },
  ],
  // All 20 real Google reviews from the Google Business Profile (copied verbatim 2026-12-04).
  // `lang` = language of the text (it is never translated); `note: 'translated'` = Google's machine translation.
  reviews: [
    { text: 'Velmi spokojena se sluzbami a cenami v salonu! Doporucuju!', author: 'thuy dung', stars: 5, lang: 'cs', services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2'] },
    { text: 'Byl jsem se zde už ostříhat vícekrát a můžu jen doporučit. Příjemné chovaní, dobrá cena a hezké prostředí.', author: 'martin kr', stars: 5, lang: 'cs', services: ['panske-strihy-praha-2'] },
    { text: 'The service was very inexpensive, the staff was friendly, and my nails look absolutely amazing! I would absolutely recommend this place!', author: 'Kathryn', stars: 5, lang: 'en', services: ['gelove-akrylove-nehty-praha-2', 'manikura-praha-2'] },
    { text: 'Krásné místo, příjemná atmosféra, skvělé místo odpočinku. 10/10!!!', author: 'Jaroslav Ondruš', stars: 5, lang: 'cs', services: ['head-spa-praha-2'] },
    { text: 'K Michalovi chodím na střih už roky a vždycky jsem byl maximálně spokojený, ať stříhal kdekoliv. O to víc mě těší, že má teď konečně svůj vlastní barbershop. Prostory se fakt povedly, je vidět, že si na tom dal záležet. Střih je jako …', author: 'lukas krasny', stars: 5, lang: 'cs', services: ['panske-strihy-praha-2'] },
    { text: 'Velmi milá obsluha a velice šikovné slečny.  Budu se vrace.', author: 'Irena Jelínková', stars: 5, lang: 'cs', services: ['manikura-praha-2', 'pedikura-praha-2', 'prodluzovani-ras-praha-2'] },
    { text: 'Beautiful modern interior and a barber that never disappoints', author: 'Anh Khoa Vu', stars: 5, lang: 'en', services: ['panske-strihy-praha-2'] },
    { text: 'spokojenost,perfektní přístup,krásné nehty. Doporučuji', author: 'Kateřina Osohová', stars: 5, lang: 'cs', services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2'] },
    { text: 'Rychlý a precizní střih i úprava vousů na příjemném místě. Moc milý a profesionální personál, takže se rozhodně rád vrátím.', author: 'Jan “Malda” Malík', stars: 5, lang: 'cs', services: ['uprava-vousu-praha-2', 'panske-strihy-praha-2'] },
    { text: 'Nehty vydrží přes měsíc a jsem velmi spoko 🙏🏻☘️ …', author: 'Baru Pulmanová', stars: 5, lang: 'cs', services: ['gelove-akrylove-nehty-praha-2'] },
    { text: '', author: 'Žofie Řezníčková', stars: 5, lang: 'cs' },
    { text: 'Opravdu ikonické služby. Nehty mám skvělé a výborně udělané, kresba přesně podle mých představ. Střih, respektive podholení vlasů dopadlo také na jedničku, přestože mám opravdu citlivou pokožku. Děkuji moc a těším se na příště 🌹 …', author: 'Hana Domkářová', stars: 5, lang: 'cs', services: ['gelove-akrylove-nehty-praha-2', 'panske-strihy-praha-2'] },
    { text: "Clean and pleasant environment, I've been going there for years and always satisfied.", author: 'Matyáš Baňka', stars: 5, lang: 'en', note: 'translated' },
    { text: 'Luxusní a relaxační mytí hlavy. A stříhání i vousy bez chyb, přesně jak jsem si přál. Doporučuji 10 z 10', author: 'Milan Parik', stars: 5, lang: 'cs', services: ['uprava-vousu-praha-2', 'panske-strihy-praha-2', 'panska-kosmetika-praha-2'] },
    { text: 'Friendly staff, amazing service, and well priced ☺️ we did several treatments there and definitely would recommend!', author: 'nicole strickland', stars: 5, lang: 'en' },
    { text: 'Great nail salon, excellent and clean work.', author: 'Duong Duong', stars: 5, lang: 'en', note: 'translated', services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2'] },
    { text: '', author: 'Alan Kulifaj', stars: 5, lang: 'cs' },
    { text: 'chodim k nemu uz par let a jsem vzdycky spokojenej na 100%', author: 'Matěj Císařovský', stars: 5, lang: 'cs', services: ['panske-strihy-praha-2'] },
    { text: '', author: 'Tomas Pokorny', stars: 5, lang: 'cs' },
    { text: 'Top stříhání, doporučuji!', author: 'Jakub Hájek', stars: 5, lang: 'cs', services: ['panske-strihy-praha-2'] },
  ],
  team: [],
  photos: {
    barber: { src: '/images/pansky-strih-icono-studio-praha-2.webp', srcset: '/images/pansky-strih-icono-studio-praha-2-640.webp 640w, /images/pansky-strih-icono-studio-praha-2.webp 1000w', width: 1000, height: 1249 },
    nails: { src: '/images/manikura-icono-studio-praha-2.webp', srcset: '/images/manikura-icono-studio-praha-2-640.webp 640w, /images/manikura-icono-studio-praha-2.webp 1000w', width: 1000, height: 1249 },
    // real photographs of the shop front (supplied by the owner, 2026-10-07)
    entrance: { src: '/images/studio-vchod-icono-studio-praha-2-1400.webp', srcset: '/images/studio-vchod-icono-studio-praha-2-800.webp 800w, /images/studio-vchod-icono-studio-praha-2-1400.webp 1400w', width: 1400, height: 1050 },
    // nail work shown in the interactive “Naše práce” carousel (supplied by the owner, 2026-10-10); alt + tag text: UI strings showcase.items
    showcase: [
      { slug: 'nail-art-bila-francie-zlate-linky', src640: '/images/work/nail-art-bila-francie-zlate-linky-icono-studio-praha-2-640.webp', src1200: '/images/work/nail-art-bila-francie-zlate-linky-icono-studio-praha-2-1200.webp', w640: 640, h640: 621, w1200: 1110, h1200: 1077, pos: '50% 55%' },
      { slug: 'kratke-nehty-ombre-kaminky', src640: '/images/work/kratke-nehty-ombre-kaminky-icono-studio-praha-2-640.webp', src1200: '/images/work/kratke-nehty-ombre-kaminky-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 1200, h1200: 1600, pos: '45% 60%' },
      { slug: 'mandlove-nehty-3d-masle', src640: '/images/work/mandlove-nehty-3d-masle-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-nehty-3d-masle-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 1200, h1200: 1600, pos: '55% 50%' },
      { slug: 'nehty-cat-eye-hneda-3d-kvet', src640: '/images/work/nehty-cat-eye-hneda-3d-kvet-icono-studio-praha-2-640.webp', src1200: '/images/work/nehty-cat-eye-hneda-3d-kvet-icono-studio-praha-2-1200.webp', w640: 640, h640: 610, w1200: 1200, h1200: 1144, pos: '50% 55%' },
      { slug: 'nehty-cerna-francie-3d-zdobeni', src640: '/images/work/nehty-cerna-francie-3d-zdobeni-icono-studio-praha-2-640.webp', src1200: '/images/work/nehty-cerna-francie-3d-zdobeni-icono-studio-praha-2-1200.webp', w640: 640, h640: 647, w1200: 1200, h1200: 1214, pos: '50% 55%' },
      { slug: 'stiletto-nehty-ombre-zlate-lemy', src640: '/images/work/stiletto-nehty-ombre-zlate-lemy-icono-studio-praha-2-640.webp', src1200: '/images/work/stiletto-nehty-ombre-zlate-lemy-icono-studio-praha-2-1200.webp', w640: 640, h640: 576, w1200: 1200, h1200: 1080, pos: '50% 55%' },
      { slug: 'stiletto-nehty-ombre-oranzova', src640: '/images/work/stiletto-nehty-ombre-oranzova-icono-studio-praha-2-640.webp', src1200: '/images/work/stiletto-nehty-ombre-oranzova-icono-studio-praha-2-1200.webp', w640: 640, h640: 600, w1200: 1200, h1200: 1125, pos: '45% 55%' },
      { slug: 'stiletto-nehty-neon-ruzova', src640: '/images/work/stiletto-nehty-neon-ruzova-icono-studio-praha-2-640.webp', src1200: '/images/work/stiletto-nehty-neon-ruzova-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 1200, h1200: 1600, pos: '50% 45%' },
      { slug: 'nehty-ruzova-francie-malovany-design', src640: '/images/work/nehty-ruzova-francie-malovany-design-icono-studio-praha-2-640.webp', src1200: '/images/work/nehty-ruzova-francie-malovany-design-icono-studio-praha-2-1200.webp', w640: 640, h640: 648, w1200: 1200, h1200: 1215, pos: '50% 60%' },
      // 13 additional clean real nail photos added 2026-12-04 (converted directly from raw photography)
      { slug: 'dlouhe-hrana-krajka-kaminky', src640: '/images/work/dlouhe-hrana-krajka-kaminky-icono-studio-praha-2-640.webp', src1200: '/images/work/dlouhe-hrana-krajka-kaminky-icono-studio-praha-2-1200.webp', w640: 640, h640: 649, w1200: 1009, h1200: 1024, pos: '50% 50%' },
      { slug: 'mandlove-cerna-francie-krystaly', src640: '/images/work/mandlove-cerna-francie-krystaly-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-cerna-francie-krystaly-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 55%' },
      { slug: 'dlouhe-ledove-modre-trpytky', src640: '/images/work/dlouhe-ledove-modre-trpytky-icono-studio-praha-2-640.webp', src1200: '/images/work/dlouhe-ledove-modre-trpytky-icono-studio-praha-2-1200.webp', w640: 640, h640: 518, w1200: 1024, h1200: 830, pos: '50% 50%' },
      { slug: 'kratke-nude-stribrne-vlny', src640: '/images/work/kratke-nude-stribrne-vlny-icono-studio-praha-2-640.webp', src1200: '/images/work/kratke-nude-stribrne-vlny-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 60%' },
      { slug: 'kratke-kvetinova-francie', src640: '/images/work/kratke-kvetinova-francie-icono-studio-praha-2-640.webp', src1200: '/images/work/kratke-kvetinova-francie-icono-studio-praha-2-1200.webp', w640: 640, h640: 684, w1200: 958, h1200: 1024, pos: '50% 55%' },
      { slug: 'kratke-cow-print-design', src640: '/images/work/kratke-cow-print-design-icono-studio-praha-2-640.webp', src1200: '/images/work/kratke-cow-print-design-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 50%' },
      { slug: 'ovalne-modrofialove-aura-ombre', src640: '/images/work/ovalne-modrofialove-aura-ombre-icono-studio-praha-2-640.webp', src1200: '/images/work/ovalne-modrofialove-aura-ombre-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 55%' },
      { slug: 'mandlove-nude-sedmikrasky', src640: '/images/work/mandlove-nude-sedmikrasky-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-nude-sedmikrasky-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 55%' },
      { slug: 'coffin-graficka-cerna-francie', src640: '/images/work/coffin-graficka-cerna-francie-icono-studio-praha-2-640.webp', src1200: '/images/work/coffin-graficka-cerna-francie-icono-studio-praha-2-1200.webp', w640: 640, h640: 552, w1200: 1024, h1200: 883, pos: '50% 50%' },
      { slug: 'mandlove-vinove-krystaly', src640: '/images/work/mandlove-vinove-krystaly-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-vinove-krystaly-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 55%' },
      { slug: 'ovalne-jemne-babyboomer-ombre', src640: '/images/work/ovalne-jemne-babyboomer-ombre-icono-studio-praha-2-640.webp', src1200: '/images/work/ovalne-jemne-babyboomer-ombre-icono-studio-praha-2-1200.webp', w640: 640, h640: 664, w1200: 986, h1200: 1024, pos: '50% 55%' },
      { slug: 'kratke-cerna-francie-stribro', src640: '/images/work/kratke-cerna-francie-stribro-icono-studio-praha-2-640.webp', src1200: '/images/work/kratke-cerna-francie-stribro-icono-studio-praha-2-1200.webp', w640: 640, h640: 695, w1200: 943, h1200: 1024, pos: '50% 50%' },
      { slug: 'mandlove-cervene-kvety-francie', src640: '/images/work/mandlove-cervene-kvety-francie-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-cervene-kvety-francie-icono-studio-praha-2-1200.webp', w640: 640, h640: 853, w1200: 768, h1200: 1024, pos: '50% 50%' },
      { slug: 'zimni-francie-fialove-vlocky', src640: '/images/work/zimni-francie-fialove-vlocky-icono-studio-praha-2-640.webp', src1200: '/images/work/zimni-francie-fialove-vlocky-icono-studio-praha-2-1200.webp', w640: 640, h640: 638, w1200: 817, h1200: 814, pos: '50% 50%', featured: true },
      { slug: 'mandlove-nehty-metalicke-hvezdy', src640: '/images/work/mandlove-nehty-metalicke-hvezdy-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-nehty-metalicke-hvezdy-icono-studio-praha-2-1200.webp', w640: 640, h640: 455, w1200: 1200, h1200: 852, pos: '50% 50%', featured: true },
      { slug: 'zlate-trpytky-snehove-vlocky', src640: '/images/work/zlate-trpytky-snehove-vlocky-icono-studio-praha-2-640.webp', src1200: '/images/work/zlate-trpytky-snehove-vlocky-icono-studio-praha-2-1200.webp', w640: 640, h640: 346, w1200: 1024, h1200: 554, pos: '50% 50%', featured: true },
      { slug: 'mandlove-nehty-francie-vlocky', src640: '/images/work/mandlove-nehty-francie-vlocky-icono-studio-praha-2-640.webp', src1200: '/images/work/mandlove-nehty-francie-vlocky-icono-studio-praha-2-1200.webp', w640: 640, h640: 499, w1200: 1200, h1200: 935, pos: '50% 50%', featured: true },
      { slug: 'vinove-nehty-zlate-slunce-hvezdy', src640: '/images/work/vinove-nehty-zlate-slunce-hvezdy-icono-studio-praha-2-640.webp', src1200: '/images/work/vinove-nehty-zlate-slunce-hvezdy-icono-studio-praha-2-1200.webp', w640: 640, h640: 491, w1200: 1200, h1200: 921, pos: '50% 50%', featured: true },
    ],
    // real work (supplied by the owner, 2026-10-07)
    work: [
      { key: 'workA', src: '/images/prace-platinova-blond-strih-1-1000.webp', srcset: '/images/prace-platinova-blond-strih-1-640.webp 640w, /images/prace-platinova-blond-strih-1-1000.webp 1000w', width: 1000, height: 980 },
      { key: 'workB', src: '/images/prace-platinova-blond-strih-2-1000.webp', srcset: '/images/prace-platinova-blond-strih-2-640.webp 640w, /images/prace-platinova-blond-strih-2-1000.webp 1000w', width: 1000, height: 1268 },
      { key: 'workC', src: '/images/prace-platinova-blond-strih-3-1000.webp', srcset: '/images/prace-platinova-blond-strih-3-640.webp 640w, /images/prace-platinova-blond-strih-3-1000.webp 1000w', width: 1000, height: 1590 },
    ],
    studio: [
      { key: 'studioC', src: '/images/studio-ulice-belehradska-icono-studio-1400.webp', srcset: '/images/studio-ulice-belehradska-icono-studio-800.webp 800w, /images/studio-ulice-belehradska-icono-studio-1400.webp 1400w', width: 1400, height: 1050 },
      { key: 'studioA', src: '/images/studio-vyloha-icono-studio-praha-2-1400.webp', srcset: '/images/studio-vyloha-icono-studio-praha-2-800.webp 800w, /images/studio-vyloha-icono-studio-praha-2-1400.webp 1400w', width: 1400, height: 1050 },
      { key: 'studioB', src: '/images/studio-vchod-icono-studio-praha-2-1400.webp', srcset: '/images/studio-vchod-icono-studio-praha-2-800.webp 800w, /images/studio-vchod-icono-studio-praha-2-1400.webp 1400w', width: 1400, height: 1050 },
    ],
  },
};

/* ====================================================================================
   CENÍK – přepsáno 1:1 z tištěného ceníku (nails/beauty + barber/vlasy).
   price: číslo v Kč · from: „od“ · variants: více cen u jedné služby · note/includes: doplňující řádek
   ==================================================================================== */
// Titles and blurbs: UI strings `areas.<id>.title|blurb`.
export const priceAreas = [
  { id: 'nails', page: '/nail-studio-praha-2/' },
  { id: 'beauty', page: '/nail-studio-praha-2/#beauty' },
  { id: 'barber', page: '/barbershop-praha-2/' },
];

export const priceGroups = [
  {
    id: 'manikura', area: 'nails', title: 'Manikúra', page: 'manikura-praha-2',
    sections: [
      { label: 'Výhodné balíčky', items: [
        { id: 'man-pk-classic', name: 'Výhodný balíček manikúra + hand spa', price: 490 },
        { id: 'man-pk-cnd', name: 'Výhodný balíček CND + hand spa', price: 700 },
        { id: 'man-pk-gellak', name: 'Výhodný balíček Gellak + hand spa', price: 600 },
      ] },
      { label: 'Jednotlivé služby', items: [
        { id: 'man-classic', name: 'Manikúra classic', price: 350 },
        { id: 'man-cnd', name: 'Manikúra – CND Shellac', price: 650 },
        { id: 'man-gellak', name: 'Manikúra – Gellak', price: 550 },
      ] },
    ],
  },
  {
    id: 'modelace', area: 'nails', title: 'Modelace umělých nehtů', page: 'gelove-akrylove-nehty-praha-2',
    sections: [
      { items: [
        { id: 'mod-pk', name: 'Výhodný balíček gel/akryl + hand spa', price: 700 },
        { id: 'mod-pk-dopl', name: 'Výhodný balíček gel/akryl + hand spa – doplnění', price: 650 },
        { id: 'mod-nove', name: 'Nové gelové / akrylové nehty s barvou', price: 650 },
        { id: 'mod-dopl', name: 'Doplnění gelových / akrylových nehtů s barvou', price: 590 },
        { id: 'mod-gelx', name: 'Gel X nehty', price: 650 },
      ] },
    ],
  },
  {
    id: 'pedikura', area: 'nails', title: 'Pedikúra', page: 'pedikura-praha-2',
    sections: [
      { items: [
        { id: 'ped-med-classic', name: 'Medicinální pedikúra Footlogix Classic', price: 650 },
        { id: 'ped-med-cnd', name: 'Medicinální pedikúra Footlogix CND Shellac', price: 850 },
        { id: 'ped-med-gellak', name: 'Medicinální pedikúra Footlogix Gellak', price: 750 },
        { id: 'ped-classic', name: 'Pedikúra Classic', price: 520 },
        { id: 'ped-lakem', name: 'Pedikúra – CND Shellac / Gellak', price: 650 },
        { id: 'ped-lak', addon: true, name: 'Samotné lakování Shellac / Gellak', variants: [{ label: 'Shellac', price: 400 }, { label: 'Gellak', price: 350 }] },
        { id: 'ped-masaz', addon: true, name: 'Masáž', price: 200 },
      ] },
    ],
  },
  {
    id: 'zdobeni', area: 'nails', title: 'Zdobení', page: 'gelove-akrylove-nehty-praha-2',
    sections: [
      { items: [
        { id: 'zd-3', name: '3 barvy', price: 50 },
        { id: 'zd-5', name: '5 barev', price: 100 },
        { id: 'zd-trpytky', name: 'Třpytky', price: 150 },
        { id: 'zd-matny', name: 'Matný efekt', price: 100 },
        { id: 'zd-cateyes', name: 'Cateyes / Metalický efekt', price: 150 },
        { id: 'zd-ombre', name: 'Ombré / Francie', price: 150 },
        { id: 'zd-design', name: 'Design / malování', price: 20, from: true },
        { id: 'zd-kaminky', name: 'Kamínky', price: 10, from: true },
        { id: 'zd-vitamin', name: 'Vitamin', price: 50 },
        { id: 'zd-pshine', name: 'P-Shine', price: 150 },
      ] },
    ],
  },
  {
    id: 'ostatni', area: 'nails', title: 'Ostatní nehtové služby', page: 'gelove-akrylove-nehty-praha-2',
    sections: [
      { items: [
        { id: 'ost-jeden', name: 'Úprava jednoho nehtu', price: 70 },
        { id: 'ost-dlouhe', name: 'Extra dlouhé nehty', price: 50, from: true, note: 'příplatek 50 / 150 / 200 Kč' },
        { id: 'ost-odstr-umele', name: 'Odstranění umělých nehtů', price: 250 },
        { id: 'ost-odstr-lak', name: 'Odstranění shellac / gellak nehtů', variants: [{ label: 'Shellac', price: 200 }, { label: 'Gellak', price: 150 }] },
        { id: 'ost-barva', name: 'Změna barvy u umělých nehtů (pod 10 dní)', price: 350 },
      ] },
    ],
  },
  {
    id: 'rasy', area: 'beauty', title: 'Prodlužování řas', page: 'prodluzovani-ras-praha-2', subtitle: 'nový set | doplnění',
    sections: [
      { items: [
        { id: 'ras-klasik', name: 'Klasické řasy 1:1', variants: [{ label: 'Nový', price: 990 }, { label: 'Doplnění', price: 790 }] },
        { id: 'ras-volume', name: 'Volume řasy 2D–5D', variants: [{ label: 'Nový', price: 1190 }, { label: 'Doplnění', price: 990 }] },
        { id: 'ras-mega', name: 'Mega Volume řasy', variants: [{ label: 'Nový', price: 1390 }, { label: 'Doplnění', price: 1090 }] },
        { id: 'ras-design', name: 'Prodloužení řas – designový efekt', price: 1290, from: true },
        { id: 'ras-odstr', addon: true, name: 'Odstranění prodloužených řas', price: 200 },
        { id: 'ras-lifting', name: 'Lifting řas', price: 800 },
      ] },
    ],
  },
  {
    id: 'oboci', area: 'beauty', title: 'Obočí', page: 'oboci-praha-2',
    sections: [
      { items: [
        { id: 'ob-uprava', name: 'Úprava obočí', price: 100 },
        { id: 'ob-barveni', name: 'Barvení + úprava obočí', price: 200 },
      ] },
    ],
  },
  {
    id: 'kosmetika', area: 'beauty', title: 'Kosmetika', page: 'kosmetika-praha-2',
    sections: [
      { items: [{ id: 'kos-oblicej', name: 'Péče o obličej a masáž', price: 750 }] },
    ],
  },
  {
    id: 'headspa', area: 'beauty', title: 'Head Spa', page: 'head-spa-praha-2',
    sections: [
      { items: [{
        id: 'hs', name: 'Head Spa', price: 890,
        includes: [
          'Terapie bílým zvukem',
          'Ošetření akupunkturních bodů na hlavě',
          'Exfoliace pokožky hlavy',
          'Asijská technika mytí vlasů & masáže hlavy',
          'Foukání vlasů (bez stylingu) & aplikace vlasového regeneračního oleje',
        ],
      }] },
    ],
  },
  {
    id: 'cuts', area: 'barber', title: 'Barber cuts', page: 'panske-strihy-praha-2',
    note: 'Každé 2 týdny stříhání: −100 Kč na všechny cuts.',
    sections: [
      { items: [
        { id: 'cut-student', name: 'Studentský cut do 18 let', price: 540, from: true, includes: ['Střih', 'Styling', 'Balzám/Kolínská'] },
        { id: 'cut-klasicky', name: 'Klasický Cut', price: 640, includes: ['Mytí hlavy', 'Střih', 'Styling', 'Balzám/Kolínská'] },
        { id: 'cut-premium', name: 'Premium Cut', price: 770, includes: ['Mytí hlavy', 'Střih', 'Masáž', 'Styling', 'Balzám/Kolínská'] },
        { id: 'cut-vip', name: 'VIP Cut', price: 990, includes: ['Mytí hlavy', 'Střih', 'Vousy', 'Styling', 'Balzám/Kolínská'] },
        { id: 'cut-vip-all', name: 'VIP All Inclusive', price: 1190, includes: ['Mytí hlavy', 'Střih', 'Vousy', 'Masáž', 'Styling', 'Balzám/Kolínská'] },
        { id: 'cut-deti', name: 'Děti do 8 let', price: 400 },
      ] },
    ],
  },
  {
    id: 'vousy', area: 'barber', title: 'Vousy', page: 'uprava-vousu-praha-2',
    sections: [
      { items: [
        { id: 'vous-uprava', name: 'Úprava vousů', price: 420, includes: ['Timer/Strojek', 'Timer/Shaver/Žiletka', 'Balzám/Kolínská'] },
        { id: 'vous-timer', name: 'Jenom Timer', price: 200 },
      ] },
    ],
  },
  {
    id: 'pece', area: 'barber', title: 'Péče a doplňky', page: 'panska-kosmetika-praha-2',
    sections: [
      { items: [
        { id: 'pece-myti-od', name: 'Mytí hlavy', price: 250, from: true, includes: ['Klasické', 'S masáží', 'Styling'] },
        { id: 'pece-kosmetika', name: 'Pánská kosmetika / Mytí obličeje VIP', price: 850, includes: ['Mytí obličeje / masáž obličeje', 'Vyčištění pleti', 'Kosmetika s hydratací (Pára a maska)', 'Krém s hydratací'] },
        { id: 'pece-masaz', name: 'Masáž hlavy', price: 150 },
        { id: 'pece-myti', name: 'Mytí hlavy navíc', price: 100 },
      ] },
    ],
  },
];

/* ---------- helpers over the price list ---------- */
// Czech is the source; other languages translate the phrases through tx() (see i18n/prices.<lang>.mjs).
const group3 = (n, sep) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
const SEP = { cs: '\u00a0', en: ',', de: '.' };
const CUR = { cs: 'Kč', en: 'CZK', de: 'CZK' };
/** 1050 → “1 050” / “1,050” / “1.050” (no currency) */
export const num = (n) => group3(n, SEP[getLang()]);
export const kc = (n) => `${num(n)}\u00a0${CUR[getLang()]}`;
/** “990 / 790 Kč” – several amounts sharing one currency suffix */
export const kcList = (arr) => `${arr.map(num).join(' / ')}\u00a0${CUR[getLang()]}`;
export const formatPrice = (it) => {
  if (it.variants) return it.variants.map((v) => `${v.label} ${kc(v.price)}`).join(' · ');
  return `${it.from ? `${t('from')} ` : ''}${kc(it.price)}`;
};
const itemMin = (it) => (it.variants ? Math.min(...it.variants.map((v) => v.price)) : it.price);
// add-ons (e.g. standalone polish) never define the “od …” price of a service page
const isCore = (it) => !it.addon;

const localizeItem = (it) => (getLang() === 'cs' ? it : {
  ...it,
  name: tx(it.name),
  note: it.note ? tx(it.note) : it.note,
  includes: it.includes ? it.includes.map(tx) : it.includes,
  variants: it.variants ? it.variants.map((v) => ({ ...v, label: tx(v.label) })) : it.variants,
});
const localizeGroup = (g) => (getLang() === 'cs' ? g : {
  ...g,
  title: tx(g.title),
  subtitle: g.subtitle ? tx(g.subtitle) : g.subtitle,
  note: g.note ? tx(g.note) : g.note,
  sections: g.sections.map((s) => ({ ...s, label: s.label ? tx(s.label) : s.label, items: s.items.map(localizeItem) })),
});

/** All price groups in the current language. */
export const getPriceGroups = () => priceGroups.map(localizeGroup);
export const allItems = priceGroups.flatMap((g) => g.sections.flatMap((s) => s.items.map((it) => ({ ...it, group: g.id }))));
export const itemById = (id) => {
  const it = allItems.find((x) => x.id === id);
  if (!it) throw new Error(`Unknown price item: ${id}`);
  return localizeItem(it);
};
export const groupById = (id) => {
  const g = priceGroups.find((x) => x.id === id);
  if (!g) throw new Error(`Unknown price group: ${id}`);
  return localizeGroup(g);
};
export const groupMin = (ids) => Math.min(...ids.flatMap((id) => {
  const g = priceGroups.find((x) => x.id === id);
  return g.sections.flatMap((s) => s.items.filter(isCore).map(itemMin));
}));
export const priceRange = (() => {
  const mins = allItems.map(itemMin);
  const maxes = allItems.map((it) => (it.variants ? Math.max(...it.variants.map((v) => v.price)) : it.price));
  return { min: Math.min(...mins.filter((n) => n >= 50)), max: Math.max(...maxes) };
})();

// Service pages call setBookingSlug(slug) while they render, so every “Rezervovat” button on that page (header, hero,
// bands, tables, footer, sticky bar) opens that service in Setmore. Everywhere else it opens the whole booking page.
let bookingSlug = null;
export const setBookingSlug = (slug) => { bookingSlug = slug; };
const address = `${site.street}, ${site.postalCode} ${site.city}`;
export const links = {
  call: `tel:${site.phone}`,
  get book() { return site.booking.services[bookingSlug] ?? site.booking.page; },
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`,
  get mapEmbed() { return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2560.680185471884!2d14.432818999999999!3d50.07355079999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470b9578afba7bf7%3A0x137f218a62dbfa7!2sICONO%20STUDIO!5e0!3m2!1s${getLang()}!2scz!4v1796387649396!5m2!1s${getLang()}!2scz`; },
  mapPlace: site.googleBusinessUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ICONO STUDIO ${site.street}, ${site.city}`)}`,
};

/* ---------- navigation ---------- */
// Labels are UI strings (nav.cenik, nav.kontakt). Service links come from the service pages.
export const nav = [
  { href: '/cenik/', key: 'nav.cenik' },
  { href: '/kontakt/', key: 'nav.kontakt' },
];

/* ---------- time-limited promotion ---------- */
// Year-end promotion: 15 % off EVERY service (nails, beauty and barber), from 9 December until 31 December 2026
// (owner's brief, 2026-12-09; replaces the November week promotion for nails/beauty only).
// Badges, the top bar, the home band and the popup carry `data-promo-live`; they disappear on their own after `endsAt`
// (client-side script + class on <html>, and again at the next build). The promotion page stays online
// and switches to an "offer has ended" notice. To retire the promotion completely delete the `promo` import in layout.mjs.
const promoGroups = priceGroups; // every price group, barber included
export const promo = {
  percent: 15,
  code: 'IconoVánoce', // discount code given by the owner (2026-12-09)
  from: '2026-12-09',
  to: '2026-12-31',
  startsAt: '2026-12-09T00:00:00+01:00', // Prague time (CET)
  endsAt: '2027-01-01T00:00:00+01:00', // end of 31 December 2026
  groups: promoGroups.map((g) => g.id), // price groups the discount applies to: all of them
  slugs: [...new Set(promoGroups.map((g) => g.page))], // the service pages (booking links)
  path: '/akce-15-procent/',
};
export const promoOver = () => (process.env.PROMO_NOW ? Date.parse(process.env.PROMO_NOW) : Date.now()) >= Date.parse(promo.endsAt);
