// Multilingual EN & DE Guides: /en/guides/ (en) and /de/ratgeber/ (de)
// Paired EN <-> DE long-form guides built from real data.mjs prices for high-impression GSC non-brand queries.
import { site, itemById, kc } from './data.mjs';
import {
  breadcrumbs, breadcrumbSchema, faqSection, finalCta, layout, esc, btnBook, btnCall, hoursSummary,
} from './layout.mjs';
import { getLang, LANG_META, lp } from './i18n/index.mjs';
import { NAME, PUBLISHED_3, MODIFIED_5, table, barChart, fig, figNail, postCallout } from './blog-kit.mjs';
import { nailCareGuides } from './nail-care-articles.mjs';

const amt = (id, variantIdx) => {
  const it = itemById(id);
  return kc(variantIdx === undefined ? it.price : it.variants[variantIdx].price);
};

const rawVal = (id, variantIdx) => {
  const it = itemById(id);
  return variantIdx === undefined ? it.price : it.variants[variantIdx].price;
};

const dateFmt = (iso, lang) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(
  lang === 'de' ? 'de-DE' : 'en-GB',
  { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
);

const indexMeta = {
  en: {
    path: '/en/guides/',
    crumb: 'Guides',
    eyebrow: `Guides · ${NAME}`,
    h1: 'Prague 2 Nail Salon & Barber Guides',
    lead: 'Practical English guides to manicure, gel and acrylic nails, Footlogix pedicure, eyelash extensions, Head Spa and walk-in barber haircuts near I. P. Pavlova — with transparent CZK prices.',
    title: `Prague 2 Nail & Barber Guides · Prices | ICONO`,
    description: 'English guides to manicure, gel nails, Footlogix pedicure, eyelash extensions, Head Spa and walk-in barber prices in Prague 2 near I. P. Pavlova. Book online.',
    servicesEyebrow: 'Services & Prices',
    servicesHeading: 'Explore individual service pages',
    allLabel: 'Full price list',
    faqLabel: 'FAQ',
    csBlogLabel: 'Czech blog (CZ)',
  },
  de: {
    path: '/de/ratgeber/',
    crumb: 'Ratgeber',
    eyebrow: `Ratgeber · ${NAME}`,
    h1: 'Ratgeber für Nagelstudio, Pediküre & Barber in Prag 2',
    lead: 'Praxisnahe Ratgeber auf Deutsch zu Maniküre, Gelnägeln, Footlogix-Pediküre, Wimpernverlängerung, Head Spa und Barbershop nahe I. P. Pavlova – inklusive aktueller Preise in CZK.',
    title: `Ratgeber Nagelstudio & Barber Prag 2 | ICONO`,
    description: 'Deutsche Ratgeber zu Maniküre, Gelnägeln, Footlogix-Pediküre, Wimpernverlängerung, Head Spa und Barber ohne Termin in Prag 2 bei I. P. Pavlova. Online buchen.',
    servicesEyebrow: 'Leistungen & Preise',
    servicesHeading: 'Einzelne Leistungsseiten entdecken',
    allLabel: 'Komplette Preisliste',
    faqLabel: 'Häufige Fragen (FAQ)',
    csBlogLabel: 'Tschechischer Blog (CZ)',
  },
};

export const guidesIndexPath = (lang = getLang()) => (indexMeta[lang] || indexMeta.en).path;

export const guidePairs = [
  {
    id: 'nail-prices',
    category: 'nails',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2', 'pedikura-praha-2'],
    en: {
      slug: 'nail-salon-prague-prices',
      crumb: 'Nail Salon Prague Prices',
      teaser: 'Manicure, Shellac, Gellak, gel extensions & Footlogix pedicure rates in CZK near I. P. Pavlova.',
      title: 'Nail Salon Prague Prices 2026 · from 350 CZK | ICONO',
      description: 'Nail salon Prague prices 2026 (5.0 ★ · 20 reviews): manicure from 350 CZK, Gellak 550 CZK, gel nails 650 CZK, Footlogix pedicure 650 CZK. Book online.',
      h1: 'Nail Salon Prague Prices: Manicure, Gel Nails & Pedicure in Prague 2',
      about: 'Nail salon prices in Prague 2',
      keyword: ['nail salon prague prices', 'gel nails prague 2', 'manicure i p pavlova'],
      tldr: () => `At ICONO STUDIO (Bělehradská 643/77, Prague 2 near I. P. Pavlova), classic manicure costs ${amt('man-classic')}, Gellak ${amt('man-gellak')}, and CND Shellac ${amt('man-cnd')}. New gel or acrylic nails are ${amt('mod-nove')}, refills ${amt('mod-dopl')}, Gel X ${amt('mod-gelx')}, classic pedicure ${amt('ped-classic')} and Footlogix pedicure starts at ${amt('ped-med-classic')}.`,
      body: () => `
<h2>What does a nail salon in Prague 2 cost in 2026?</h2>
<p>Looking for transparent nail salon Prague prices without surprise add-ons at checkout? ICONO STUDIO on Bělehradská 643/77 sits three minutes on foot from I. P. Pavlova metro (Line C) and a short walk from Náměstí Míru (Line A). Every manicure, gel extension, Gel X, pedicure and removal rate in Czech crowns (CZK) is published upfront and matches our <a href="/cenik/">studio price list</a>.</p>
<p>Short on time during a Prague trip or looking for a regular studio in Vinohrady? Choose between natural-nail care (classic manicure, CND Shellac, Gellak), structural extensions (gel, acrylic or Gel X), and studio pedicure including Canadian Footlogix treatments.</p>
${barChart('en-nail-prices-chart', 'Nail & Pedicure Rates at ICONO STUDIO (CZK)', 'Published prices from the ICONO STUDIO Prague 2 price list (December 2026).', [
  { label: 'Classic manicure', value: rawVal('man-classic'), display: amt('man-classic') },
  { label: 'Classic pedicure', value: rawVal('ped-classic'), display: amt('ped-classic') },
  { label: 'Manicure Gellak', value: rawVal('man-gellak'), display: amt('man-gellak') },
  { label: 'Gel nails refill', value: rawVal('mod-dopl'), display: amt('mod-dopl') },
  { label: 'CND Shellac / New gel', value: rawVal('mod-nove'), display: amt('mod-nove') },
  { label: 'Gel X extensions', value: rawVal('mod-gelx'), display: amt('mod-gelx') },
  { label: 'Footlogix + Shellac', value: rawVal('ped-med-cnd'), display: amt('ped-med-cnd') },
])}
<h2>Manicure prices: Classic, Gellak vs. CND Shellac</h2>
<p>If your natural nails already have a shape you like, a <a href="/manikura-praha-2/">manicure in Prague 2</a> shapes the free edge, tidies cuticles, and finishes with either buffing or UV-cured colour. A classic manicure without colour costs ${amt('man-classic')}, or ${amt('man-pk-classic')} when booked as a package with hand spa care.</p>
<p>For two to three weeks of gloss without lengthening, choose between Gellak (${amt('man-gellak')}, or ${amt('man-pk-gellak')} with hand spa) and original CND Shellac (${amt('man-cnd')}, or ${amt('man-pk-cnd')} with hand spa). CND Shellac is a thin hybrid system designed for gentle wrap soak-off, while Gellak is firmer and often stands up better to heavy typing or housekeeping.</p>
${table('Manicure and Hand Spa package rates in CZK', ['Treatment', 'Standard', 'Hand Spa package'], [
  ['Classic manicure', amt('man-classic'), amt('man-pk-classic')],
  ['Manicure with Gellak', amt('man-gellak'), amt('man-pk-gellak')],
  ['Manicure with CND Shellac', amt('man-cnd'), amt('man-pk-cnd')],
])}
${postCallout({
  title: 'Ready to book your nail appointment in Prague 2?',
  text: 'Reserve a chair on Bělehradská 643/77 (I. P. Pavlova) in under a minute — rated 5.0 ★ (20 Google reviews).',
  bookLabel: 'Book nails online',
  href: '/nail-studio-praha-2/',
  linkLabel: 'Nail studio overview',
})}
<h2>Gel, acrylic & Gel X nail extension prices</h2>
<p>Need extra length, a sharper almond or coffin silhouette, or structural reinforcement for thin nails? Our <a href="/gelove-akrylove-nehty-praha-2/">gel and acrylic nails in Prague 2</a> cost ${amt('mod-nove')} for a brand-new set with single colour, and ${amt('mod-dopl')} for a regular refill every two to four weeks.</p>
<p>Prefer pre-shaped soft gel full-cover tips that feel featherlight? Gel X nail extensions cost ${amt('mod-gelx')}. You can also pair extensions with soothing hand spa care (${amt('mod-pk')} for a new set, ${amt('mod-pk-dopl')} for a refill). Extra-long lengths carry a transparent surcharge starting at ${amt('ost-dlouhe')} (50 / 150 / 200 CZK by length).</p>
${figNail(0, 'White French tips with crisp gold lines crafted at ICONO STUDIO in Prague 2.')}
<h2>Nail art, repairs & gentle removal</h2>
<p>Every set can stay minimalist or include custom finishes priced line by line: three colours cost ${amt('zd-3')}, five colours ${amt('zd-5')}, matte finish ${amt('zd-matny')}, and glitters, cat-eye/metallic effect or ombré/French tips cost ${amt('zd-ombre')}. Hand-painted art starts from ${amt('zd-design')} and crystals from ${amt('zd-kaminky')}.</p>
<p>Changing studio or taking a break? Never peel UV polish or acrylics at home. Single-nail repair is ${amt('ost-jeden')}, gel or acrylic removal is ${amt('ost-odstr-umele')}, CND Shellac removal is ${amt('ost-odstr-lak', 0)}, and Gellak removal is ${amt('ost-odstr-lak', 1)}. You can even switch colour on extensions within ten days for ${amt('ost-barva')}.</p>
<h2>Pedicure & Footlogix prices near I. P. Pavlova</h2>
<p>Whether you have spent the weekend walking Prague’s cobbles or simply want neat sandals-ready feet, our <a href="/pedikura-praha-2/">pedicure in Prague 2</a> offers classic and Footlogix tiers. A classic pedicure is ${amt('ped-classic')}, and with long-lasting CND Shellac or Gellak colour it is ${amt('ped-lakem')}.</p>
<p>For dry soles, rough build-up or cracked heels, book the Canadian Pediceutical Footlogix pedicure: Classic at ${amt('ped-med-classic')}, with Gellak at ${amt('ped-med-gellak')}, or with CND Shellac at ${amt('ped-med-cnd')}. Footlogix is cosmetic foot care (not medical podiatry). You can also add a standalone polish (${amt('ped-lak', 1)} Gellak / ${amt('ped-lak', 0)} Shellac) or relaxing foot massage (${amt('ped-masaz')}).</p>
<h2>How to book your nail appointment in English</h2>
<p>You can book directly in Setmore in under a minute — just pick the service category you want and choose an open slot. Both our nail technicians and front desk handle appointments smoothly in English and Czech, and you pay at the studio without prepayment barriers. Need same-day availability? Call <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> before heading over to Bělehradská 643/77 (${hoursSummary()}).</p>
`,
      faq: () => [
        { q: 'How much are new gel nails in Prague 2?', a: `New gel or acrylic nails with single-tone colour cost ${amt('mod-nove')} at ICONO STUDIO, and a refill every 2–4 weeks costs ${amt('mod-dopl')}. Gel X costs ${amt('mod-gelx')}.` },
        { q: 'What is the cheapest manicure option at ICONO STUDIO?', a: `A classic manicure without colour costs ${amt('man-classic')}. With Gellak it is ${amt('man-gellak')} and with CND Shellac ${amt('man-cnd')}.` },
        { q: 'Do I have to pay extra to remove old Shellac or gel?', a: `If removal is booked as a separate service, CND Shellac removal costs ${amt('ost-odstr-lak', 0)}, Gellak ${amt('ost-odstr-lak', 1)} and artificial nails ${amt('ost-odstr-umele')}.` },
        { q: 'Can you remove old nails from another salon?', a: `Yes, our nail technicians safely remove acrylic, gel, Gel X, Gellak and Shellac done elsewhere so the natural nail plate stays intact.` },
      ],
    },
    de: {
      slug: 'nagelstudio-prag-preise',
      crumb: 'Nagelstudio Prag Preise',
      teaser: 'Nagelstudio Prag Preise 2026: Maniküre ab 350 CZK, Gelnägel 650 CZK, Shellac & Footlogix-Pediküre.',
      title: 'Nagelstudio Prag Preise 2026 · ab 350 CZK | ICONO',
      description: 'Nagelstudio Prag Preise 2026 (5,0 ★ · 20 Bewertungen): Maniküre ab 350 CZK, Gellak 550 CZK, Gelnägel 650 CZK, Footlogix-Pediküre 650 CZK. Online buchen.',
      h1: 'Nagelstudio Prag Preise 2026: Maniküre, Gelnägel & Pediküre in Prag 2',
      about: 'Nagelstudio Prag Preise',
      keyword: ['nagelstudio prag preise', 'gelnägel prag 2', 'maniküre i p pavlova'],
      tldr: () => `Im ICONO STUDIO (Bělehradská 643/77, Prag 2 nahe I. P. Pavlova) kostet die klassische Maniküre ${amt('man-classic')}, Gellak ${amt('man-gellak')} und CND Shellac ${amt('man-cnd')}. Neue Gel- oder Acrylnägel kosten ${amt('mod-nove')}, das Auffüllen ${amt('mod-dopl')}, Gel X ${amt('mod-gelx')}, klassische Pediküre ${amt('ped-classic')} und Footlogix ab ${amt('ped-med-classic')}.`,
      body: () => `
<h2>Was kostet ein Nagelstudio in Prag 2 im Jahr 2026?</h2>
<p>Wer in Prag ein zuverlässiges Nagelstudio nahe I. P. Pavlova oder Náměstí Míru sucht, wünscht sich vor allem eins: klare Preise ohne versteckte Zuschläge vor Ort. Im ICONO STUDIO auf der Bělehradská 643/77 in Prag 2 (Vinohrady) stehen sämtliche Preise für Maniküre, Gelnägel, Acrylnägel, Gel X, Pediküre und Entfernung transparent in tschechischen Kronen (CZK) fest und entsprechen 1:1 unserer <a href="/cenik/">Studio-Preisliste</a>.</p>
<p>Ob während einer Städtereise in Prag oder als festes Stammstudio im Zentrum: Sie wählen vor der Buchung genau zwischen Naturnagelpflege (klassische Maniküre, Gellak, CND Shellac), stabiler Modellage (Gel, Acryl oder Gel X) und gepflegten Füßen mit klassischer oder Footlogix-Pediküre.</p>
${barChart('de-nail-prices-chart', 'Nagelstudio & Pediküre Preise im ICONO STUDIO (CZK)', 'Offizielle Preise laut aktueller Preisliste Prag 2 (Stand Dezember 2026).', [
  { label: 'Klassische Maniküre', value: rawVal('man-classic'), display: amt('man-classic') },
  { label: 'Klassische Pediküre', value: rawVal('ped-classic'), display: amt('ped-classic') },
  { label: 'Maniküre Gellak', value: rawVal('man-gellak'), display: amt('man-gellak') },
  { label: 'Gelnägel Auffüllen', value: rawVal('mod-dopl'), display: amt('mod-dopl') },
  { label: 'Shellac / Neue Gelnägel', value: rawVal('mod-nove'), display: amt('mod-nove') },
  { label: 'Gel X Verlängerung', value: rawVal('mod-gelx'), display: amt('mod-gelx') },
  { label: 'Footlogix + Shellac', value: rawVal('ped-med-cnd'), display: amt('ped-med-cnd') },
])}
<h2>Maniküre Preise: Klassisch, Gellak oder CND Shellac?</h2>
<p>Wenn Ihre Naturnägel bereits eine schöne Länge haben, sorgt unsere <a href="/manikura-praha-2/">Maniküre in Prag 2</a> für Form, saubere Nagelhaut und ein gepflegtes Finish. Die klassische Maniküre ohne Lack kostet ${amt('man-classic')}, im Vorteilspaket mit Hand-Spa ${amt('man-pk-classic')}.</p>
<p>Für zwei bis drei Wochen Glanz ohne Nagelverlängerung wählen Sie zwischen Gellak (${amt('man-gellak')}, mit Hand-Spa ${amt('man-pk-gellak')}) und originalem CND Shellac (${amt('man-cnd')}, mit Hand-Spa ${amt('man-pk-cnd')}). CND Shellac ist ein dünner Hybridlack zum schonenden Einweichen, während Gellak fester auf dem Naturnagel haftet.</p>
${table('Maniküre- und Hand-Spa-Pakete in CZK', ['Leistung', 'Einzeln', 'Mit Hand-Spa'], [
  ['Klassische Maniküre', amt('man-classic'), amt('man-pk-classic')],
  ['Maniküre mit Gellak', amt('man-gellak'), amt('man-pk-gellak')],
  ['Maniküre mit CND Shellac', amt('man-cnd'), amt('man-pk-cnd')],
])}
${postCallout({
  title: 'Wunschtermin im Nagelstudio Prag 2 sichern',
  text: 'Direkt online bei I. P. Pavlova (Bělehradská 643/77) buchen – 5,0 ★ bei 20 Google-Bewertungen.',
  bookLabel: 'Termin online buchen',
  href: '/nail-studio-praha-2/',
  linkLabel: 'Nagelstudio Prag 2',
})}
<h2>Gel-, Acryl- und Gel-X-Nägel in Prag 2</h2>
<p>Sie wünschen sich längere Nägel, eine definierte Mandel- oder Ballerina-Form oder mehr Stabilität bei dünnen Nägeln? Unsere <a href="/gelove-akrylove-nehty-praha-2/">Gel- und Acrylnägel in Prag 2</a> kosten als Neuanlage mit Farbe ${amt('mod-nove')}. Das regelmäßige Auffüllen alle zwei bis vier Wochen kostet ${amt('mod-dopl')}.</p>
<p>Wer vorgeformte Soft-Gel-Tips mit besonders leichtem Tragegefühl sucht, wählt Gel X (${amt('mod-gelx')}). Auf Wunsch gibt es auch Hand-Spa-Pakete für die Neuanlage (${amt('mod-pk')}) oder das Auffüllen (${amt('mod-pk-dopl')}). Für extralange Nägel fällt je nach Länge ein Aufpreis ab ${amt('ost-dlouhe')} (50 / 150 / 200 CZK) an.</p>
${figNail(2, 'Mandel-Gelnägel mit klassischer French-Spitze und 3D-Akzent aus dem ICONO STUDIO Prag 2.')}
<h2>Nail Art, Einzelreparatur & schonendes Entfernen</h2>
<p>Jedes Design wird transparent nach Aufwand berechnet: drei Farben kosten ${amt('zd-3')}, fünf Farben ${amt('zd-5')}, Matter Effekt ${amt('zd-matny')}, und Glitzer, Cat-Eye/Metallic oder Ombré/French kosten ${amt('zd-ombre')}. Handbemaltes Design beginnt bei ${amt('zd-design')}, Strasssteine bei ${amt('zd-kaminky')}.</p>
<p>Bitte ziehen oder knibbeln Sie Gel-Lack oder Gelnägel niemals zu Hause selbst ab – das reißt Schichten der Naturnagelplatte auf. Das Entfernen künstlicher Nägel kostet ${amt('ost-odstr-umele')}, CND Shellac ${amt('ost-odstr-lak', 0)} und Gellak ${amt('ost-odstr-lak', 1)}. Eine Einzelreparatur kostet ${amt('ost-jeden')}, ein Farbwechsel innerhalb von zehn Tagen ${amt('ost-barva')}.</p>
<h2>Pediküre & Footlogix in Prag 2</h2>
<p>Nach langen Spaziergängen auf Prags Kopfsteinpflaster bietet unsere <a href="/pedikura-praha-2/">Pediküre in Prag 2</a> Entspannung und saubere Pflege. Die klassische Pediküre kostet ${amt('ped-classic')}, inklusive CND Shellac oder Gellak ${amt('ped-lakem')}.</p>
<p>Für trockene Haut, Verhornungen oder rissige Fersen empfehlen wir die kanadische Pediceutical-Serie Footlogix: Classic für ${amt('ped-med-classic')}, mit Gellak ${amt('ped-med-gellak')} und mit CND Shellac ${amt('ped-med-cnd')}. Footlogix ist kosmetische Fußpflege und ersetzt keine ärztliche Podologie. Optional buchen Sie reines Lackieren (${amt('ped-lak', 1)} Gellak / ${amt('ped-lak', 0)} Shellac) oder Fußmassage (${amt('ped-masaz')}).</p>
<h2>Terminbuchung für deutsch- und englischsprachige Gäste</h2>
<p>Ihren Termin buchen Sie rund um die Uhr über Setmore: Leistung auswählen, Uhrzeit anklicken, fertig. Unser Team auf der Bělehradská 643/77 verständigt sich unkompliziert auf Englisch und Tschechisch; bezahlt wird direkt vor Ort. Für spontane Termine am selben Tag erreichen Sie uns telefonisch unter <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> (${hoursSummary()}).</p>
`,
      faq: () => [
        { q: 'Was kosten neue Gelnägel in Prag 2?', a: `Neue Gel- oder Acrylnägel mit Farbe kosten im ICONO STUDIO ${amt('mod-nove')}, das Auffüllen alle 2–4 Wochen ${amt('mod-dopl')}. Gel X kostet ${amt('mod-gelx')}.` },
        { q: 'Wie viel kostet eine einfache Maniküre ohne Lack?', a: `Eine klassische Maniküre kostet ${amt('man-classic')}. Mit Gellak liegt sie bei ${amt('man-gellak')}, mit CND Shellac bei ${amt('man-cnd')}.` },
        { q: 'Kann ich Fremdmaterial aus einem anderen Studio entfernen lassen?', a: `Ja, wir entfernen Acryl, Gel, Gel X, CND Shellac (${amt('ost-odstr-lak', 0)}) und Gellak (${amt('ost-odstr-lak', 1)}) aus anderen Studios fachgerecht ohne Beschädigung des Naturnagels.` },
        { q: 'Ist eine Vorauszahlung bei der Online-Buchung nötig?', a: `Nein, Sie reservieren Ihren Wunschtermin online über Setmore ohne Vorkasse und zahlen bequem nach der Behandlung im Studio.` },
      ],
    },
  },
  {
    id: 'barber-guide',
    category: 'barber',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['panske-strihy-praha-2', 'uprava-vousu-praha-2', 'panska-kosmetika-praha-2'],
    en: {
      slug: 'walk-in-barber-prague-2',
      crumb: 'Walk-in Barber Prague 2',
      teaser: 'Classic Cut 640 CZK, skin fade, beard trim & VIP packages near I. P. Pavlova with live Setmore slots.',
      title: 'Walk-in Barber Prague 2 · Cut 640 CZK | ICONO',
      description: 'Need a walk-in barber in Prague 2 near I. P. Pavlova? Check same-day slots by phone or Setmore. Classic Cut 640 CZK, beard 420 CZK, VIP 990 CZK.',
      h1: 'Walk-in Barber Prague 2: Haircuts, Skin Fades & Beard Trims Near I. P. Pavlova',
      about: 'Walk-in barbershop in Prague 2',
      keyword: ['walk in barber prague', 'barber i p pavlova', 'mens haircut prague 2 price'],
      tldr: () => `ICONO STUDIO on Bělehradská 643/77 in Prague 2 welcomes advance online bookings and same-day walk-in inquiries after a quick call to ${site.phoneDisplay}. Classic Cut costs ${amt('cut-klasicky')}, Premium Cut ${amt('cut-premium')}, VIP Cut (haircut + beard) ${amt('cut-vip')}, VIP All Inclusive ${amt('cut-vip-all')}, and standalone beard trim ${amt('vous-uprava')}.`,
      body: () => `
<h2>Can you get a walk-in barber in Prague 2 near I. P. Pavlova?</h2>
<p>When you need a sharp skin fade or clean beard trim today — before dinner, a business meeting, or a weekend flight — waiting days for an appointment does not help. At ICONO STUDIO on Bělehradská 643/77 in Prague 2 (three minutes from I. P. Pavlova metro and near Náměstí Míru), you can lock in today’s open chair online in seconds or check same-day walk-in availability first.</p>
<p>To avoid walking in right as a full hour begins, check the live Setmore calendar or call <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> before stepping in. Open ${hoursSummary()}, our barber chairs serve local residents, expats and travellers equally smoothly.</p>
${barChart('en-barber-prices-chart', 'Barbershop Price Breakdown at ICONO STUDIO (CZK)', 'Transparent Prague 2 barber rates from our official studio price list.', [
  { label: 'Kids under 8', value: rawVal('cut-deti'), display: amt('cut-deti') },
  { label: 'Beard trim (full)', value: rawVal('vous-uprava'), display: amt('vous-uprava') },
  { label: 'Student cut (under 18)', value: rawVal('cut-student'), display: amt('cut-student') },
  { label: 'Classic Cut', value: rawVal('cut-klasicky'), display: amt('cut-klasicky') },
  { label: 'Premium Cut', value: rawVal('cut-premium'), display: amt('cut-premium') },
  { label: 'VIP Cut (hair + beard)', value: rawVal('cut-vip'), display: amt('cut-vip') },
  { label: 'VIP All Inclusive', value: rawVal('cut-vip-all'), display: amt('cut-vip-all') },
])}
<h2>Men’s haircut options & what every tier includes</h2>
<p>Every <a href="/panske-strihy-praha-2/">men’s haircut in Prague 2</a> starts with a brief consultation about crown growth, fade height (low, mid, high or skin fade) and everyday styling routine. No cut is rushed out unwashed: Classic Cut (${amt('cut-klasicky')}) already includes a hair wash, precision cut, blow-dry styling and balm or cologne.</p>
<p>Want extra time to unwind? Premium Cut (${amt('cut-premium')}) adds a relaxing head massage. Combining hair and beard in one visit? Book the VIP Cut (${amt('cut-vip')}) or go for VIP All Inclusive (${amt('cut-vip-all')}), which bundles haircut, full beard shaping and massage. Returning every two weeks earns ${kc(100)} off all cuts.</p>
${table('Men’s haircut tiers and inclusions at ICONO STUDIO', ['Service tier', 'Price', 'What is included'], [
  ['Classic Cut', amt('cut-klasicky'), 'Wash, cut, styling, balm/cologne'],
  ['Premium Cut', amt('cut-premium'), 'Wash, cut, massage, styling, balm/cologne'],
  ['VIP Cut', amt('cut-vip'), 'Wash, cut, beard, styling, balm/cologne'],
  ['VIP All Inclusive', amt('cut-vip-all'), 'Wash, cut, beard, massage, styling, balm/cologne'],
  ['Student cut (under 18)', `from ${amt('cut-student')}`, 'Cut, styling, balm/cologne'],
  ['Children under 8', amt('cut-deti'), 'Kids haircut'],
])}
${postCallout({
  title: 'Book your chair near I. P. Pavlova',
  text: 'Reserve a haircut or beard trim at Bělehradská 643/77 — rated 5.0 ★ (20 Google reviews).',
  bookLabel: 'Book barber online',
  href: '/barbershop-praha-2/',
  linkLabel: 'Barbershop Prague 2',
})}
${fig(site.photos.work[1], 'photos.workB', 'Clean taper and platinum blond styling from the ICONO STUDIO barber chair.')}
<h2>Beard trim, skin fade & razor detailing</h2>
<p>A crisp cheek and neckline transforms the whole silhouette even between haircuts. Our <a href="/uprava-vousu-praha-2/">beard trim in Prague 2</a> costs ${amt('vous-uprava')} and covers length grading with clipper/trimmer, clean contour work with shaver or razor, and soothing finishing balm or cologne.</p>
<p>Only need a quick shape tidy-up without razor detailing? Book the Timer-only option for ${amt('vous-timer')}. Most clients refresh their beard every two to three weeks, keeping cheek lines sharp and moustache corners out of the lip line.</p>
<h2>Men’s VIP facial, steam & scalp massage</h2>
<p>Long flights, dry winter heating and city dust show first on forehead texture and tired temples. Our <a href="/panska-kosmetika-praha-2/">men’s skincare treatment</a> (Men’s Skincare / VIP Face Wash at ${amt('pece-kosmetika')}) runs through cleansing and facial massage, deep pore clean, steam with hydrating cosmetics and mask, and protective moisturiser.</p>
<p>Shorter add-ons include standalone hair wash with styling from ${amt('pece-myti-od')} (classic or with massage), head massage for ${amt('pece-masaz')}, or extra hair wash for ${amt('pece-myti')}.</p>
<h2>What to say in the chair (and why booking takes 30 seconds)</h2>
<p>Unfamiliar with local terminology? Showing one side-profile photo of a haircut you liked plus stating whether you prefer zero skin fade or scissor-tapered sides gives our barbers everything needed in ten seconds. Because ICONO STUDIO sits right off Bělehradská between I. P. Pavlova and Náměstí Míru, reserving the next open Setmore slot lets you step straight into the chair without waiting in a queue.</p>
`,
      faq: () => [
        { q: 'Do you take walk-in clients in Prague 2?', a: `If a chair is open that day we gladly fit walk-ins in, but please call ${site.phoneDisplay} or check Setmore live slots before visiting so you never wait needlessly.` },
        { q: 'How much is a skin fade / Classic Cut?', a: `Classic Cut (hair wash, haircut, fade/scissors, styling, balm or cologne) costs ${amt('cut-klasicky')}. Regular clients visiting every two weeks receive ${kc(100)} off all cuts.` },
        { q: 'Is English spoken at ICONO STUDIO barbershop?', a: `Yes, booking and consultation work easily in English and Czech, and showing a reference photo is always welcome.` },
        { q: 'Can I book a haircut and nail service for my partner at the same time?', a: `Yes — ICONO STUDIO combines both the barbershop and nail studio under one roof at Bělehradská 643/77, making side-by-side appointments simple.` },
      ],
    },
    de: {
      slug: 'barber-prag-ohne-termin-preise',
      crumb: 'Barber Prag 2 Preise',
      teaser: 'Classic Cut 640 CZK, Bartpflege 420 CZK & kurzfristige Slots nahe I. P. Pavlova.',
      title: 'Barber Prag ohne Termin · Cut 640 CZK | ICONO',
      description: 'Barber in Prag 2 bei I. P. Pavlova: kurzfristig telefonisch anfragen oder direkt online buchen. Classic Cut 640 CZK, Bart 420 CZK, VIP Cut 990 CZK.',
      h1: 'Barber Prag 2 ohne Termin & Preise: Herrenschnitt & Bart nahe I. P. Pavlova',
      about: 'Barbershop Prag 2 Preise und Walk-in',
      keyword: ['barber in der nähe ohne termin', 'barber prag preise', 'herrenhaarschnitt prag 2'],
      tldr: () => `Im ICONO STUDIO (Bělehradská 643/77, Prag 2 bei I. P. Pavlova) können Sie Termine online über Setmore buchen oder für spontane Besuche am selben Tag kurz unter ${site.phoneDisplay} freie Stühle prüfen. Classic Cut kostet ${amt('cut-klasicky')}, Premium Cut ${amt('cut-premium')}, VIP Cut ${amt('cut-vip')}, VIP All Inclusive ${amt('cut-vip-all')} und Bartpflege ${amt('vous-uprava')}.`,
      body: () => `
<h2>Barber in Prag 2 ohne Termin – geht das im ICONO STUDIO?</h2>
<p>Wer beruflich oder für ein Wochenende in Prag unterwegs ist, braucht oft noch heute einen sauberen Fade oder eine frische Bartkontur. Im ICONO STUDIO auf der Bělehradská 643/77 in Prag 2 – nur drei Gehminuten von der Metro I. P. Pavlova und unweit vom Náměstí Míru – sehen Sie freie Slots für heute direkt im Setmore-Kalender oder erfragen kurzfristige Walk-in-Plätze telefonisch.</p>
<p>Ein kurzer Anruf unter <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> vor dem Losgehen spart Wartezeit im Stuhl, da zu Stoßzeiten oft alle Plätze vergeben sind. Geöffnet haben wir ${hoursSummary()}.</p>
${barChart('de-barber-prices-chart', 'Barbershop Preise im ICONO STUDIO Prag 2 (CZK)', 'Aktuelle Preisliste für Herrenschnitt, Bartpflege und Extras.', [
  { label: 'Kinder unter 8 Jahren', value: rawVal('cut-deti'), display: amt('cut-deti') },
  { label: 'Bartpflege komplett', value: rawVal('vous-uprava'), display: amt('vous-uprava') },
  { label: 'Schüler bis 18 Jahre', value: rawVal('cut-student'), display: amt('cut-student') },
  { label: 'Classic Cut', value: rawVal('cut-klasicky'), display: amt('cut-klasicky') },
  { label: 'Premium Cut', value: rawVal('cut-premium'), display: amt('cut-premium') },
  { label: 'VIP Cut (Haare + Bart)', value: rawVal('cut-vip'), display: amt('cut-vip') },
  { label: 'VIP All Inclusive', value: rawVal('cut-vip-all'), display: amt('cut-vip-all') },
])}
<h2>Herrenschnitte & Leistungspakete im Überblick</h2>
<p>Jeder <a href="/panske-strihy-praha-2/">Herrenhaarschnitt in Prag 2</a> beginnt mit einer kurzen Abstimmung zu Wirbeln, Übergangshöhe (Low, Mid, High oder Skin Fade) und Styling. Bereits im Classic Cut (${amt('cut-klasicky')}) sind Haarwäsche, präziser Schnitt, Föhnen/Styling sowie Balsam oder Eau de Cologne enthalten.</p>
<p>Mehr Erholung bietet der Premium Cut (${amt('cut-premium')}) mit Kopfmassage. Haare und Bart in einem Termin kombiniert der VIP Cut (${amt('cut-vip')}) oder VIP All Inclusive (${amt('cut-vip-all')}) inklusive Massage. Wer alle zwei Wochen kommt, erhält ${kc(100)} Stammkunden-Rabatt auf alle Cuts.</p>
${table('Herrenschnitt-Varianten und enthaltene Leistungen', ['Paket', 'Preis', 'Leistungsumfang'], [
  ['Classic Cut', amt('cut-klasicky'), 'Haarwäsche, Schnitt, Styling, Balsam/Cologne'],
  ['Premium Cut', amt('cut-premium'), 'Haarwäsche, Schnitt, Massage, Styling, Balsam/Cologne'],
  ['VIP Cut', amt('cut-vip'), 'Haarwäsche, Schnitt, Bart, Styling, Balsam/Cologne'],
  ['VIP All Inclusive', amt('cut-vip-all'), 'Haarwäsche, Schnitt, Bart, Massage, Styling, Balsam/Cologne'],
  ['Schüler bis 18 Jahre', `ab ${amt('cut-student')}`, 'Schnitt, Styling, Balsam/Cologne'],
  ['Kinder unter 8 Jahren', amt('cut-deti'), 'Kinderschnitt'],
])}
${postCallout({
  title: 'Stuhl im Barbershop Prag 2 reservieren',
  text: 'Jetzt Termin in der Bělehradská 643/77 bei I. P. Pavlova sichern – 5,0 ★ (20 Google-Bewertungen).',
  bookLabel: 'Barber online buchen',
  href: '/barbershop-praha-2/',
  linkLabel: 'Barbershop Prag 2',
})}
${fig(site.photos.work[0], 'photos.workA', 'Sauberer Übergang und Platinblond-Styling aus dem Barbershop in Prag 2.')}
<h2>Bartpflege, Konturen & Rasur</h2>
<p>Saubere Wangen- und Halslinien lassen auch zwischen zwei Haarschnitten alles ordentlich wirken. Unsere <a href="/uprava-vousu-praha-2/">Bartpflege in Prag 2</a> kostet ${amt('vous-uprava')} und umfasst das Kürzen mit Maschine und Trimmer, klare Konturen per Shaver oder Rasiermesser sowie pflegenden Balsam.</p>
<p>Reicht ein kurzes Nachkürzen der Länge ohne Rasiermesser, wählen Sie die Variante Nur Timer für ${amt('vous-timer')}. Empfohlen wird ein Rhythmus von zwei bis drei Wochen.</p>
<h2>Herrenkosmetik, Dampf & Kopfmassage</h2>
<p>Trockene Stadtluft und lange Arbeitstage zeigen sich schnell im Gesicht. Unsere <a href="/panska-kosmetika-praha-2/">Herrenkosmetik / VIP-Gesichtswäsche</a> (${amt('pece-kosmetika')}) verbindet Gesichtswäsche und Massage mit Tiefenreinigung, Dampf, Feuchtigkeitsmaske und Abschlusscreme.</p>
<p>Zusätzlich einzeln buchbar sind Haarwäsche mit Styling ab ${amt('pece-myti-od')}, Kopfmassage für ${amt('pece-masaz')} oder eine zusätzliche Haarwäsche für ${amt('pece-myti')}.</p>
<h2>Ohne Sprachbarriere im Stuhl</h2>
<p>Bei uns brauchen Sie kein perfektes Tschechisch: Ein Referenzfoto plus Wunsch nach Übergangshöhe genügt unserem Team völlig. Wir stimmen vor dem ersten Schnittzug klar ab, wie hoch der Übergang an den Schläfen sitzen soll, ob der Nacken natürlich ausläuft oder scharf konturiert wird und wie das Deckhaar im Alltag fällt.</p>
<p>Durch die zentrale Lage auf der Bělehradská 643/77 erreichen Sie den Barbershop schnell mit der Metro Linie C (I. P. Pavlova), Linie A (Náměstí Míru) oder per Straßenbahn direkt vor der Tür. Nagelstudio und Barbershop teilen sich dieselbe Adresse, sodass Paare oder Freunde ihre Termine bequem gleichzeitig legen und ohne unnötige Wartezeit starten können.</p>
<p>Jede Preisstufe gilt verbindlich vor Ort ohne versteckte Trinkgeld- oder Waschzuschläge. Ob schneller Business-Cut vor einem Termin im Zentrum oder Kombination aus Schnitt, Bart und entspannender Kopfmassage am Wochenende – freie Termine buchen Sie jederzeit online über Setmore.</p>
`,
      faq: () => [
        { q: 'Kann ich wirklich spontan ohne Termin vorbeikommen?', a: `Wenn am selben Tag noch Kapazität frei ist, nehmen wir spontane Gäste gern an. Bitte rufen Sie kurz unter ${site.phoneDisplay} an oder buchen in 30 Sekunden den nächsten freien Setmore-Slot.` },
        { q: 'Was kostet ein Skin Fade mit Haarwäsche?', a: `Im Classic Cut für ${amt('cut-klasicky')} sind Haarwäsche, Schnitt/Fade, Styling und Balsam oder Eau de Cologne bereits komplett enthalten.` },
        { q: 'Versteht das Team Englisch oder Deutsch?', a: `Englisch und Tschechisch funktionieren im Studio problemlos – ein Beispielfoto hilft bei jedem Haarschnitt zusätzlich.` },
        { q: 'Wo liegt der Barbershop genau?', a: `In der Bělehradská 643/77 in Prag 2 (Vinohrady), drei Gehminuten von der Metro I. P. Pavlova (Linie C) und nahe Náměstí Míru.` },
      ],
    },
  },
  {
    id: 'lashes-spa-guide',
    category: 'beauty',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['prodluzovani-ras-praha-2', 'oboci-praha-2', 'kosmetika-praha-2', 'head-spa-praha-2'],
    en: {
      slug: 'eyelash-extensions-head-spa-prague',
      crumb: 'Lashes & Head Spa Prague 2',
      teaser: 'Eyelash extensions (Classic, Volume, Mega Volume), lash lift, brows, facials & 5-step Head Spa.',
      title: 'Eyelash Extensions & Head Spa Prague | ICONO',
      description: 'Eyelash extensions & Head Spa in Prague 2 near I. P. Pavlova: Classic 1:1 990 CZK, Volume 2D–5D 1,190 CZK, Mega Volume 1,390 CZK, Head Spa 890 CZK. Book online.',
      h1: 'Eyelash Extensions & Head Spa in Prague 2: Prices, Styles & Guide',
      about: 'Eyelash extensions and Head Spa in Prague 2',
      keyword: ['eyelash extensions prague', 'lash extensions prague 2', 'head spa prague'],
      tldr: () => `At ICONO STUDIO in Prague 2 (Bělehradská 643/77 near I. P. Pavlova), Classic 1:1 lash extensions cost ${amt('ras-klasik', 0)} (refill ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (${amt('ras-volume', 1)} refill), Mega Volume ${amt('ras-mega', 0)} (${amt('ras-mega', 1)} refill), lash lift ${amt('ras-lifting')} and the 5-step Head Spa ritual ${amt('hs')}.`,
      body: () => `
<h2>Eyelash extensions, brows & Head Spa under one roof</h2>
<p>Looking for clean, custom-mapped <a href="/prodluzovani-ras-praha-2/">eyelash extensions in Prague 2</a> or a restorative <a href="/head-spa-praha-2/">Head Spa ritual</a> close to the city centre? ICONO STUDIO sits at Bělehradská 643/77 in Vinohrady, steps from I. P. Pavlova metro. All beauty services publish clear new-set and refill prices in CZK so you know what fits your calendar and budget before arriving.</p>
<p>Rather than pushing heavy one-size-fits-all sets, our beauty corner matches lash weight and curl to natural lash strength and eye shape — and offers lash lift, brow shaping, brow tinting and facials right alongside hair and scalp Head Spa therapy.</p>
${barChart('en-beauty-prices-chart', 'Lash Extensions, Brows, Facial & Head Spa Rates (CZK)', 'New-set, lift, facial and Head Spa prices at ICONO STUDIO Prague 2.', [
  { label: 'Brow shaping', value: rawVal('ob-uprava'), display: amt('ob-uprava') },
  { label: 'Brows + tinting', value: rawVal('ob-barveni'), display: amt('ob-barveni') },
  { label: 'Facial + massage', value: rawVal('kos-oblicej'), display: amt('kos-oblicej') },
  { label: 'Lash lift', value: rawVal('ras-lifting'), display: amt('ras-lifting') },
  { label: 'Head Spa (5 steps)', value: rawVal('hs'), display: amt('hs') },
  { label: 'Classic lashes 1:1', value: rawVal('ras-klasik', 0), display: amt('ras-klasik', 0) },
  { label: 'Volume lashes 2D–5D', value: rawVal('ras-volume', 0), display: amt('ras-volume', 0) },
  { label: 'Mega Volume lashes', value: rawVal('ras-mega', 0), display: amt('ras-mega', 0) },
])}
<h2>Classic 1:1, Volume 2D–5D, Mega Volume & Lash Lift compared</h2>
<p>Which technique suits your natural lashes? Classic 1:1 (${amt('ras-klasik', 0)} new / ${amt('ras-klasik', 1)} refill) places one lightweight extension onto one natural lash for a clean mascara-like effect. Volume 2D–5D (${amt('ras-volume', 0)} new / ${amt('ras-volume', 1)} refill) fans finer fibres onto each lash to bridge small gaps and add soft density.</p>
<p>For bold editorial fullness, choose Mega Volume (${amt('ras-mega', 0)} new / ${amt('ras-mega', 1)} refill), or a custom design effect starting from ${amt('ras-design')}. Prefer zero extensions? Our Lash Lift (${amt('ras-lifting')}) curls and enhances your own natural lashes, while gentle extension removal costs ${amt('ras-odstr')}.</p>
${table('Eyelash extension & lift prices in Prague 2 (CZK)', ['Lash service', 'New set / single', 'Refill (2–4 weeks)'], [
  ['Classic 1:1 lashes', amt('ras-klasik', 0), amt('ras-klasik', 1)],
  ['Volume 2D–5D lashes', amt('ras-volume', 0), amt('ras-volume', 1)],
  ['Mega Volume lashes', amt('ras-mega', 0), amt('ras-mega', 1)],
  ['Design effect lashes', `from ${amt('ras-design')}`, 'Per consultation'],
  ['Lash lift', amt('ras-lifting'), '—'],
  ['Lash extension removal', amt('ras-odstr'), '—'],
])}
${postCallout({
  title: 'Ready to book eyelash extensions or Head Spa?',
  text: 'Reserve at Bělehradská 643/77 (I. P. Pavlova) in under a minute — rated 5.0 ★ (20 Google reviews).',
  bookLabel: 'Book beauty online',
  href: '/head-spa-praha-2/',
  linkLabel: 'Head Spa details',
})}
${fig(site.photos.studio[1], 'photos.studioA', 'Shopfront of ICONO STUDIO on Bělehradská 643/77 in Prague 2.')}
<h2>What happens inside the 5-step Head Spa ritual?</h2>
<p>Scalp fatigue, styling product build-up and mental tension respond poorly to a hurried two-minute shampoo. Our <a href="/head-spa-praha-2/">Head Spa in Prague 2</a> (${amt('hs')}) follows a structured five-step sequence: white-sound therapy, acupressure points on the head, deep scalp exfoliation, Asian hair-wash and scalp massage technique, and blow-drying without heavy styling topped with regenerating hair oil.</p>
<p>It leaves the scalp lighter and calmer while restoring natural shine without weighing hair down — popular as a standalone city-break reset or paired with nails on the same afternoon.</p>
<h2>Brows & facial massage to round off your visit</h2>
<p>Clean framing finishes the face cleanly alongside new lashes. Book <a href="/oboci-praha-2/">brow shaping</a> for ${amt('ob-uprava')}, or tinting with shaping for ${amt('ob-barveni')}. Want calm, hydrated skin too? Our <a href="/kosmetika-praha-2/">facial and massage</a> costs ${amt('kos-oblicej')}.</p>
<h2>Aftercare & refill timing in Prague</h2>
<p>Keep lash extensions dry and away from heavy steam for the first 24 hours, brush daily with a clean spoolie, and avoid oil-based cleansers along the lash line. Because natural lashes shed steadily, scheduling refills every two to four weeks keeps sets uniform without full reapplication.</p>
`,
      faq: () => [
        { q: 'How much do eyelash extensions cost in Prague 2?', a: `Classic 1:1 costs ${amt('ras-klasik', 0)} (refill ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (refill ${amt('ras-volume', 1)}), and Mega Volume ${amt('ras-mega', 0)} (refill ${amt('ras-mega', 1)}).` },
        { q: 'What is included in Head Spa at ICONO STUDIO?', a: `Head Spa (${amt('hs')}) includes 5 steps: white-sound therapy, scalp acupressure points, scalp exfoliation, Asian hair wash & massage, and blow-drying with regenerating oil.` },
        { q: 'How long do lash extensions stay neat before a refill?', a: `Typically 2 to 4 weeks depending on your natural lash cycle and gentle oil-free cleansing.` },
        { q: 'Can I book Head Spa or lashes together with manicure?', a: `Yes — both areas operate inside ICONO STUDIO at Bělehradská 643/77, so you can book back-to-back online via Setmore.` },
      ],
    },
    de: {
      slug: 'wimpern-head-spa-prag-preise',
      crumb: 'Wimpern & Head Spa Prag',
      teaser: 'Wimpernverlängerung (1:1, Volume, Mega), Wimpernlifting, Augenbrauen & 5-Schritte Head Spa.',
      title: 'Wimpernverlängerung & Head Spa Prag | ICONO',
      description: 'Wimpernverlängerung & Head Spa Prag 2 nahe I. P. Pavlova: Klassik 990 CZK, Volume 1.190 CZK, Wimpernlifting 800 CZK, Head Spa 890 CZK. Online buchen.',
      h1: 'Wimpernverlängerung & Head Spa in Prag 2: Preise, Methoden & Ablauf',
      about: 'Wimpernverlängerung und Head Spa in Prag 2',
      keyword: ['wimpernverlängerung prag', 'head spa prag', 'wimpernlifting prag 2'],
      tldr: () => `Im ICONO STUDIO Prag 2 (Bělehradská 643/77 bei I. P. Pavlova) kosten klassische 1:1-Wimpern ${amt('ras-klasik', 0)} (Auffüllen ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (${amt('ras-volume', 1)}), Mega Volume ${amt('ras-mega', 0)} (${amt('ras-mega', 1)}), Wimpernlifting ${amt('ras-lifting')} und das 5-Schritte Head Spa Ritual ${amt('hs')}.`,
      body: () => `
<h2>Wimpernverlängerung, Augenbrauen & Head Spa an einer Adresse</h2>
<p>Wer in Prag eine präzise <a href="/prodluzovani-ras-praha-2/">Wimpernverlängerung in Prag 2</a> oder ein tiefenentspannendes <a href="/head-spa-praha-2/">Head Spa Ritual</a> im Zentrum sucht, findet beides im ICONO STUDIO auf der Bělehradská 643/77 (Vinohrady) – nur wenige Schritte von der Metro I. P. Pavlova entfernt. Alle Preise stehen vorab klar in CZK fest.</p>
<p>Statt starrer Einheitsfächer stimmt unsere Beauty-Abteilung Biegung, Länge und Stärke auf Ihre Naturwimpern ab. Parallel lassen sich Wimpernlifting, Augenbrauenpflege, Gesichtsbehandlung und asiatische Kopfhautpflege kombinieren.</p>
${barChart('de-beauty-prices-chart', 'Wimpern, Augenbrauen, Kosmetik & Head Spa Preise (CZK)', 'Offizielle Preise für Neuset, Lifting, Kosmetik und Head Spa im ICONO STUDIO.', [
  { label: 'Augenbrauen formen', value: rawVal('ob-uprava'), display: amt('ob-uprava') },
  { label: 'Brauen + Färben', value: rawVal('ob-barveni'), display: amt('ob-barveni') },
  { label: 'Gesichtspflege + Massage', value: rawVal('kos-oblicej'), display: amt('kos-oblicej') },
  { label: 'Wimpernlifting', value: rawVal('ras-lifting'), display: amt('ras-lifting') },
  { label: 'Head Spa (5 Schritte)', value: rawVal('hs'), display: amt('hs') },
  { label: 'Klassische Wimpern 1:1', value: rawVal('ras-klasik', 0), display: amt('ras-klasik', 0) },
  { label: 'Volume Wimpern 2D–5D', value: rawVal('ras-volume', 0), display: amt('ras-volume', 0) },
  { label: 'Mega Volume Wimpern', value: rawVal('ras-mega', 0), display: amt('ras-mega', 0) },
])}
<h2>1:1-Technik, Volume 2D–5D, Mega Volume & Lifting im Vergleich</h2>
<p>Bei der klassischen 1:1-Technik (${amt('ras-klasik', 0)} neu / ${amt('ras-klasik', 1)} Auffüllen) wird genau eine leichte Extension auf eine Naturwimper appliziert – ideal für einen sauberen Mascara-Effekt. Volume 2D–5D (${amt('ras-volume', 0)} neu / ${amt('ras-volume', 1)} Auffüllen) füllt feine Lücken mit weichen Fächern.</p>
<p>Für maximale Fülle sorgen Mega Volume (${amt('ras-mega', 0)} neu / ${amt('ras-mega', 1)} Auffüllen) oder ein individueller Design-Effekt ab ${amt('ras-design')}. Wer ganz ohne Extensions auskommen möchte, wählt das Wimpernlifting für ${amt('ras-lifting')}. Das Entfernen bestehender Extensions kostet ${amt('ras-odstr')}.</p>
${table('Preise für Wimpernverlängerung & Wimpernlifting (CZK)', ['Behandlung', 'Neuset / Einzeln', 'Auffüllen (2–4 Wochen)'], [
  ['Klassische Wimpern 1:1', amt('ras-klasik', 0), amt('ras-klasik', 1)],
  ['Volume Wimpern 2D–5D', amt('ras-volume', 0), amt('ras-volume', 1)],
  ['Mega Volume Wimpern', amt('ras-mega', 0), amt('ras-mega', 1)],
  ['Design-Effekt Wimpern', `ab ${amt('ras-design')}`, 'Nach Absprache'],
  ['Wimpernlifting', amt('ras-lifting'), '—'],
  ['Entfernen von Extensions', amt('ras-odstr'), '—'],
])}
${postCallout({
  title: 'Wimpern oder Head Spa in Prag 2 online buchen',
  text: 'Direkt bei I. P. Pavlova (Bělehradská 643/77) reservieren – 5,0 ★ bei 20 Google-Bewertungen.',
  bookLabel: 'Termin online buchen',
  href: '/head-spa-praha-2/',
  linkLabel: 'Head Spa Prag 2',
})}
${fig(site.photos.studio[1], 'photos.studioA', 'Außenansicht des ICONO STUDIO in der Bělehradská 643/77, Prag 2.')}
<h2>Wie läuft das 5-Schritte Head Spa Ritual ab?</h2>
<p>Müde Kopfhaut, Styling-Rückstände und Stress verschwinden nicht mit einer schnellen Wäsche. Unser <a href="/head-spa-praha-2/">Head Spa in Prag 2</a> (${amt('hs')}) folgt einem klaren Ablauf in fünf Schritten: Therapie mit Weißem Rauschen, Stimulation der Akupressurpunkte am Kopf, Kopfhaut-Peeling, asiatische Wasch- und Massagetechnik sowie Föhnen (ohne schweres Styling) mit pflegendem Regenerationsöl.</p>
<p>Das Ergebnis ist eine spürbar erleichterte Kopfhaut und glänzendes Haar ohne Beschweren – beliebt als Auszeit zwischendurch oder nach einem Besuch im Nagelstudio. Viele Gäste buchen Head Spa gezielt am Ankunftstag nach einer längeren Fahrt oder nach intensiven Tagen in der Innenstadt.</p>
<h2>Augenbrauen & Gesichtspflege passend dazu</h2>
<p>Harmonie für die Augenpartie schaffen <a href="/oboci-praha-2/">Augenbrauen formen</a> (${amt('ob-uprava')}) sowie Färben mit Formen (${amt('ob-barveni')}). Für frische, hydratisierte Haut buchen Sie zusätzlich unsere <a href="/kosmetika-praha-2/">Gesichtspflege mit Massage</a> (${amt('kos-oblicej')}). Alle Behandlungen lassen sich im selben Haus auf der Bělehradská 643/77 bequem hintereinander planen.</p>
<h2>Pflegehinweise, Entfernung & richtiger Auffüll-Rhythmus</h2>
<p>Schützen Sie frische Wimpernextensions in den ersten 24 Stunden vor Dampf und Wasser, bürsten Sie täglich mit einem sauberen Bürstchen und meiden Sie ölhaltige Reiniger am Lidrand. Ein Auffüllen alle zwei bis vier Wochen hält die Linie gleichmäßig voll, weil jede Extension gemeinsam mit dem natürlichen Wimpernzyklus ausfällt.</p>
<p>Wenn Sie von Naturwimpern auf Extensions umsteigen oder bestehende Fächer komplett entfernen möchten, übernehmen wir das schonende Lösen im Studio (${amt('ras-odstr')}). So vermeiden Sie Zug an der Haarwurzel. Freie Slots sehen Sie rund um die Uhr im Online-Kalender über Setmore oder auf Anfrage unter ${site.phoneDisplay}.</p>
<p>Die Anfahrt ist unkompliziert: Das ICONO STUDIO liegt nur drei Gehminuten von der Metro I. P. Pavlova (Linie C) sowie unweit vom Náměstí Míru in Prag 2 entfernt – geöffnet ${hoursSummary()}.</p>
`,
      faq: () => [
        { q: 'Was kostet eine Wimpernverlängerung in Prag 2?', a: `Klassische 1:1-Wimpern kosten ${amt('ras-klasik', 0)} (Auffüllen ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (Auffüllen ${amt('ras-volume', 1)}) und Mega Volume ${amt('ras-mega', 0)} (Auffüllen ${amt('ras-mega', 1)}).` },
        { q: 'Was gehört zum Head Spa bei ICONO STUDIO?', a: `Das Head Spa (${amt('hs')}) umfasst fünf feste Schritte: Weißes Rauschen, Akupressurpunkte, Kopfhaut-Peeling, asiatische Haarwäsche mit Massage sowie Föhnen mit Regenerationsöl.` },
        { q: 'Wie oft sollten Wimpern aufgefüllt werden?', a: `Je nach eigenem Wimpernzyklus alle zwei bis vier Wochen.` },
        { q: 'Lassen sich Head Spa und Nägel kombinieren?', a: `Ja, alle Bereiche befinden sich gemeinsam im ICONO STUDIO auf der Bělehradská 643/77 und sind einzeln hintereinander buchbar.` },
      ],
    },
  },
  ...nailCareGuides,
];

const guidesForLang = (lang) => guidePairs.map((pair) => ({ pair, ...pair[lang], lang, url: `${guidesIndexPath(lang)}${pair[lang].slug}/` }));

export const guidesFor = (serviceSlug, lang = getLang()) => (lang === 'en' || lang === 'de'
  ? guidesForLang(lang).filter((g) => g.pair.services.includes(serviceSlug))
  : []);

export const allGuides = () => [...guidesForLang('en'), ...guidesForLang('de')];

export function guidesBlock(list, { tone = 'light', heading, eyebrow, id = 'guides' } = {}) {
  if (!list || !list.length) return '';
  const lang = list[0].lang;
  const idxUrl = guidesIndexPath(lang);
  const allText = lang === 'de' ? 'Alle Ratgeber' : 'All guides';
  const defaultEyebrow = lang === 'de' ? 'Ratgeber' : 'Guides';
  const defaultHeading = lang === 'de' ? 'Preise & Tipps im Detail' : 'Practical guides & prices';
  return `
  <section class="section section--${tone}" id="${id}">
    <div class="wrap">
      <div class="section-head" data-reveal><div><p class="eyebrow">${esc(eyebrow || defaultEyebrow)}</p><h2>${esc(heading || defaultHeading)}</h2></div><a class="text-link" href="${idxUrl}">${esc(allText)}</a></div>
      <div class="post-cards">${list.map((g) => `<a class="post-card" href="${g.url}"><strong>${esc(g.crumb)}</strong><span>${esc(g.teaser)}</span></a>`).join('')}</div>
    </div>
  </section>`;
}

const SERVICE_NAMES = {
  en: {
    'manikura-praha-2': 'Manicure Prague 2', 'gelove-akrylove-nehty-praha-2': 'Gel & Acrylic Nails', 'pedikura-praha-2': 'Pedicure & Footlogix',
    'prodluzovani-ras-praha-2': 'Eyelash Extensions', 'oboci-praha-2': 'Brows', 'kosmetika-praha-2': 'Facials', 'head-spa-praha-2': 'Head Spa',
    'panske-strihy-praha-2': 'Men’s Haircut', 'uprava-vousu-praha-2': 'Beard Trim', 'panska-kosmetika-praha-2': 'Men’s Skincare',
  },
  de: {
    'manikura-praha-2': 'Maniküre Prag 2', 'gelove-akrylove-nehty-praha-2': 'Gel- & Acrylnägel', 'pedikura-praha-2': 'Pediküre & Footlogix',
    'prodluzovani-ras-praha-2': 'Wimpernverlängerung', 'oboci-praha-2': 'Augenbrauen', 'kosmetika-praha-2': 'Kosmetik', 'head-spa-praha-2': 'Head Spa',
    'panske-strihy-praha-2': 'Herrenhaarschnitt', 'uprava-vousu-praha-2': 'Bartpflege', 'panska-kosmetika-praha-2': 'Herrenkosmetik',
  },
};

export const guideAlternates = (pair) => ({
  items: [
    { hreflang: 'en', href: `${guidesIndexPath('en')}${pair.en.slug}/` },
    { hreflang: 'de', href: `${guidesIndexPath('de')}${pair.de.slug}/` },
    { hreflang: 'cs', href: pair.csSlug ? `/blog/${pair.csSlug}/` : '/blog/' },
  ],
  xDefault: pair.csSlug ? `/blog/${pair.csSlug}/` : `${guidesIndexPath('en')}${pair.en.slug}/`,
});

export function articleAlternates(slug) {
  const pair = guidePairs.find((guide) => guide.csSlug === slug);
  return pair ? guideAlternates(pair) : null;
}

const indexAlternates = () => ({
  items: [
    { hreflang: 'cs', href: '/blog/' },
    { hreflang: 'en', href: '/en/guides/' },
    { hreflang: 'de', href: '/de/ratgeber/' },
  ],
  xDefault: '/blog/',
});

const textWords = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

const guideSchema = (g, pair, lang) => (abs) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${abs(g.url)}#article`,
  headline: g.h1,
  description: g.description,
  url: abs(g.url),
  mainEntityOfPage: { '@type': 'WebPage', '@id': abs(g.url) },
  datePublished: pair.published,
  dateModified: pair.modified,
  inLanguage: LANG_META[lang].htmlLang,
  keywords: g.keyword.join(', '),
  wordCount: textWords(g.body()),
  author: { '@type': 'Organization', name: NAME, '@id': abs('/#business') },
  publisher: { '@id': abs('/#business') },
  image: abs(g.image || '/images/og-image.png'),
  about: { '@type': 'Thing', name: g.about },
  mentions: pair.services.map((s) => ({
    '@type': 'Service', name: SERVICE_NAMES[lang][s] || s, url: abs(lp(`/${s}/`)), provider: { '@id': abs('/#business') },
  })),
  ...(g.sources?.length ? { citation: g.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })) } : {}),
  isPartOf: { '@type': 'Blog', '@id': abs(`${guidesIndexPath(lang)}#blog`), name: indexMeta[lang].title, url: abs(guidesIndexPath(lang)) },
});

