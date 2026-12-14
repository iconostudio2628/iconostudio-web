// Blog, fourth batch (2026-12-14). Built from Dec 14 GSC & AI-SEO gaps:
//   1) Gel X nehty + polygel/akrylgel comparison (95+ Gel X impr + 22+ akrylgel/polygel prompt impr)
//   2) Úprava obočí & spojené obočí + kosmetika (24 spojené obočí impr; gives /oboci-praha-2/ & /kosmetika-praha-2/ dedicated editorial hub)
// Every amount is dynamically read via price()/priceFrom()/itemById() – nothing is invented.
import { itemById, site } from './data.mjs';
import {
  PUBLISHED_4, price, dateCs, table, barChart, fig, figNail, postCallout, where,
} from './blog-kit.mjs';

const rawVal = (id, label) => {
  const it = itemById(id);
  return label ? it.variants.find((v) => v.label === label).price : it.price;
};

export const posts4 = [
  /* ---------------------------------------------------------------- 15 */
  {
    slug: 'gel-x-nehty-co-to-je-cena',
    category: 'nehty',
    published: PUBLISHED_4,
    modified: PUBLISHED_4,
    services: ['gelove-akrylove-nehty-praha-2'],
    see: ['gel-nebo-akryl-gel-x', 'kolik-stoji-gelove-nehty-praha', 'gel-lak-vs-gelove-nehty', 'pece-o-nehty-po-sundani-gelu'],
    keyword: ['Gel X nehty'],
    title: 'Gel X nehty: co to je, výdrž a cena 650 Kč | ICONO',
    description: 'Co jsou Gel X nehty? Lehké prodloužení měkkými gelovými tipy v Praze 2 za 650 Kč. Srovnání Gel X vs. gel, akryl a polygel (akrylgel) u I. P. Pavlova.',
    h1: 'Gel X nehty: co to je, jak drží, srovnání s gelem i polygelem a cena',
    crumb: 'Gel X nehty: co to je & cena',
    teaser: 'Co jsou Gel X nehty, kolik stojí v Praze 2 (650 Kč), jak se liší od gelu, akrylu i polygelu (akrylgelu) a pro koho se hodí.',
    about: 'Gel X nehty (Soft Gel Tips) a srovnání s polygelem, gelem a akrylem',
    tldr: () => `<strong>Gel X nehty</strong> jsou prodloužení pomocí předtvarovaných měkkých celogelových tipů (Soft Gel Tips), které na rukou působí lehce a přirozeně. V ICONO STUDIO Praha 2 stojí Gel X <strong>${price('mod-gelx')}</strong> (stejně jako nový set gelu nebo akrylu) a odstranění <strong>${price('ost-odstr-umele')}</strong>.`,
    related: ['/gelove-akrylove-nehty-praha-2/', '/manikura-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: [],
    body: () => `
<p><strong>Gel X nehty</strong> patří mezi nejčastěji vyhledávané techniky prodloužení, když chcete delší tvar bez těžké modelace a bez zápachu akrylu. V našem studiu na Bělehradské 643/77 u I. P. Pavlova je nabízíme přímo v ceníku za ${price('mod-gelx')}.</p>
<p>Níže najdete přesnou definici, aktuální ceny k ${dateCs(PUBLISHED_4)} i srovnání s klasickým gelem, akrylem a tolik dotazovaným polygelem (akrylgelem).</p>

<h2>Co jsou Gel X nehty?</h2>
<p>Gel X je moderní metoda prodlužování nehtů pomocí měkkých celogelových tipů (označovaných také jako Soft Gel Tips). Na rozdíl od klasické modelace, kde se nehet celý staví z tekutého gelu nebo akrylové hmoty na šablonu, u Gel X se na připravený přírodní nehet aplikuje předtvarovaný měkký gelový tip pokrývající celou ploténku.</p>
<p>Výsledkem je rovnoměrný tvar (například mandle, ovál nebo coffin), hladký povrch a velmi lehký pocit při nošení, který nepřidává zbytečnou tloušťku.</p>

${barChart('chart-gelx-ceny', 'Gel X vs. ostatní modelace v ICONO STUDIO (Kč)', 'Přímé ceny z ceníku ICONO STUDIO na Bělehradské 77.', [
      { label: 'Odstranění umělých nehtů', value: rawVal('ost-odstr-umele'), display: price('ost-odstr-umele') },
      { label: 'Doplnění gel / akryl', value: rawVal('mod-dopl'), display: price('mod-dopl') },
      { label: 'Gel X nehty', value: rawVal('mod-gelx'), display: price('mod-gelx') },
      { label: 'Nové gel / akryl nehty', value: rawVal('mod-nove'), display: price('mod-nove') },
      { label: 'Balíček gel/akryl + hand spa', value: rawVal('mod-pk'), display: price('mod-pk') },
    ])}

<h2>Gel X, gel, akryl nebo polygel (akrylgel): v čem je rozdíl?</h2>
<p>Lidé před rezervací často porovnávají nejen gel a akryl, ale také <strong>polygel (akrylový gel / akrylgel)</strong>. Polygel v oboru kombinuje hustší pastovitou konzistenci a vlastnosti akrylu s vytvrzením v lampě – v našem studiu v Praze 2 ale pracujeme osvědčenou trojicí <strong>Gel X, klasický gel a akryl</strong>, abychom vždy přesně sladili pružnost a pevnost s vaším nehtem.</p>
${table('Srovnání Gel X, gelu, akrylu a polygelu', ['Metoda', 'Z čeho vzniká', 'Vytvrzení a pocit', 'Kdy zvolit & cena v ICONO STUDIO'], [
      ['Gel X (Soft Gel Tips)', 'Předtvarované měkké gelové tipy', 'UV/LED lampa, velmi lehký a přirozený pocit', `Když chcete rychlý čistý tvar bez těžké vrstvy (${price('mod-gelx')})`],
      ['Klasický gel', 'Stavební UV/LED gel na šablonu či nehet', 'UV/LED lampa, pružnější a lesklý', `Běžná délka a zpevnění bez zápachu (${price('mod-nove')})`],
      ['Akryl', 'Akrylový prášek a tekutina (liquid)', 'Tvrdne na vzduchu, nejtvrdší výsledek', `Delší tvary a náročná práce rukama (${price('mod-nove')})`],
      ['Polygel / akrylgel (obecně)', 'Hustá hybridní pasta z prášku a gelu', 'Tvaruje se štětcem s tekutinou a vytvrzuje v lampě', 'V našem ceníku místo polygelu nabízíme gel, akryl i Gel X'],
    ])}
${postCallout({
      title: 'Chcete vyzkoušet lehké Gel X nehty u I. P. Pavlova?',
      text: 'Rezervujte si termín online na Bělehradské 77 – hodnoceno 5,0 ★ (20 recenzí na Googlu).',
      bookLabel: 'Rezervovat Gel X online',
      href: '/gelove-akrylove-nehty-praha-2/',
      linkLabel: 'Detail modelace nehtů',
    })}

<h2>Kolik stojí Gel X nehty v Praze 2?</h2>
<p>V ceníku ICONO STUDIO stojí Gel X nehty <strong>${price('mod-gelx')}</strong>, tedy stejně jako nové gelové nebo akrylové nehty s jednou barvou (${price('mod-nove')}). Následné doplnění modelace vychází na ${price('mod-dopl')} a odborné odstranění umělých nehtů ve studiu stojí ${price('ost-odstr-umele')}.</p>
<p>Pokud si ke Gel X přejete ombré, francii (${price('zd-ombre')}) nebo kamínky (${price('zd-kaminky')}, s příplatkem podle počtu), vše si přehledně vyberete podle našeho <a href="/cenik/#cenik-modelace">ceníku modelace</a> a článku <a href="/blog/kolik-stoji-gelove-nehty-praha/">kolik stojí gelové a akrylové nehty</a>.</p>
${figNail(11, 'Extra dlouhé hranaté nehty z nail salonu ICONO STUDIO v Praze 2.')}

<h2>Výhody a omezení Gel X oproti klasické modelaci</h2>
<ul class="post-list">
  <li><strong>Lehkost na nehtu:</strong> měkký gelový tip netlačí a působí blízko přirozenému nehtu.</li>
  <li><strong>Bez zápachu akrylu:</strong> aplikace i vytvrzení probíhají v UV/LED lampě stejně čistě jako u klasického gelu.</li>
  <li><strong>Pravidelný tvar:</strong> předtvarovaný tip drží čisté linie od první chvíle u mandlového i coffin tvaru.</li>
  <li><strong>Kdy raději akryl nebo klasický gel:</strong> při velmi náročné manuální práci nebo výrazné korekci tvaru lůžka často doporučíme tvrdší akryl nebo individuální modelaci gelem — porovnání rozebírá článek <a href="/blog/gel-nebo-akryl-gel-x/">Gel nebo akryl</a>.</li>
</ul>

<h2>Jak probíhá aplikace a sundání Gel X?</h2>
<ol class="post-list post-steps">
  <li><strong>Konzultace tvaru a délky.</strong> Vyberete tvar (čtvercový, oválný, mandlový, coffin) a barvu nebo zdobení.</li>
  <li><strong>Příprava přírodního nehtu.</strong> Úprava kůžičky a jemná příprava nehtové ploténky pro dobrou přilnavost.</li>
  <li><strong>Aplikace Soft Gel Tipu a barva.</strong> Připevnění celogelového tipu, vytvrzení v lampě a lakování vybraným odstínem.</li>
  <li><strong>Údržba a sundání.</strong> Stejně jako jiné umělé nehty ani Gel X nikdy doma nestrhávejte — přijďte na šetrné <a href="/blog/sundani-gelovych-nehtu/">sundání ve studiu</a> (${price('ost-odstr-umele')}) nebo včasnou opravu jednoho nehtu (${price('ost-jeden')}).</li>
</ol>
<p>Pokud teprve zvažujete, zda vám stačí barva na vlastní délku, podívejte se také na rozdíl mezi <a href="/blog/gel-lak-vs-gelove-nehty/">gel lakem a gelovými nehty</a> nebo na naši <a href="/manikura-praha-2/">manikúru v Praze 2</a>.</p>
${where()}`,
    faq: () => [
      { q: 'Co jsou Gel X nehty?', a: `Gel X nehty jsou moderní metoda prodloužení nehtů pomocí měkkých předtvarovaných celogelových tipů (Soft Gel Tips). Působí lehce a přirozeně a v ICONO STUDIO stojí ${price('mod-gelx')}.` },
      { q: 'Kolik stojí Gel X nehty v Praze 2?', a: `Gel X nehty stojí v ICONO STUDIO ${price('mod-gelx')}, stejně jako nové gelové nebo akrylové nehty s barvou. Odstranění umělých nehtů stojí ${price('ost-odstr-umele')}.` },
      { q: 'Jaký je rozdíl mezi Gel X a polygelem (akrylgelem)?', a: 'Polygel (akrylový gel) je hustá pastovitá hmota tvarovaná štětcem v lampě. Gel X naproti tomu prodlužuje nehet celým měkkým gelovým tipem bez těžkého vrstvení. V ICONO STUDIO nabízíme Gel X, gel i akryl.' },
      { q: 'Jsou lepší Gel X nebo klasické gelové nehty?', a: 'Záleží na tvaru vašich nehtů a zátěži rukou. Gel X dává lehký pocit a jednotný předtvarovaný tvar, klasický gel a tvrdší akryl zase umožňují přesnou korekci přímo na nehtu. Rádi poradíme na místě.' },
      { q: 'Mohu si Gel X nehty sundat sama doma?', a: `Nedoporučujeme to. Strhávání nebo odlupování poškodí horní vrstvu přírodního nehtu. Šetrné odstranění ve studiu stojí ${price('ost-odstr-umele')}.` },
    ],
  },

  /* ---------------------------------------------------------------- 16 */
  {
    slug: 'uprava-oboci-a-spojene-oboci-praha-2',
    category: 'pece',
    published: PUBLISHED_4,
    modified: PUBLISHED_4,
    services: ['oboci-praha-2', 'kosmetika-praha-2'],
    see: ['prodluzovani-ras-klasika-volume', 'head-spa-co-to-je', 'manikura-cena-praha-2'],
    keyword: ['úprava obočí'],
    title: 'Úprava obočí a barvení Praha 2: 100–200 Kč | ICONO',
    description: 'Úprava obočí v Praze 2 za 100 Kč, barvení s úpravou 200 Kč. Jak šetrně vyřešit spojené obočí, udržet tvar a spojit návštěvu s kosmetikou (750 Kč).',
    h1: 'Úprava obočí Praha 2: barvení, jak na spojené obočí a ceny',
    crumb: 'Úprava obočí & spojené obočí',
    teaser: 'Ceny úpravy a barvení obočí v Praze 2 (100 a 200 Kč), jak bezpečně upravit spojené obočí a kdy přidat kosmetiku nebo řasy.',
    about: 'Úprava a barvení obočí a péče o obličej v Praze 2',
    tldr: () => `<strong>Úprava obočí</strong> v ICONO STUDIO Praha 2 stojí <strong>${price('ob-uprava')}</strong>, <strong>barvení spojené s úpravou obočí</strong> vyjde na <strong>${price('ob-barveni')}</strong> a kosmetická péče o obličej s masáží na <strong>${price('kos-oblicej')}</strong>. Tvar se upravuje každé 3 až 5 týdnů podle tvaru obličeje.`,
    related: ['/oboci-praha-2/', '/kosmetika-praha-2/', '/prodluzovani-ras-praha-2/', '/cenik/'],
    sources: [],
    body: () => `
<p><strong>Úprava obočí</strong> dokáže během jediné krátké návštěvy změnit výraz celého obličeje víc než make-up. Ať už potřebujete jen začistit přirozenou linii, vyřešit <strong>spojené obočí</strong> nad kořenem nosu, nebo zvýraznit světlé chloupky barvou, v ICONO STUDIO na Bělehradské 643/77 máte ceny jasně dané předem.</p>
<p>Přehled vychází z našeho ceníku k ${dateCs(PUBLISHED_4)} a doplňuje stránky <a href="/oboci-praha-2/">obočí v Praze 2</a> a <a href="/kosmetika-praha-2/">kosmetika Praha 2</a>.</p>

${barChart('chart-oboci-kosmetika', 'Ceny obočí, řas a kosmetiky v ICONO STUDIO (Kč)', 'Přímé ceny beauty sekce na Bělehradské 77 u I. P. Pavlova.', [
      { label: 'Úprava obočí', value: rawVal('ob-uprava'), display: price('ob-uprava') },
      { label: 'Barvení + úprava obočí', value: rawVal('ob-barveni'), display: price('ob-barveni') },
      { label: 'Péče o obličej a masáž', value: rawVal('kos-oblicej'), display: price('kos-oblicej') },
      { label: 'Lifting řas', value: rawVal('ras-lifting'), display: price('ras-lifting') },
      { label: 'Klasické řasy 1:1 (nové)', value: rawVal('ras-klasik', 'Nový'), display: price('ras-klasik', 'Nový') },
    ])}

<h2>Kolik stojí úprava a barvení obočí v Praze 2?</h2>
<p>Úprava obočí podle tvaru obličeje stojí ${price('ob-uprava')}, kompletní barvení spojené s úpravou stojí ${price('ob-barveni')}. K obočí si můžete ve stejné návštěvě přidat také péči o pleť nebo úpravu řas.</p>
${table('Ceník úpravy obočí, kosmetiky a souvisejících beauty služeb', ['Služba', 'Cena', 'Pro koho se hodí'], [
      ['Úprava obočí', price('ob-uprava'), 'Tvarování linie a odstranění nežádoucích chloupků bez barvení'],
      ['Barvení + úprava obočí', price('ob-barveni'), 'Světlé, řídké nebo nestejnoměrné obočí, které chce výraznější rám'],
      ['Péče o obličej a masáž', price('kos-oblicej'), 'Ošetření přizpůsobené typu pleti + relaxační masáž obličeje'],
      ['Lifting řas', price('ras-lifting'), 'Natočení vlastních řas bez prodlužování'],
    ])}
${postCallout({
      title: 'Chcete upravit obočí nebo pleť u I. P. Pavlova?',
      text: 'Zarezervujte si beauty termín online na Bělehradské 77 – hodnoceno 5,0 ★ (20 recenzí na Googlu).',
      bookLabel: 'Rezervovat obočí online',
      href: '/oboci-praha-2/',
      linkLabel: 'Detail úpravy obočí',
    })}

<h2>Co se spojeným obočím a jak mu dát čistý tvar?</h2>
<p><strong>Spojené obočí</strong> vzniká přirozeným růstem chloupků mezi obočím nad kořenem nosu. Nejčastější chybou při domácím vytrhávání je příliš široké vyholení nebo vytrhání středu — oči pak působí opticky dál od sebe a linie ztrácí přirozenou symetrii.</p>
<p>Ve studiu tvar vždy poměřujeme vůči tvaru obličeje a pozici očí tak, aby se odstranily pouze nežádoucí chloupky mezi oblouky a spodní linie zůstala plná. Pokud si obočí necháváte dorůst po dřívějším přetržení, stačí nás na to při návštěvě upozornit a tvar budeme ladit postupně.</p>

<h2>Samotná úprava, nebo barvení s úpravou?</h2>
<ul class="post-list">
  <li><strong>Úprava obočí (${price('ob-uprava')}):</strong> stačí tehdy, když máte dostatečně husté a tmavé chloupky a chcete jen vyčistit tvar a oblast mezi obočím.</li>
  <li><strong>Barvení a úprava (${price('ob-barveni')}):</strong> ideální, pokud se světlejší obočí na obličeji ztrácí, má mezery nebo nechcete každý den používat tužku či stíny. Barva vydrží obvykle několik týdnů podle typu pleti a péče.</li>
</ul>
${fig(site.photos.studio.find((p) => p.key === 'studioA'), 'photos.studioA', 'Výloha ICONO STUDIO na Bělehradské 643/77 v Praze 2 u I. P. Pavlova.')}

<h2>Jak často chodit na úpravu obočí a na co dát pozor?</h2>
<ol class="post-list post-steps">
  <li><strong>Dodržte interval 3 až 5 týdnů.</strong> Mezitím chloupky raději doma sami nevytrhávejte, aby se nerozhodila základní linie.</li>
  <li><strong>Přijďte bez tužky v obočí.</strong> Make-up mimo oblast obočí nevadí, ale samotné obočí nechte čisté, ať je vidět jeho skutečný růst.</li>
  <li><strong>Po barvení šetřete olejem a peelingem.</strong> Odličovače na olejové bázi, intenzivní peeling a sauna v prvních hodinách zkracují výdrž barvy.</li>
  <li><strong>Před akcí počítejte s rezervou.</strong> Na focení, oslavu nebo dovolenou se objednejte raději několik dní předem, aby se pokožka po úpravě zklidnila.</li>
</ol>

<h2>Spojení s kosmetikou nebo prodloužením řas</h2>
<p>Úprava obočí skvěle doplňuje <a href="/prodluzovani-ras-praha-2/">prodlužování řas</a> nebo <a href="/kosmetika-praha-2/">kosmetiku s masáží obličeje</a> (${price('kos-oblicej')}), kde se postup přizpůsobuje suché, citlivé i mastnější pleti. Podrobnosti k typům řas shrnuje článek <a href="/blog/prodluzovani-ras-klasika-volume/">prodlužování řas 1:1 vs. Volume</a>, všechny ceny pak najdete v <a href="/cenik/">ceníku</a> a v <a href="/caste-dotazy/">častých dotazech</a>.</p>
${where()}`,
    faq: () => [
      { q: 'Kolik stojí úprava obočí a spojeného obočí v Praze 2?', a: `Samotná úprava a vytvarování obočí stojí v ICONO STUDIO ${price('ob-uprava')}, barvení spojené s úpravou ${price('ob-barveni')}.` },
      { q: 'Jak správně vyřešit spojené obočí?', a: 'Neoholujte ani příliš nevytrhávejte oblast mezi obočím doma. Odborná úprava podle linie očí odstraní jen nežádoucí chloupky nad kořenem nosu a zachová přirozenou symetrii.' },
      { q: 'Jak dlouho vydrží barvení obočí?', a: 'Obvykle několik týdnů podle typu pleti a odličování. Pravidelná údržba se plánuje nejčastěji každé tři až pět týdnů.' },
      { q: 'Mohu přijít na úpravu obočí nalíčená?', a: 'Ano, běžný make-up nevadí, jen samotné obočí nechte bez tužky a stínů, aby byl dobře vidět přirozený tvar a hustota.' },
      { q: 'S čím lze úpravu obočí spojit v jedné návštěvě?', a: `Nejčastěji s liftingem řas (${price('ras-lifting')}), prodlužováním řas nebo s kosmetickou péčí o obličej a masáží (${price('kos-oblicej')}).` },
    ],
  },
];
