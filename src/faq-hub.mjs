// Multilingual FAQ Hub: /caste-dotazy/ (cs), /en/faq/ (en), /de/faq/ (de)
// Every amount is read dynamically from data.mjs via itemById() and kc() so currency & prices stay synced.
import { site, itemById, kc } from './data.mjs';
import {
  breadcrumbs, breadcrumbSchema, faqSection, finalCta, layout, esc, btnBook, btnCall, hoursSummary,
} from './layout.mjs';
import { getLang, t, pathFor, LANG_META } from './i18n/index.mjs';
import { NAME, PUBLISHED_3, dateCs } from './blog-kit.mjs';

const amt = (id, variantIdx) => {
  const it = itemById(id);
  return kc(variantIdx === undefined ? it.price : it.variants[variantIdx].price);
};

const csContent = () => ({
  crumb: 'Časté dotazy',
  eyebrow: `FAQ · ${NAME}`,
  h1: 'Časté dotazy: nehty, pedikúra, řasy a barber v Praze 2',
  lead: `Rychlé odpovědi na to, na co se lidé ptají nejčastěji: ceny, doplnění nehtů, sundání gel laku, Footlogix, Head Spa nebo pánský střih. Ceny jsou z ceníku platného k ${dateCs(PUBLISHED_3)}.`,
  chipsAria: 'Rychlá navigace v častých dotazech',
  title: `Časté dotazy: nehty, pedikúra a barber | ${NAME}`,
  description: 'Časté dotazy k nehtům, pedikúře, řasám, Head Spa a pánskému střihu v Praze 2: ceny, doplnění, sundání gel laku, objednání a otevírací doba. ICONO STUDIO.',
  schemaName: 'Časté dotazy ICONO STUDIO',
  groups: [
    {
      id: 'objednani', title: 'Objednání a návštěva', h2: 'Objednání, adresa a otevírací doba',
      items: [
        { q: 'Jak se mohu objednat?', a: `Termín si můžete <a href="${site.booking.page}" target="_blank" rel="noopener" data-track="click_book">rezervovat online</a>, nebo nám zavolejte na <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a>. U každé služby na webu najdete odkaz rovnou na její rezervaci.` },
        { q: 'Jaká je otevírací doba?', a: `${hoursSummary()}. V neděli je zavřeno, případně podle rezervace – zavolejte nám a domluvíme se.` },
        { q: 'Kde najdu barbera a nail salon u I. P. Pavlova?', a: `ICONO STUDIO je na adrese ${site.street}, ${site.postalCode} ${t('city')} – ${site.district}, u metra I. P. Pavlova a v okolí náměstí Míru. Více na stránce <a href="/kontakt/">Kontakt</a>.` },
        { q: 'Mohu přijít bez objednání?', a: 'Doporučujeme rezervaci předem. Pokud potřebujete termín ze dne na den, zavolejte nám a zeptejte se, jestli je volný čas.' },
        { q: 'Kde najdu kompletní ceník?', a: 'Všechny služby a ceny jsou na stránce <a href="/cenik/">Ceník</a>. Ceny jsou v korunách.' },
      ],
    },
    {
      id: 'nehty', title: 'Nehty a manikúra', h2: 'Nehty: manikúra, gelové a akrylové nehty',
      items: [
        { q: 'Kolik stojí gelové nehty v Praze 2?', a: `Nové gelové nebo akrylové nehty s barvou stojí ${amt('mod-nove')}, doplnění ${amt('mod-dopl')} a Gel X ${amt('mod-gelx')}. Zdobení a odstranění se platí zvlášť. Rozpis v článku <a href="/blog/kolik-stoji-gelove-nehty-praha/">kolik stojí gelové nehty</a>.` },
        { q: 'Kolik stojí manikúra?', a: `Klasická manikúra ${amt('man-classic')}, s Gellakem ${amt('man-gellak')}, s CND Shellac ${amt('man-cnd')}. Balíčky s hand spa ${amt('man-pk-classic')}, ${amt('man-pk-gellak')} a ${amt('man-pk-cnd')}. Více v článku <a href="/blog/manikura-cena-praha-2/">manikúra: cena</a>.` },
        { q: 'Jaký je rozdíl mezi gel lakem a gelovými nehty?', a: `Gel lak (Gellak ${amt('man-gellak')}, CND Shellac ${amt('man-cnd')}) pouze obarví váš přírodní nehet, zatímco modelace gelových nehtů (${amt('mod-nove')}) nehet prodlouží a zpevní. Podrobně v článku <a href="/blog/gel-lak-vs-gelove-nehty/">gel lak nebo gelové nehty</a>.` },
        { q: 'Jak často se doplňují umělé nehty?', a: `Obvykle po dvou až čtyřech týdnech, podle růstu nehtů. Včasné doplnění (${amt('mod-dopl')}) zachová tvar a snižuje riziko zlomení. Více v článku <a href="/blog/pece-o-nehty-po-sundani-gelu/">péče po sundání a doplnění</a>.` },
        { q: 'Jaký je rozdíl mezi gelem a akrylem?', a: 'Gel je pružnější a vytvrzuje se v lampě, akryl je tvrdší a tvrdne na vzduchu. Oba dají nehtu délku a tvar. Srovnání najdete v článku <a href="/blog/gel-nebo-akryl-gel-x/">gel nebo akryl</a>.' },
        { q: 'Co je Gel X?', a: `Prodloužení pomocí předtvarovaných měkkých gelových tipů, které působí lehce a přirozeně. Stojí ${amt('mod-gelx')}.` },
        { q: 'Jaký je rozdíl mezi Shellac a Gellak?', a: 'Shellac je tenký, snadno se odmočí a vydrží přibližně od 10 dnů do 3 týdnů. Gellak je tvrdší, obvykle vydrží déle a často vyžaduje brusku. Více v článku <a href="/blog/shellac-vs-gellak/">Shellac vs. Gellak</a>.' },
        { q: 'Kolik stojí sundání gelových nehtů?', a: `Odstranění umělých nehtů ${amt('ost-odstr-umele')}, gel laku Shellac ${amt('ost-odstr-lak', 0)}, Gellaku ${amt('ost-odstr-lak', 1)}. Podrobně v článku <a href="/blog/sundani-gelovych-nehtu/">sundání gelových nehtů</a>.` },
        { q: 'Mohu si nehty sundat doma?', a: `Nedoporučujeme to. Nehty ani gel lak neodlupujte a nestrhávejte, poškodíte přirozený nehet. Jak o ně pečovat shrnuje článek <a href="/blog/pece-o-nehty-po-sundani-gelu/">péče o nehty po sundání gelových nehtů</a>.` },
      ],
    },
    {
      id: 'pedikura', title: 'Pedikúra', h2: 'Pedikúra a Footlogix',
      items: [
        { q: 'Kolik stojí pedikúra v Praze 2?', a: `Klasická pedikúra ${amt('ped-classic')}, s CND Shellac nebo Gellakem ${amt('ped-lakem')}. Medicinální pedikúra Footlogix od ${amt('ped-med-classic')}. Více na stránce <a href="/pedikura-praha-2/">Pedikúra</a> a v článku <a href="/blog/pedikura-cena-praha-2/">pedikúra: cena</a>.` },
        { q: 'Co je pedikúra Footlogix?', a: 'Pedikúra s profesionální kosmetikou Footlogix pro suchou a namáhanou pokožku, ztvrdlá místa a popraskané paty. Není to lékařské ošetření. Víc v článku <a href="/blog/pedikura-footlogix-vs-klasicka/">pedikúra Footlogix</a>.' },
        { q: 'Jak často chodit na pedikúru?', a: 'Obvykle jednou za čtyři až šest týdnů, podle růstu nehtů a zátěže nohou.' },
        { q: 'Mohu na pedikúru s cukrovkou nebo plísní nehtů?', a: 'Nejdřív se poraďte s lékařem a před návštěvou nás o zdravotním stavu informujte. Pedikúra ve studiu je kosmetická péče a lékařské ošetření nenahrazuje.' },
      ],
    },
    {
      id: 'rasy-spa', title: 'Řasy, obočí, Head Spa', h2: 'Řasy, obočí a Head Spa',
      items: [
        { q: 'Kolik stojí prodlužování řas?', a: `Klasické řasy 1:1 stojí ${amt('ras-klasik', 0)}, Volume 2D–5D ${amt('ras-volume', 0)}, Mega Volume ${amt('ras-mega', 0)}. Doplnění od ${amt('ras-klasik', 1)}. Více v článku <a href="/blog/prodluzovani-ras-klasika-volume/">prodlužování řas</a>.` },
        { q: 'Jak dlouho prodloužené řasy vydrží?', a: 'Doplňují se obvykle po dvou až čtyřech týdnech, protože umělé řasy vypadávají společně s přirozenými. Doba se liší člověk od člověka.' },
        { q: 'Čím se liší klasické a Volume řasy?', a: 'Klasické mají jednu umělou řasu na jednu přirozenou, Volume vějířek z více tenkých řas. Výsledek je hustší a výraznější.' },
        { q: 'Co je Head Spa a kolik stojí?', a: `Relaxační péče o pokožku hlavy o pěti krocích (bílý zvuk, akupunkturní body, exfoliace, asijské mytí s masáží, foukání s olejem). Stojí ${amt('hs')}. Více v článku <a href="/blog/head-spa-co-to-je/">Head Spa: co to je</a>.` },
        { q: 'Kolik stojí úprava a barvení obočí?', a: `Úprava obočí stojí ${amt('ob-uprava')}, barvení s úpravou ${amt('ob-barveni')}. Péče o obličej s masáží ${amt('kos-oblicej')}. Více na stránkách <a href="/oboci-praha-2/">Obočí</a> a <a href="/kosmetika-praha-2/">Kosmetika</a>.` },
      ],
    },
    {
      id: 'barber', title: 'Barber', h2: 'Barber: střih, vousy a péče',
      items: [
        { q: 'Kolik stojí pánský střih v Praze 2?', a: `Klasický Cut ${amt('cut-klasicky')}, Premium Cut ${amt('cut-premium')}, VIP Cut ${amt('cut-vip')}, VIP All Inclusive ${amt('cut-vip-all')}. Studentský cut do 18 let od ${amt('cut-student')}, děti do 8 let ${amt('cut-deti')}. Více v článku <a href="/blog/pansky-strih-praha-2-cena/">pánský střih Praha 2: ceny</a>.` },
        { q: 'Co je v ceně VIP Cutu?', a: 'Mytí hlavy, střih, úprava vousů, styling a balzám nebo kolínská. Masáž je až ve VIP All Inclusive.' },
        { q: 'Jak často chodit na střih?', a: 'Podle délky vlasů obvykle po třech až čtyřech týdnech. Kratší střihy s přechody je dobré osvěžovat o něco častěji.' },
        { q: 'Kolik stojí úprava vousů a jak často na ni chodit?', a: `Úprava vousů stojí ${amt('vous-uprava')}, samostatný Timer ${amt('vous-timer')}. Obvykle se chodí jednou za dva až tři týdny. Více v článku <a href="/blog/uprava-vousu-jak-casto/">úprava vousů</a>.` },
        { q: 'Je sleva pro studenty nebo stálé zákazníky?', a: `Studentský cut do 18 let začíná na ${amt('cut-student')}. Kdo chodí každé dva týdny, má na všechny cuty slevu ${kc(100)}. Podrobnosti upřesníme na místě.` },
        { q: 'Barbershop, nebo kadeřnictví?', a: 'Barbershop se zaměřuje na pánské střihy, přechody a vousy. Barvení vlasů v nabídce nemáme. Rozdíl vysvětluje článek <a href="/blog/barbershop-nebo-kadernictvi/">barbershop nebo kadeřnictví</a>.' },
      ],
    },
  ],
});

