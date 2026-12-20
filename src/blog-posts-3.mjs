// Blog, third batch (2026-11-25). Built from GSC query opportunities (pedikúra cena Praha, gel lak vs. gelové nehty,
// péče o nehty po sundání gelových + doplnění) with inline SVG price charts and 134-167 word self-contained GEO blocks.
import { itemById, kc } from './data.mjs';
import {
  PUBLISHED_3, MODIFIED_5, price, priceFrom, dateCs, table, barChart, figNail, postCallout, where,
} from './blog-kit.mjs';

const rawVal = (id, label) => {
  const it = itemById(id);
  return label ? it.variants.find((v) => v.label === label).price : it.price;
};

export const posts3 = [
  /* ---------------------------------------------------------------- 12 */
  {
    slug: 'pedikura-cena-praha-2',
    category: 'ceny',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['pedikura-praha-2'],
    see: ['pedikura-footlogix-vs-klasicka', 'manikura-cena-praha-2', 'shellac-vs-gellak'],
    keyword: ['pedikúra cena praha'],
    title: 'Pedikúra cena Praha 2: 520–850 Kč | ICONO STUDIO',
    description: 'Pedikúra cena Praha 2 (5,0 ★ · 20 recenzí): klasická 520 Kč, s gel lakem 650 Kč, medicinální Footlogix 650–850 Kč, masáž 200 Kč. Rezervace u I. P. Pavlova.',
    h1: 'Pedikúra cena Praha 2: kolik stojí klasická, gel lak i Footlogix',
    crumb: 'Pedikúra: cena Praha 2',
    teaser: 'Přehled cen pedikúry v Praze 2: klasická, s Gellakem nebo CND Shellac, medicinální Footlogix i samotné lakování a masáž.',
    about: 'Cena pedikúry v Praze 2',
    tldr: () => `<strong>Pedikúra cena Praha 2</strong> v ICONO STUDIO: klasická pedikúra stojí <strong>${price('ped-classic')}</strong>, pedikúra s CND Shellac nebo Gellakem <strong>${price('ped-lakem')}</strong> a medicinální pedikúra Footlogix od <strong>${price('ped-med-classic')}</strong> (s CND Shellac ${price('ped-med-cnd')}). Samotné lakování vyjde na ${price('ped-lak', 'Gellak')} až ${price('ped-lak', 'Shellac')}, masáž nohou navíc stojí ${price('ped-masaz')}.`,
    related: ['/pedikura-praha-2/', '/manikura-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: [
      { label: 'Footlogix: oficiální web značky (Toronto, Kanada)', url: 'https://www.footlogix.com/' },
    ],
    body: () => `
<p><strong>Pedikúra cena Praha</strong> v našem studiu na Bělehradské 643/77 u I. P. Pavlova začíná na ${price('ped-classic')} za klasickou pedikúru a končí na ${price('ped-med-cnd')} za medicinální pedikúru Footlogix s CND Shellac. Výsledná cena závisí pouze na dvou věcech: zda zvolíte běžné ošetření, nebo kosmetiku Footlogix, a zda chcete i barevný gel lak.</p>
<p>Všechny částky vycházejí z aktuálního ceníku ICONO STUDIO platného k ${dateCs(MODIFIED_5)} a obsahují kompletní úpravu nehtů, kůžiček i chodidel bez skrytých příplatků.</p>

<h2>Kolik stojí pedikúra v Praze 2?</h2>
<p>Klasická pedikúra bez laku stojí ${price('ped-classic')}, varianta s gel lakem Gellak nebo CND Shellac ${price('ped-lakem')}. Pokud řešíte suché paty nebo ztvrdlou kůži, medicinální pedikúra Footlogix stojí ${price('ped-med-classic')} (Classic), ${price('ped-med-gellak')} (Gellak) nebo ${price('ped-med-cnd')} (CND Shellac).</p>
${table('Ceník pedikúry v ICONO STUDIO Praha 2', ['Varianta pedikúry', 'Cena', 'Co je v ceně'], [
    ['Pedikúra Classic', price('ped-classic'), 'Úprava nehtů, kůžiček, odstranění ztvrdlé kůže a ošetření pokožky.'],
    ['Pedikúra – CND Shellac / Gellak', price('ped-lakem'), 'Kompletní pedikúra spojená s lakováním gel lakem vytvrzeným v lampě.'],
    ['Medicinální pedikúra Footlogix Classic', price('ped-med-classic'), 'Péče o chodidla s kosmetikou Footlogix bez barevného laku.'],
    ['Medicinální pedikúra Footlogix Gellak', price('ped-med-gellak'), 'Ošetření Footlogix včetně barevného lakování Gellakem.'],
    ['Medicinální pedikúra Footlogix CND Shellac', price('ped-med-cnd'), 'Ošetření Footlogix včetně lakování CND Shellac.'],
    ['Samotné lakování Shellac / Gellak', `${price('ped-lak', 'Shellac')} / ${price('ped-lak', 'Gellak')}`, 'Jen barva na nehty bez kompletní úpravy chodidel.'],
    ['Masáž nohou (doplněk)', price('ped-masaz'), 'Uvolňující masáž navíc k vybrané pedikúře.'],
  ])}
${barChart('chart-pedikura', 'Srovnání cen pedikúry v ICONO STUDIO (Kč)', 'Zdroj: aktuální ceník ICONO STUDIO (Bělehradská 643/77, Praha 2).', [
    { label: 'Samotné lakování Gellak', value: itemById('ped-lak').variants[1].price, display: price('ped-lak', 'Gellak') },
    { label: 'Pedikúra Classic', value: itemById('ped-classic').price, display: price('ped-classic') },
    { label: 'Pedikúra Shellac / Gellak', value: itemById('ped-lakem').price, display: price('ped-lakem') },
    { label: 'Footlogix Classic', value: itemById('ped-med-classic').price, display: price('ped-med-classic') },
    { label: 'Footlogix Gellak', value: itemById('ped-med-gellak').price, display: price('ped-med-gellak') },
    { label: 'Footlogix CND Shellac', value: itemById('ped-med-cnd').price, display: price('ped-med-cnd') },
  ])}
${postCallout({
    title: 'Chcete se objednat na pedikúru nebo Footlogix?',
    text: 'Vyberte si termín online na Bělehradské 77 u I. P. Pavlova – hodnoceno 5,0 ★ (20 recenzí na Googlu).',
    bookLabel: 'Rezervovat pedikúru online',
    href: '/pedikura-praha-2/',
    linkLabel: 'Detail pedikúry',
  })}

<h2>Co ovlivňuje výslednou cenu pedikúry?</h2>
<p>Konečná částka se skládá ze základní služby a případných doplňků, které si vyberete podle stavu chodidel a přání.</p>
<ul class="post-list">
  <li><strong>Výběr kosmetiky:</strong> klasická péče je levnější, řada Footlogix cílí na suchou a namáhanou pokožku pat.</li>
  <li><strong>Gel lak vs. bez laku:</strong> s gel lakem (CND Shellac nebo Gellak) jsou nehty po vytvrzení v lampě ihned suché, takže můžete rovnou do bot.</li>
  <li><strong>Sundání starého laku:</strong> pokud přicházíte s gel lakem z minula, odstranění Shellacu stojí ${price('ost-odstr-lak', 'Shellac')} a Gellaku ${price('ost-odstr-lak', 'Gellak')}.</li>
  <li><strong>Masáž nebo kombinace s manikúrou:</strong> masáž nohou přidáte za ${price('ped-masaz')}. Můžete také spojit <a href="/pedikura-praha-2/">pedikúru</a> s <a href="/manikura-praha-2/">manikúrou</a>.</li>
</ul>

<h2>Klasická pedikúra, nebo medicinální Footlogix?</h2>
<p>Klasická pedikúra za ${price('ped-classic')} plně stačí pro pravidelnou údržbu zdravých chodidel každých 4 až 6 týdnů. Pokud vás ale trápí suché paty, hrubší kůže nebo větší zátěž ze sportu či celodenního stání, medicinální pedikúra Footlogix od ${price('ped-med-classic')} přináší cílenější kosmetickou péči.</p>
<p>Podrobné srovnání složení, účinků a zdravotních omezení najdete v průvodci <a href="/blog/pedikura-footlogix-vs-klasicka/">pedikúra Footlogix: co to je a kdy se vyplatí</a>. Upozorňujeme, že ani Footlogix není lékařské ošetření — při cukrovce, plísni nebo ranách se poraďte s lékařem.</p>
${figNail(0, 'Upravené nehty a precizní péče z nail salonu ICONO STUDIO na Praze 2.')}

<h2>Shellac, nebo Gellak na nohy?</h2>
<p>U běžné pedikúry s lakem je cena stejná (${price('ped-lakem')}), u Footlogix je Gellak za ${price('ped-med-gellak')} a CND Shellac za ${price('ped-med-cnd')}. CND Shellac je tenký a snadno se odmočí, Gellak je tvrdší a odolnější do uzavřených bot. Rozdíl rozebírá článek <a href="/blog/shellac-vs-gellak/">Shellac vs. Gellak</a>.</p>

<h2>Jak často na pedikúru chodit a jak se objednat?</h2>
<p>Většina klientů a klientek chodí na pedikúru jednou za 4 až 6 týdnů podle rychlosti růstu nehtů a namáhání chodidel. Termín si vyberete online na pár kliknutí přímo pro <a href="/pedikura-praha-2/">pedikúru v Praze 2</a> nebo si projdete celý <a href="/cenik/">ceník studia</a> a <a href="/caste-dotazy/">časté dotazy</a>.</p>
${where()}`,
    faq: () => [
      { q: 'Kolik stojí základní pedikúra v ICONO STUDIO Praha 2?', a: `Klasická pedikúra bez laku stojí ${price('ped-classic')}. Pokud chcete i barvu gel lakem CND Shellac nebo Gellak, celková cena pedikúry je ${price('ped-lakem')}.` },
      { q: 'Kolik stojí medicinální pedikúra Footlogix?', a: `Medicinální pedikúra Footlogix Classic stojí ${price('ped-med-classic')}, s lakováním Gellak ${price('ped-med-gellak')} a s CND Shellac ${price('ped-med-cnd')}.` },
      { q: 'Lze si na pedikúře objednat jen samotné lakování?', a: `Ano. Samotné lakování bez úpravy chodidel stojí ${price('ped-lak', 'Gellak')} (Gellak) nebo ${price('ped-lak', 'Shellac')} (CND Shellac).` },
      { q: 'Platí se za odstranění starého gel laku před pedikúrou?', a: `Pokud máte na nehtech gel lak z předchozí návštěvy jiného salonu, odstranění Shellacu stojí ${price('ost-odstr-lak', 'Shellac')} a Gellaku ${price('ost-odstr-lak', 'Gellak')}.` },
    ],
  },

  /* ---------------------------------------------------------------- 13 */
  {
    slug: 'gel-lak-vs-gelove-nehty',
    category: 'nehty',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['manikura-praha-2', 'gelove-akrylove-nehty-praha-2'],
    see: ['shellac-vs-gellak', 'gel-lak-nebo-p-shine', 'gel-x-nehty-co-to-je-cena', 'kolik-stoji-gelove-nehty-praha'],
    keyword: ['gel lak'],
    title: 'Gel lak vs. gelové nehty: rozdíl a cena | ICONO',
    description: 'Gel lak dodá barvu vlastním nehtům. Gelová modeláž je zpevní nebo prodlouží. Porovnejte výdrž, údržbu a ceny obou služeb v ICONO STUDIO v Praze 2.',
    h1: 'Gel lak nebo gelové nehty: co to je a jaký je rozdíl v ceně',
    crumb: 'Gel lak vs. gelové nehty',
    teaser: 'Rozdíl mezi gel lakem (Gellak, Shellac) a modelací gelových nehtů: kdy stačí zpevnění přírodního nehtu a kdy zvolit gel či Gel X.',
    about: 'Rozdíl mezi gel lakem a gelovými nehty',
    tldr: () => `<strong>Gel lak</strong> (Gellak ${price('man-gellak')}, CND Shellac ${price('man-cnd')}) pouze obarví a lehce ochrání váš přírodní nehet bez prodloužení. <strong>Gelové nehty</strong> (nový set ${price('mod-nove')}, doplnění ${price('mod-dopl')}, Gel X ${price('mod-gelx')}) nehet prodlouží, vytvarují a výrazně zpevní.`,
    related: ['/manikura-praha-2/', '/gelove-akrylove-nehty-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: [
      { label: 'Healthline: Shellac vs. gel (lékařská revize Cynthia Cobb, 27. května 2025)', url: 'https://www.healthline.com/health/shellac-vs-gel' },
    ],
    body: () => `
<p><strong>Gel lak nebo gelové nehty</strong> patří k nejčastějším dilematům před rezervací <a href="/manikura-praha-2/">manikúry</a>. Rozdíl je jednoduchý: gel lak (Gellak nebo CND Shellac) kopíruje délku a tvar vašich vlastních nehtů, zatímco modelace gelových nehtů nehet prodlužuje, vyrovnává nerovnosti a přidává pevnou strukturu.</p>
<p>Níže porovnáváme ceny, výdrž, odstranění i to, pro koho se každá metoda v našem nail salonu na Bělehradské 643/77 v Praze 2 hodí nejvíc (ceny k ${dateCs(MODIFIED_5)}).</p>

<h2>Co je gel lak a jak funguje?</h2>
<p>Gel lak (u nás pod názvy Gellak a CND Shellac) je hybridní barevné lakování na přírodní nehty, které se nanáší v tenkých vrstvách na podkladovou bázi a ihned vytvrzuje v UV/LED lampě. Na rozdíl od klasického laku se po odchodu ze salonu nerozmaže, vydrží 10 dnů až 3 týdny a na rozdíl od gelových nehtů nehet neprodlužuje.</p>

<h2>Jaký je hlavní rozdíl mezi gel lakem a gelovými nehty?</h2>
<p>Gel lak je tenká barevná vrstva na přírodní nehet; gelové nehty jsou plná modelace, která mění délku, tvar i pevnost. Při výběru rozhoduje stav vašich nehtů a požadovaná délka.</p>
${table('Srovnání: gel lak (Gellak / Shellac) vs. gelové nehty', ['Parametr', 'Gel lak (Gellak / Shellac)', 'Gelové nehty (Gel / Gel X)'], [
    ['Prodloužení nehtu', 'Ne, jen na vlastní délku', 'Ano, libovolná délka a tvar (mandle, coffin, čtverec)'],
    ['Pevnost a zpevnění', 'Tenká ochranná vrstva', 'Vysoká pevnost, srovná i nerovný nebo lámavý nehet'],
    ['Výdrž a údržba', 'CND Shellac cca 10 dní–3 týdny, Gellak déle', 'Doplnění obvykle každé 2–4 týdny'],
    ['Odstranění ve studiu', `${price('ost-odstr-lak', 'Gellak')} (Gellak) / ${price('ost-odstr-lak', 'Shellac')} (Shellac)`, `${price('ost-odstr-umele')} (umělé nehty)`],
    ['Cena nové aplikace', `${price('man-gellak')} (Gellak) / ${price('man-cnd')} (Shellac)`, `${price('mod-nove')} (gel/akryl) / ${price('mod-gelx')} (Gel X)`],
    ['Cena pravidelné obnovy', 'Nové lakování + odstranění dle potřeby', `${price('mod-dopl')} (doplnění)`],
  ])}
${barChart('chart-gellak-vs-gel', 'Porovnání cen nové aplikace a údržby (Kč)', 'Ceny v ICONO STUDIO (zdobení a hand spa balíčky dle ceníku).', [
    { label: 'Klasická manikúra (bez laku)', value: itemById('man-classic').price, display: price('man-classic') },
    { label: 'Manikúra – Gellak', value: itemById('man-gellak').price, display: price('man-gellak') },
    { label: 'Doplnění gelových nehtů', value: itemById('mod-dopl').price, display: price('mod-dopl') },
    { label: 'Manikúra – CND Shellac', value: itemById('man-cnd').price, display: price('man-cnd') },
    { label: 'Nové gelové nehty / Gel X', value: itemById('mod-nove').price, display: price('mod-nove') },
  ])}
${postCallout({
    title: 'Nevíte, zda zvolit gel lak, nebo gelové nehty?',
    text: 'Rezervujte si manikúru nebo modelaci na Bělehradské 77 – rádi poradíme na místě (5,0 ★ · 20 recenzí na Googlu).',
    bookLabel: 'Rezervovat termín online',
    href: '/manikura-praha-2/',
    linkLabel: 'Varianty manikúry',
  })}

<h2>Kdy zvolit gel lak (Gellak nebo CND Shellac)?</h2>
<p>Gel lak je ideální, pokud jste spokojená s délkou svých přírodních nehtů a chcete jen čistou barvu bez každodenního oprýskávání.</p>
<ul class="post-list">
  <li><strong>CND Shellac (${price('man-cnd')}):</strong> velmi tenký a přirozený, bez výrazného pilování přírodního nehtu, snadno se odmočí.</li>
  <li><strong>Gellak (${price('man-gellak')}):</strong> tvrdší gel lak s vyšší přilnavostí, drží lépe při častém kontaktu s vodou nebo prací rukama.</li>
  <li><strong>Výhodný balíček s hand spa:</strong> stojí ${price('man-pk-gellak')} s Gellakem nebo ${price('man-pk-cnd')} se Shellacem (jen o 50 Kč víc než samotná manikúra).</li>
</ul>
<p>Podrobné srovnání obou typů laků najdete v článku <a href="/blog/shellac-vs-gellak/">Shellac vs. Gellak</a>.</p>

<h2>Kdy jsou lepší gelové nehty nebo Gel X?</h2>
<p>Pokud se vám nehty lámou, třepí, máte různé délky nebo toužíte po delším tvaru (mandle, ovál, coffin), gel lak nestačí. V takovém případě zvolte <a href="/gelove-akrylove-nehty-praha-2/">modelaci gelových, akrylových nebo Gel X nehtů</a>.</p>
<p>Nové gelové nebo akrylové nehty s barvou stojí ${price('mod-nove')}, Gel X prodlužující nehet pomocí měkkých celogelových tipů také ${price('mod-gelx')} a pravidelné doplnění vyjde na ${price('mod-dopl')}. Rozdíly mezi materiály popisují články <a href="/blog/gel-nebo-akryl-gel-x/">Gel nebo akryl</a> a <a href="/blog/gel-x-nehty-co-to-je-cena/">co jsou Gel X nehty</a>.</p>
${figNail(2, 'Mandlové modelované nehty z dílny ICONO STUDIO v Praze 2.')}

<h2>Co vychází levněji dlouhodobě?</h2>
<p>Cenově jsou si obě cesty velmi blízko: manikúra s CND Shellac (${price('man-cnd')}) stojí stejně jako nové gelové nehty (${price('mod-nove')}), zatímco Gellak (${price('man-gellak')}) je o 100 Kč levnější a doplnění gelu stojí ${price('mod-dopl')}. Rozhodujte se proto podle toho, jakou pevnost a délku potřebujete, nikoli jen podle ceny.</p>

<h2>Jak probíhá přechod z gelových nehtů na gel lak?</h2>
<p>Pokud už umělé nehty nechcete nosit, nejprve je necháme bezpečně odstranit (${price('ost-odstr-umele')}) a zhodnotíme stav přírodního nehtu. Někdy je lepší nehet nechat chvíli odpočinout s <a href="/blog/pece-o-nehty-po-sundani-gelu/">regenerační péčí po sundání</a> a teprve poté přejít na CND Shellac nebo klasickou manikúru (${price('man-classic')}).</p>
<p>Všechny varianty i zdobení najdete přehledně v <a href="/cenik/">ceníku služeb</a> nebo v <a href="/caste-dotazy/">častých dotazech</a>.</p>
${where()}`,
    faq: () => [
      { q: 'Prodlouží gel lak moje vlastní nehty?', a: 'Ne. Gel lak (Gellak i CND Shellac) pouze obarví a lehce ochrání přirozený nehet v jeho aktuální délce. Pro prodloužení je potřeba modelace gelem, akrylem nebo Gel X.' },
      { q: 'Kolik stojí gel lak oproti gelovým nehtům?', a: `Manikúra s Gellakem stojí ${price('man-gellak')}, s CND Shellac ${price('man-cnd')}. Nové gelové nehty nebo Gel X stojí ${price('mod-nove')}, následné doplnění ${price('mod-dopl')}.` },
      { q: 'Co méně ničí přírodní nehty — gel lak nebo gel?', a: 'Při šetrné aplikaci a odborném odstranění ve studiu by neměla poškodit nehet ani jedna metoda. Nejvíce škod vzniká domácím strháváním nebo odlupováním materiálu.' },
      { q: 'Mohu si k gel laku i ke gelovým nehtům přidat zdobení?', a: `Ano, obě varianty zahrnují jednu barvu v ceně a zdobení si vyberete podle ceníku (např. ombré nebo francie za ${price('zd-ombre')}, kamínky ${priceFrom('zd-kaminky')}).` },
    ],
  },

  /* ---------------------------------------------------------------- 14 */
  {
    slug: 'pece-o-nehty-po-sundani-gelu',
    category: 'nehty',
    published: PUBLISHED_3,
    modified: MODIFIED_5,
    services: ['gelove-akrylove-nehty-praha-2', 'manikura-praha-2'],
    see: ['sundani-gelovych-nehtu', 'kolik-stoji-gelove-nehty-praha', 'gel-lak-vs-gelove-nehty'],
    keyword: ['péče o nehty po sundání gelových'],
    title: 'Péče o nehty po sundání gelových & oprava | ICONO',
    description: 'Péče o nehty po sundání gelových nebo zničené po Shellacu: P-Shine 150 Kč, oprava nehtu 70 Kč, sundání 250 Kč a doplnění 590 Kč v Praze 2.',
    h1: 'Péče o nehty po sundání gelových nehtů a kdy zvolit doplnění',
    crumb: 'Péče po sundání & doplnění',
    teaser: 'Jak ošetřit nehty po sundání modelace, kolik stojí P-Shine, vitamin a klasická manikúra, a kdy raději vybrat včasné doplnění.',
    about: 'Péče o nehty po sundání gelových nehtů a doplnění',
    tldr: () => `<strong>Péče o nehty po sundání gelových</strong> nehtů začíná už odborným odstraněním ve studiu (${price('ost-odstr-umele')}) bez strhávání. Pro výživu a lesk vlastních nehtů doporučujeme klasickou manikúru (${price('man-classic')}), japonskou péči P-Shine (${price('zd-pshine')}) nebo vitamin (${price('zd-vitamin')}). Pokud si chcete modelaci nechat, pravidelné doplnění stojí ${price('mod-dopl')}.`,
    related: ['/gelove-akrylove-nehty-praha-2/', '/manikura-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: [],
    body: () => `
<p><strong>Péče o nehty po sundání gelových</strong> nehtů rozhoduje o tom, jak rychle se vaše přírodní nehty vrátí do kondice. Bezprostředně po odstranění umělých nehtů bývá nehtová ploténka přechodně tenčí a citlivější, zvlášť pokud byl materiál dříve odloupnut nebo stržen doma.</p>
<p>V ICONO STUDIO na Bělehradské 643/77 v Praze 2 kombinujeme šetrné odstranění, regenerační kúry a možnost plynulého přechodu na přírodní manikúru nebo doplnění (ceny k ${dateCs(MODIFIED_5)}).</p>

<h2>Zničené nehty po Shellacu nebo odchlipování: co dělat hned?</h2>
<p>Pokud máte slabé nebo zničené nehty po neodborném stržení gel laku či Shellacu, nechte zbytek materiálu bezpečně sundat ve studiu (${price('ost-odstr-umele')} umělé nehty, ${price('ost-odstr-lak', 'Shellac')} Shellac, ${price('ost-odstr-lak', 'Gellak')} Gellak) a dopřejte ploténce P-Shine (${price('zd-pshine')}) nebo vitamin (${price('zd-vitamin')}). Odchlipuje-li se jen jediný nehet, nestrhávejte ho — stačí samostatná úprava jednoho nehtu za ${price('ost-jeden')}.</p>

<h2>Proč jsou nehty po sundání citlivější?</h2>
<p>Pod vrstvou gelu nebo akrylu nehet nedostával běžné mechanické podněty a po sejmutí působí měkčeji. Pokud nehet není poškozený strháváním, nejde o trvalé poškození, ale o přirozený přechodný stav, než odroste nová část ploténky.</p>
<p>Když naopak gel nebo gel lak odlupujete sami, odtrhnete spolu s vrstvou produktu i horní vrstvy buněk přírodního nehtu. Proto vždy doporučujeme odborné <a href="/blog/sundani-gelovych-nehtu/">sundání gelových nehtů</a>.</p>

<h2>Jak ošetřit nehty po sundání gelových nehtů?</h2>
<p>Pro rychlé zpevnění a upravený vzhled bez barevného laku můžete zvolit přímo některou ze služeb v našem <a href="/cenik/">ceníku</a>:</p>
${table('Regenerační služby a ceny po sundání nehtů', ['Služba', 'Cena', 'Pro koho se hodí'], [
    ['Odstranění umělých nehtů', price('ost-odstr-umele'), 'Bezpečné sejmutí gelu, akrylu nebo Gel X bez poškození ploténky.'],
    ['Klasická manikúra', price('man-classic'), 'Zkrácení na praktickou délku, úprava kůžičky a finální ošetření.'],
    ['Balíček manikúra + hand spa', price('man-pk-classic'), 'Úprava přírodních nehtů spojená s hýčkací péčí o pokožku rukou.'],
    ['P-Shine', price('zd-pshine'), 'Japonská přírodní péče zaměřená na výživu, posílení a vysoký přirozený lesk.'],
    ['Vitamin', price('zd-vitamin'), 'Doplňková výživová péče k manikúře.'],
    ['Doplnění gelových / akrylových nehtů', price('mod-dopl'), 'Pokud si chcete nehty ponechat a pouze srovnat odrost po 2–4 týdnech.'],
  ])}
${barChart('chart-pece-po-sundani', 'Ceny regenerace, opravy a doplnění nehtů (Kč)', 'Přehled cen z ceníku ICONO STUDIO na Bělehradské 77.', [
    { label: 'Vitamin k manikúře', value: rawVal('zd-vitamin'), display: price('zd-vitamin') },
    { label: 'Úprava jednoho nehtu', value: rawVal('ost-jeden'), display: price('ost-jeden') },
    { label: 'P-Shine (japonská péče)', value: rawVal('zd-pshine'), display: price('zd-pshine') },
    { label: 'Sundání umělých nehtů', value: rawVal('ost-odstr-umele'), display: price('ost-odstr-umele') },
    { label: 'Klasická manikúra', value: rawVal('man-classic'), display: price('man-classic') },
    { label: 'Doplnění gel / akryl', value: rawVal('mod-dopl'), display: price('mod-dopl') },
  ])}
${postCallout({
    title: 'Potřebujete šetrné sundání, regeneraci nebo doplnění?',
    text: 'Objednejte se na Bělehradskou 77 u I. P. Pavlova – hodnoceno 5,0 ★ (20 recenzí na Googlu).',
    bookLabel: 'Rezervovat péči online',
    href: '/manikura-praha-2/',
    linkLabel: 'Přehled manikúry',
  })}
${figNail(1, 'Krátké upravené nehty po modelaci – praktická délka usnadňuje regeneraci.')}

<h2>Domácí rutina v prvních týdnech po sundání</h2>
<p>Správná každodenní péče mezi návštěvami urychlí zpevnění nehtů a zabrání třepení volných okrajů.</p>
<ol class="post-list post-steps">
  <li><strong>Zkraťte nehty nakrátko.</strong> Kratší nehet se neohýbá a mnohem méně se láme nebo třepí.</li>
  <li><strong>Denně mažte olejíček na kůžičku.</strong> Výživný olej vyživuje nehtové lůžko i okolí nehtu, kde roste nová ploténka.</li>
  <li><strong>Noste rukavice na úklid.</strong> Voda a čisticí prostředky měkký nehet vysušují a oslabují.</li>
  <li><strong>Nepoužívejte nehty jako nástroj.</strong> Vyhněte se otevírání plechovek nebo škrábání tvrdých povrchů.</li>
</ol>

<h2>Kdy raději zvolit doplnění než úplné sundání?</h2>
<p>Pokud se vám nehty jen odrostly a nechcete se vracet ke krátkým přírodním nehtům, je šetrnější a ekonomičtější pravidelné doplnění. V ICONO STUDIO stojí doplnění gelových nebo akrylových nehtů s barvou ${price('mod-dopl')} (v balíčku s hand spa ${price('mod-pk-dopl')}), tedy méně než nový set (${price('mod-nove')}).</p>
<p>Na doplnění se objednává obvykle každé 2 až 4 týdny. Zlomí-li se mezitím jen jeden nehet, vyřeší to samostatná oprava jednoho nehtu za ${price('ost-jeden')}. Přehled všech cen modelace najdete na stránce <a href="/gelove-akrylove-nehty-praha-2/">gelové a akrylové nehty</a> a v článku <a href="/blog/kolik-stoji-gelove-nehty-praha/">kolik stojí gelové nehty</a>.</p>

<h2>Kdy je vhodná japonská manikúra P-Shine?</h2>
<p>P-Shine za ${price('zd-pshine')} je přírodní metoda bez barevného laku, která nehty vyživuje, posiluje a dodává jim přirozený lesk. Hodí se zejména tehdy, když si dáváte pauzu od gelu i gel laku, ale chcete mít v práci nebo na schůzkách upravené ruce. Objednat se můžete přes <a href="/manikura-praha-2/">manikúru v Praze 2</a> nebo si přečíst <a href="/caste-dotazy/">časté dotazy</a>.</p>
${where()}`,
    faq: () => [
      { q: 'Jak nejrychleji zpevnit nehty po sundání gelových nehtů?', a: `Základem je šetrné odstranění ve studiu (${price('ost-odstr-umele')}), krátké zastřižení, pravidelný olejíček na kůžičku, rukavice při úklidu a výživná kúra jako P-Shine (${price('zd-pshine')}) nebo vitamin (${price('zd-vitamin')}).` },
      { q: 'Kolik stojí doplnění gelových nehtů v Praze 2?', a: `Doplnění gelových nebo akrylových nehtů s barvou stojí ${price('mod-dopl')}, v balíčku s hand spa ${price('mod-pk-dopl')}. Obvykle se chodí po 2 až 4 týdnech.` },
      { q: 'Mohu dát na nehty hned po sundání gelu jiný lak?', a: `Pokud jsou přírodní nehty zdravé, lze po sundání navázat klasickou manikúrou (${price('man-classic')}) nebo šetrným P-Shine (${price('zd-pshine')}). Při tenkých nehtech poradíme přímo na místě.` },
      { q: 'Co dělat, když se jeden gelový nehet odchlípl?', a: `Nikdy ho nestrhávejte. Objednejte se na úpravu jednoho nehtu za ${price('ost-jeden')} nebo na pravidelné doplnění.` },
    ],
  },
];