export function guidesIndex() {
  const lang = getLang();
  const m = indexMeta[lang] || indexMeta.en;
  const list = guidesForLang(lang);
  const trail = [{ name: m.crumb, href: m.path }];
  const faqItems = lang === 'de'
    ? [
      { q: 'Wie aktuell sind die Preise in den Ratgebern?', a: 'Alle Preise stammen direkt aus der aktuellen Studio-Preisliste in CZK und stimmen mit der Online-Buchung vor Ort überein.' },
      { q: 'Kann ich alle Leistungen direkt online buchen?', a: `Ja, über den Button gelangen Sie direkt zu unserem Setmore-Kalender oder Sie rufen kurz unter ${site.phoneDisplay} an.` },
    ]
    : [
      { q: 'Are all CZK prices in these guides up to date?', a: 'Every figure matches the live ICONO STUDIO price list and is verified against our Czech, English and German booking options.' },
      { q: 'Can I book online without Czech language skills?', a: `Yes — our Setmore calendar and studio team on Bělehradská 643/77 work smoothly in English, or call ${site.phoneDisplay}.` },
    ];
  const introBlock = lang === 'de'
    ? `<h2>Warum diese Ratgeber helfen</h2>
<p>Viele internationale Gäste und Expats in Prag 2 vergleichen vor dem ersten Besuch zwei Dinge: verlässliche Endpreise in tschechischen Kronen und wie schnell ein Termin nahe I. P. Pavlova verfügbar ist. Deshalb bündeln unsere deutschsprachigen Ratgeber alle Grundpreise, Varianten wie Gellak versus CND Shellac, Unterschiede zwischen klassischer Pediküre und Footlogix sowie Paketpreise für Herrenschnitt, Bartpflege, Wimpernverlängerung und Head Spa.</p>
<p>Jeder Artikel verlinkt direkt auf die passenden Leistungsseiten mit vollständiger Preisliste sowie zu unseren häufigen Fragen und zur Online-Reservierung bei Setmore – so gelangen Sie ohne Umwege zum richtigen Termin.</p>`
    : `<h2>How to use these Prague 2 studio guides</h2>
<p>International visitors and Prague expats usually want two things before booking a salon in Vinohrady: honest prices in Czech crowns with no surprise add-ons, and a clear explanation of options such as CND Shellac versus Gellak, Footlogix pedicure, lash volumes, or walk-in availability at the barbershop.</p>
<p>These guides summarise verified studio rates from our Bělehradská 643/77 price list, compare sister services side by side with visual charts, and connect straight to online Setmore booking so you can reserve in seconds.</p>`;
  const body = `
  <section class="page-hero page-hero--post">
    <div class="wrap">
      ${breadcrumbs(trail)}
      <p class="eyebrow" data-hero>${esc(m.eyebrow)}</p>
      <h1 data-hero>${esc(m.h1)}</h1>
      <p class="lead" data-hero>${esc(m.lead)}</p>
      <div class="btn-row" data-hero>${btnBook()}${btnCall()}</div>
    </div>
  </section>
  <section class="section section--light">
    <div class="wrap">
      <div class="post-cards post-cards--lg">${list.map((g) => `<a class="post-card" href="${g.url}"><strong>${esc(g.h1)}</strong><span>${esc(g.teaser)}</span><small>${dateFmt(g.pair.published, lang)}</small></a>`).join('')}</div>
    </div>
  </section>
  <section class="section section--white post">
    <div class="wrap post-wrap">
      <div class="post-body">${introBlock}</div>
    </div>
  </section>
  <section class="section section--light">
    <div class="wrap">
      <p class="eyebrow">${esc(m.servicesEyebrow)}</p>
      <h2>${esc(m.servicesHeading)}</h2>
      <div class="link-cloud">${Object.entries(SERVICE_NAMES[lang]).map(([slug, label]) => `<a href="/${slug}/">${esc(label)}</a>`).join('')}<a href="/cenik/">${esc(m.allLabel)}</a><a href="/caste-dotazy/">${esc(m.faqLabel)}</a><a href="/blog/" hreflang="cs" lang="cs">${esc(m.csBlogLabel)}</a></div>
    </div>
  </section>
  ${faqSection(faqItems, { tone: 'white' })}
  ${finalCta()}`;
  return layout({
    title: m.title, description: m.description, path: m.path, body,
    selfCanonical: true, alternatesOverride: indexAlternates(),
    pageType: 'blog_index',
    schema: [(abs) => breadcrumbSchema(trail, abs), (abs) => ({
      '@context': 'https://schema.org', '@type': 'Blog', '@id': `${abs(m.path)}#blog`, name: m.h1, url: abs(m.path), inLanguage: LANG_META[lang].htmlLang, publisher: { '@id': abs('/#business') },
    })],
  });
}