const enContent = () => ({
  crumb: 'FAQ',
  eyebrow: `FAQ · ${NAME}`,
  h1: 'FAQ: Nail Salon, Pedicure, Lashes & Barber in Prague 2',
  lead: 'Quick answers about prices in CZK, walk-in availability, gel nails vs. Gellak/Shellac, Footlogix pedicure, eyelash extensions, Head Spa and men’s haircuts near I. P. Pavlova.',
  chipsAria: 'Quick FAQ navigation',
  title: `FAQ: Nail Salon, Lashes & Barber Prague 2 | ${NAME}`,
  description: 'Frequently asked questions at ICONO STUDIO Prague 2 near I. P. Pavlova: prices in CZK, walk-in appointments, gel nails, Shellac, Footlogix, lashes & barber.',
  schemaName: 'ICONO STUDIO FAQ',
  groups: [
    {
      id: 'booking', title: 'Booking & Visit', h2: 'Booking, Walk-ins, Location & Opening Hours',
      items: [
        { q: 'How do I book an appointment?', a: `You can <a href="${site.booking.page}" target="_blank" rel="noopener" data-track="click_book">book online via Setmore</a> in under a minute, or call <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a>. Every service page also links straight to that exact service in the booking calendar.` },
        { q: 'Do you accept walk-ins near I. P. Pavlova?', a: `We recommend booking online in advance to guarantee your slot. If you are looking for a same-day or walk-in appointment in Prague 2, call <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> first so we can confirm free capacity right away.` },
        { q: 'What are your opening hours?', a: `${hoursSummary()}. On Sundays we are closed, or open by prior appointment.` },
        { q: 'Where is ICONO STUDIO located?', a: `We are at ${site.street}, ${site.postalCode} ${t('city')} – ${site.district} (Vinohrady), a few minutes on foot from I. P. Pavlova metro (Line C) and Náměstí Míru (Line A). See the map on our <a href="/kontakt/">Contact page</a>.` },
        { q: 'Where can I see the full price list?', a: 'Every service price in Czech crowns (CZK) is published on our <a href="/cenik/">Price List</a> page and in our <a href="/en/guides/nail-salon-prague-prices/">Nail Salon Price Guide</a>.' },
      ],
    },
    {
      id: 'nails', title: 'Nails & Manicure', h2: 'Manicure, Gel, Acrylic & Gel X Nails',
      items: [
        { q: 'How much do gel and acrylic nails cost in Prague 2?', a: `New gel or acrylic nails with colour cost ${amt('mod-nove')}, a refill costs ${amt('mod-dopl')}, and Gel X extensions cost ${amt('mod-gelx')}. A hand spa package is ${amt('mod-pk')} (${amt('mod-pk-dopl')} for refills). See our <a href="/gelove-akrylove-nehty-praha-2/">Gel &amp; Acrylic Nails</a> page.` },
        { q: 'How much does a manicure cost?', a: `A classic manicure is ${amt('man-classic')}, with Gellak ${amt('man-gellak')} and with CND Shellac ${amt('man-cnd')}. Hand spa packages are ${amt('man-pk-classic')}, ${amt('man-pk-gellak')} and ${amt('man-pk-cnd')}. See <a href="/manikura-praha-2/">Manicure Prague 2</a>.` },
        { q: 'What is the difference between CND Shellac, Gellak and gel extensions?', a: 'CND Shellac is a thin hybrid polish easily soaked off (lasting ~10 days to 3 weeks). Gellak is a harder gel polish with stronger adhesion. Neither adds length — for extra length or strength, choose gel, acrylic or Gel X.' },
        { q: 'What is Gel X?', a: `Gel X is a modern extension method using pre-shaped soft gel tips for a lightweight, natural-looking finish. It costs ${amt('mod-gelx')} at ICONO STUDIO.` },
        { q: 'How much does nail or gel polish removal cost?', a: `Artificial nail removal costs ${amt('ost-odstr-umele')}, CND Shellac removal ${amt('ost-odstr-lak', 0)} and Gellak removal ${amt('ost-odstr-lak', 1)}. Please never peel polish or gel off at home.` },
      ],
    },
    {
      id: 'pedicure', title: 'Pedicure', h2: 'Pedicure & Footlogix',
      items: [
        { q: 'How much does a pedicure cost in Prague 2?', a: `A classic pedicure costs ${amt('ped-classic')}, with CND Shellac or Gellak ${amt('ped-lakem')}. The Footlogix pedicure starts at ${amt('ped-med-classic')} (${amt('ped-med-gellak')} with Gellak, ${amt('ped-med-cnd')} with Shellac). Foot massage is ${amt('ped-masaz')}. More on <a href="/pedikura-praha-2/">Pedicure Prague 2</a>.` },
        { q: 'What is a Footlogix pedicure?', a: 'Footlogix is a Canadian Pediceutical foot-care line designed for dry skin, rough patches and cracked heels. It is cosmetic foot care rather than medical podiatry.' },
        { q: 'Can I book Footlogix if I have diabetes or a foot condition?', a: 'Please consult your doctor first and inform our staff before your appointment. Studio pedicure is cosmetic care and never replaces medical treatment.' },
      ],
    },
    {
      id: 'beauty', title: 'Lashes, Brows & Head Spa', h2: 'Eyelash Extensions, Brows & Head Spa',
      items: [
        { q: 'How much do eyelash extensions cost?', a: `Classic 1:1 lashes cost ${amt('ras-klasik', 0)} (refill ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (refill ${amt('ras-volume', 1)}) and Mega Volume ${amt('ras-mega', 0)} (refill ${amt('ras-mega', 1)}). Lash lift is ${amt('ras-lifting')}. Read our <a href="/en/guides/eyelash-extensions-head-spa-prague/">Lashes &amp; Head Spa Guide</a>.` },
        { q: 'What is Head Spa and how much does it cost?', a: `Head Spa (${amt('hs')}) is a 5-step scalp and hair ritual: white-sound therapy, acupressure points, scalp exfoliation, Asian hair wash with massage, and blow-drying with regenerating oil. See <a href="/head-spa-praha-2/">Head Spa Prague 2</a>.` },
        { q: 'How much do brow shaping, tinting and facials cost?', a: `Brow shaping costs ${amt('ob-uprava')}, brow tinting with shaping ${amt('ob-barveni')}, and a facial with massage ${amt('kos-oblicej')}. See <a href="/oboci-praha-2/">Brows</a> and <a href="/kosmetika-praha-2/">Facials</a>.` },
      ],
    },
    {
      id: 'barber', title: 'Barber', h2: 'Barbershop: Haircuts, Beards & Men’s Skincare',
      items: [
        { q: 'How much does a men’s haircut cost in Prague 2?', a: `Classic Cut is ${amt('cut-klasicky')}, Premium Cut (with massage) ${amt('cut-premium')}, VIP Cut (haircut + beard) ${amt('cut-vip')}, and VIP All Inclusive ${amt('cut-vip-all')}. Student cut (under 18) starts at ${amt('cut-student')}, kids under 8 pay ${amt('cut-deti')}. See <a href="/panske-strihy-praha-2/">Men’s Haircut</a> and our <a href="/en/guides/walk-in-barber-prague-2/">Barber Booking Guide</a>.` },
        { q: 'How much does a beard trim cost?', a: `Full beard trim with clipper, trimmer, shaver/razor and finishing balm is ${amt('vous-uprava')}; quick trimmer touch-up is ${amt('vous-timer')}. See <a href="/uprava-vousu-praha-2/">Beard Trim</a>.` },
        { q: 'Is there a regular-visit discount?', a: `Yes — coming every 2 weeks gives you ${kc(100)} off all barber cuts. We confirm details at the studio.` },
      ],
    },
  ],
});

const deContent = () => ({
  crumb: 'FAQ',
  eyebrow: `FAQ · ${NAME}`,
  h1: 'Häufige Fragen: Nagelstudio, Pediküre & Barber in Prag 2',
  lead: 'Schnelle Antworten auf die häufigsten Fragen rund um Preise in CZK, Termine ohne Voranmeldung, Gelnägel, Shellac, Footlogix, Wimpernverlängerung, Head Spa und Herrenschnitte nahe I. P. Pavlova.',
  chipsAria: 'Schnellnavigation in den häufigen Fragen',
  title: `FAQ: Nagelstudio & Barber Prag 2 Preise | ${NAME}`,
  description: 'Häufige Fragen im ICONO STUDIO Prag 2 bei I. P. Pavlova: Preise in CZK, Termine ohne Anmeldung, Gelnägel, Maniküre, Footlogix, Wimpern und Barber.',
  schemaName: 'ICONO STUDIO FAQ',
  groups: [
    {
      id: 'termin', title: 'Termin & Standort', h2: 'Terminbuchung, ohne Termin, Adresse & Öffnungszeiten',
      items: [
        { q: 'Wie kann ich einen Termin buchen?', a: `Sie können direkt <a href="${site.booking.page}" target="_blank" rel="noopener" data-track="click_book">online über Setmore buchen</a> oder telefonisch unter <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a>. Auf jeder Leistungsseite führt der Button direkt zur passenden Leistung.` },
        { q: 'Kann ich in Prag 2 auch ohne Termin kommen?', a: `Wir empfehlen eine Online-Reservierung vorab. Wenn Sie kurzfristig noch am selben Tag einen Termin suchen, rufen Sie bitte kurz unter <a href="tel:${site.phone}" data-track="click_call">${esc(site.phoneDisplay)}</a> an, um freie Plätze zu prüfen.` },
        { q: 'Wie sind die Öffnungszeiten?', a: `${hoursSummary()}. Sonntags geschlossen oder nach vorheriger Vereinbarung.` },
        { q: 'Wo genau befindet sich das ICONO STUDIO?', a: `In der ${site.street}, ${site.postalCode} ${t('city')} – ${site.district} (Vinohrady), nur wenige Gehminuten von den Metrostationen I. P. Pavlova und Náměstí Míru entfernt. Mehr auf der Seite <a href="/kontakt/">Kontakt</a>.` },
        { q: 'Wo finde ich alle Preise auf einen Blick?', a: 'Alle Preise in tschechischen Kronen (CZK) stehen in der <a href="/cenik/">Preisliste</a> sowie im kompakten <a href="/de/ratgeber/nagelstudio-prag-preise/">Nagelstudio Prag Preise Ratgeber</a>.' },
      ],
    },
    {
      id: 'naegel', title: 'Nägel & Maniküre', h2: 'Maniküre, Gelnägel, Acrylnägel & Gel X',
      items: [
        { q: 'Was kosten Gelnägel und Acrylnägel in Prag 2?', a: `Neue Gel- oder Acrylnägel mit Farbe kosten ${amt('mod-nove')}, das Auffüllen ${amt('mod-dopl')} und Gel-X-Nägel ${amt('mod-gelx')}. Pakete mit Hand-Spa kosten ${amt('mod-pk')} bzw. ${amt('mod-pk-dopl')}. Mehr unter <a href="/gelove-akrylove-nehty-praha-2/">Gel- &amp; Acrylnägel</a>.` },
        { q: 'Was kostet eine Maniküre?', a: `Klassische Maniküre ${amt('man-classic')}, mit Gellak ${amt('man-gellak')}, mit CND Shellac ${amt('man-cnd')}. Pakete mit Hand-Spa kosten ${amt('man-pk-classic')}, ${amt('man-pk-gellak')} und ${amt('man-pk-cnd')}. Details unter <a href="/manikura-praha-2/">Maniküre Prag 2</a>.` },
        { q: 'Worin unterscheiden sich CND Shellac, Gellak und Gelnägel?', a: 'CND Shellac ist ein dünner Hybridlack zum Einweichen (ca. 10 Tage bis 3 Wochen Halt). Gellak ist härter und haftet stärker. Beide verlängern den Nagel nicht – für Länge und Aufbau wählen Sie Gel, Acryl oder Gel X.' },
        { q: 'Was kostet das Entfernen von Gelnägeln oder Gel-Lack?', a: `Das Entfernen künstlicher Nägel kostet ${amt('ost-odstr-umele')}, von CND Shellac ${amt('ost-odstr-lak', 0)} und von Gellak ${amt('ost-odstr-lak', 1)}. Bitte ziehen Sie Material nie selbst ab.` },
      ],
    },
    {
      id: 'pedikuere', title: 'Pediküre', h2: 'Pediküre & Footlogix',
      items: [
        { q: 'Was kostet eine Pediküre in Prag 2?', a: `Klassische Pediküre ${amt('ped-classic')}, mit CND Shellac oder Gellak ${amt('ped-lakem')}. Medizinische Footlogix-Pediküre ab ${amt('ped-med-classic')} (mit Gellak ${amt('ped-med-gellak')}, mit Shellac ${amt('ped-med-cnd')}). Fußmassage ${amt('ped-masaz')}. Mehr unter <a href="/pedikura-praha-2/">Pediküre</a>.` },
        { q: 'Was ist eine Footlogix-Pediküre?', a: 'Footlogix ist eine professionelle Pediceutical-Pflegeserie aus Kanada für trockene Haut, Verhornungen und rissige Fersen. Sie ist eine kosmetische Fußpflege und ersetzt keine ärztliche Behandlung.' },
      ],
    },
    {
      id: 'beauty', title: 'Wimpern & Head Spa', h2: 'Wimpernverlängerung, Augenbrauen & Head Spa',
      items: [
        { q: 'Was kostet eine Wimpernverlängerung?', a: `Klassische Wimpern 1:1 kosten ${amt('ras-klasik', 0)} (Auffüllen ${amt('ras-klasik', 1)}), Volume 2D–5D ${amt('ras-volume', 0)} (Auffüllen ${amt('ras-volume', 1)}) und Mega Volume ${amt('ras-mega', 0)} (Auffüllen ${amt('ras-mega', 1)}). Wimpernlifting ${amt('ras-lifting')}. Mehr im <a href="/de/ratgeber/wimpern-head-spa-prag-preise/">Wimpern &amp; Head Spa Ratgeber</a>.` },
        { q: 'Was ist Head Spa und was kostet es?', a: `Head Spa (${amt('hs')}) ist ein 5-Schritte-Ritual für Kopfhaut und Haare: Weißes Rauschen, Akupressurpunkte, Kopfhaut-Peeling, asiatische Haarwäsche mit Massage sowie Föhnen mit Regenerationsöl. Siehe <a href="/head-spa-praha-2/">Head Spa Prag 2</a>.` },
        { q: 'Was kosten Augenbrauen und Kosmetik?', a: `Augenbrauen formen kostet ${amt('ob-uprava')}, Färben mit Formen ${amt('ob-barveni')}, Gesichtspflege mit Massage ${amt('kos-oblicej')}. Details unter <a href="/oboci-praha-2/">Augenbrauen</a> und <a href="/kosmetika-praha-2/">Kosmetik</a>.` },
      ],
    },
    {
      id: 'barber', title: 'Barber', h2: 'Barbershop: Haarschnitt, Bart & Pflege',
      items: [
        { q: 'Was kostet ein Herrenhaarschnitt in Prag 2?', a: `Classic Cut ${amt('cut-klasicky')}, Premium Cut ${amt('cut-premium')}, VIP Cut (Haare + Bart) ${amt('cut-vip')}, VIP All Inclusive ${amt('cut-vip-all')}. Schüler bis 18 Jahre ab ${amt('cut-student')}, Kinder unter 8 Jahren ${amt('cut-deti')}. Mehr im <a href="/de/ratgeber/barber-prag-ohne-termin-preise/">Barber Prag Ratgeber</a>.` },
        { q: 'Was kostet die Bartpflege?', a: `Komplette Bartpflege mit Maschine, Trimmer, Shaver/Rasiermesser und Balsam kostet ${amt('vous-uprava')}, reiner Timer-Trimm ${amt('vous-timer')}. Siehe <a href="/uprava-vousu-praha-2/">Bartpflege</a>.` },
        { q: 'Gibt es einen Stammkunden-Rabatt?', a: `Ja: Wer alle zwei Wochen zum Haarschnitt kommt, erhält ${kc(100)} Rabatt auf alle Barber-Cuts.` },
      ],
    },
  ],
});