export function guidePage(pair, lang) {
  const g = { pair, ...pair[lang], lang, url: `${guidesIndexPath(lang)}${pair[lang].slug}/` };
  const m = indexMeta[lang];
  const other = guidesForLang(lang).filter((x) => x.slug !== g.slug);
  const trail = [{ name: m.crumb, href: m.path }, { name: g.crumb, href: g.url }];
  const tldrTitle = lang === 'de' ? 'Kurzfassung' : 'Quick summary';
  const pubLabel = lang === 'de' ? 'aktualisiert' : 'updated';
  const moreLabel = lang === 'de' ? 'Weitere Ratgeber' : 'More guides';
  const svcLabel = lang === 'de' ? 'Passende Leistungen & Preise' : 'Related services & prices';
  const faqLabel = lang === 'de' ? 'Häufige Fragen' : 'FAQ';
  const allLabel = lang === 'de' ? 'Alle Ratgeber' : 'All guides';
  const noteText = lang === 'de'
    ? `Alle Preise und Leistungsbeschreibungen basieren auf der aktuellen Preisliste des ${NAME}.`
    : `All prices and service details are taken directly from the current ${NAME} price list.`;
  const body = `
  <section class="page-hero page-hero--post">
    <div class="wrap">
      ${breadcrumbs(trail)}
      <p class="eyebrow" data-hero>${esc(m.crumb)} · ${NAME}</p>
      <h1 data-hero>${esc(g.h1)}</h1>
      <p class="post-meta" data-hero>${NAME} · <time datetime="${pair.published}">${dateFmt(pair.published, lang)}</time> · ${pubLabel} <time datetime="${pair.modified}">${dateFmt(pair.modified, lang)}</time></p>
    </div>
  </section>
  <article class="section section--light post">
    <div class="wrap post-wrap">
      <aside class="post-tldr" aria-label="${esc(tldrTitle)}"><p class="eyebrow">${esc(tldrTitle)}</p><p>${g.tldr()}</p></aside>
      <div class="post-body">${g.body()}</div>
      <div class="btn-row post-cta">${btnBook(undefined, '', 'post')}${btnCall(undefined, '', 'post')}</div>${g.sources?.length ? `
      <div class="post-sources"><p class="eyebrow">${lang === 'de' ? 'Quellen' : 'Sources'}</p><ul>${g.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.label)}</a></li>`).join('')}</ul></div>` : ''}
      <p class="post-source">${esc(noteText)}</p>
    </div>
  </article>
  ${faqSection(g.faq(), { tone: 'white' })}
  <section class="section section--light">
    <div class="wrap">
      <p class="eyebrow">${esc(moreLabel)}</p>
      <div class="post-cards">${other.map((o) => `<a class="post-card" href="${o.url}"><strong>${esc(o.crumb)}</strong><span>${esc(o.teaser)}</span></a>`).join('')}</div>
      <p class="eyebrow post-related-label">${esc(svcLabel)}</p>
      <div class="link-cloud">${pair.services.map((s) => `<a href="/${s}/">${esc(SERVICE_NAMES[lang][s] || s)}</a>`).join('')}<a href="/cenik/">${esc(m.allLabel)}</a><a href="/caste-dotazy/">${esc(faqLabel)}</a><a href="${m.path}">${esc(allLabel)}</a></div>
    </div>
  </section>
  ${finalCta()}`;
  return layout({
    title: g.title, description: g.description, path: g.url, body,
    selfCanonical: true, ogType: 'article', alternatesOverride: guideAlternates(pair),
    pageType: 'guide', articleSlug: g.slug, articleCategory: pair.category,
    schema: [(abs) => breadcrumbSchema(trail, abs), guideSchema(g, pair, lang)],
  });
}