export function faqHub() {
  const lang = getLang();
  const c = lang === 'en' ? enContent() : lang === 'de' ? deContent() : csContent();
  const trail = [{ name: c.crumb, href: pathFor('faq') }];
  const body = `
  <section class="page-hero">
    <div class="wrap">
      ${breadcrumbs(trail)}
      <p class="eyebrow" data-hero>${c.eyebrow}</p>
      <h1 data-hero>${c.h1}</h1>
      <p class="lead" data-hero>${c.lead}</p>
      <div class="btn-row" data-hero>${btnBook()}${btnCall()}</div>
    </div>
  </section>
  <nav class="chips" aria-label="${esc(c.chipsAria)}"><div class="wrap chips-in">${c.groups.map((g) => `<a href="#${g.id}">${esc(g.title)}</a>`).join('')}</div></nav>
  ${c.groups.map((g, i) => faqSection(g.items, { tone: i % 2 ? 'white' : 'light', heading: g.h2, eyebrow: g.title, id: g.id })).join('\n')}
  ${finalCta()}`;
  return layout({
    title: c.title, description: c.description,
    path: '/caste-dotazy/', body, pageType: 'faq',
    schema: [(abs) => breadcrumbSchema(trail, abs), (abs) => ({
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: c.schemaName, url: abs(pathFor('faq')), inLanguage: LANG_META[lang].locale.replace('_', '-'),
      about: { '@id': abs('/#business') },
    })],
  });
}
