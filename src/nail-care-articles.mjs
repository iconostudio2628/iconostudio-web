import { site } from './data.mjs';
import { dateCs, fig, figNail, price, table } from './blog-kit.mjs';

const published = '2026-12-20';
const manicureService = 'manikura-praha-2';
const extensionService = 'gelove-akrylove-nehty-praha-2';
const comparisonSlug = 'gel-lak-nebo-p-shine';
const fillSlug = 'doplneni-gelovych-nehtu';
const cnd = 'https://www.cnd.com/pages/step-by-steps';
const pShine = 'https://www.p-shine.com/shopping/index.php?main_page=page_4';
const refillImage = site.photos.showcase.findIndex((photo) => photo.slug === 'vinove-nehty-zlate-slunce-hvezdy');

const pShineSources = [
  { label: 'P.Shine – Japanese manicure system', url: pShine },
  { label: 'CND – Shellac application and removal', url: cnd },
];
const refillSources = [{ label: 'CND – BRISA Gel Rebalance and Removal', url: cnd }];

const compareRows = (labels, notes) => [
  [labels[0], price('zd-pshine'), notes[0]],
  [labels[1], price('man-classic'), notes[1]],
  [labels[2], price('man-gellak'), notes[2]],
  [labels[3], price('man-cnd'), notes[3]],
];
const refillRows = (labels, notes) => [
  [labels[0], price('mod-dopl'), notes[0]],
  [labels[1], price('mod-nove'), notes[1]],
  [labels[2], price('ost-jeden'), notes[2]],
  [labels[3], price('ost-odstr-umele'), notes[3]],
];

export const nailCarePosts = [
  {
    slug: comparisonSlug,
    category: 'nehty',
    published,
    modified: published,
    services: [manicureService],
    see: ['manikura-cena-praha-2', 'shellac-vs-gellak', 'gel-lak-vs-gelove-nehty', 'pece-o-nehty-po-sundani-gelu'],
    keyword: ['gel lak nebo P-Shine'],
    title: 'Gel lak nebo P-Shine? Rozdíl a ceny v Praze 2 | ICONO',
    description: 'Gel lak nebo P-Shine? Porovnejte přirozený lesk, barvu, sundání a ceny v ICONO STUDIO Praha 2. Zjistěte, jakou manikúru si rezervovat.',
    h1: 'Gel lak nebo P-Shine: co zvolit pro vlastní nehty?',
    crumb: 'Gel lak nebo P-Shine',
    teaser: 'Přirozený lesk, nebo barva? Co obě služby dělají, kolik stojí a co si rezervovat, pokud už máte na nehtech lak.',
    about: 'Gel lak a japonská manikúra P-Shine',
    tldr: () => 'Gel lak nebo P-Shine vybírejte podle toho, jaký výsledek chcete. P-Shine zvýrazní přirozený lesk vlastního nehtu bez barevného laku. Gel lak dodá barvu na vlastní délce a vytvrzuje se v lampě. Pokud už máte na nehtech materiál, při rezervaci připočítejte čas na jeho odstranění.',
    related: ['/manikura-praha-2/', '/gelove-akrylove-nehty-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: pShineSources,
    body: () => `
<h2>Co je P-Shine a jak vypadá výsledek?</h2>
<p>P-Shine je japonská metoda leštění přírodních nehtů. Klasický systém pracuje s pastou, pudrem a leštičkami. Výsledkem je lesklý povrch, přes který je vidět vlastní odstín nehtu. U krátkých nehtů tak zůstane vzhled velmi přirozený i na fotografii zblízka.</p>
<p>P-Shine dává smysl, když běžně nenosíte barvu nebo si přejete upravené nehty na schůzky, do práce či na cestu. Pokud chcete zároveň zkrátit nehty, upravit tvar a ošetřit kůžičku, při objednání se zeptejte na kombinaci s klasickou manikúrou.</p>
<h2>Co je gel lak a kdy se hodí?</h2>
<p>Gel lak je barevná vrstva na přírodním nehtu, která se vytvrzuje v lampě podle použitého systému. Vyberete si odstín, krytí i případné zdobení. Můžete zůstat u krátké délky a zvolit třeba mléčný odstín, sytou barvu nebo jemnou francii.</p>
<p>ICONO STUDIO nabízí manikúru s Gellakem a s CND Shellac. Obě varianty najdete v <a href="/cenik/#cenik-manikura">ceníku manikúry</a>. Podrobnosti o jednotlivých systémech a jejich sundávání najdete ve <a href="/blog/shellac-vs-gellak/">srovnání Shellacu a Gellaku</a>.</p>
${fig(site.photos.nails, 'photos.nails', 'Manikúra v ICONO STUDIO v Praze 2.')}
<h2>Kolik stojí P-Shine a gel lak v Praze 2?</h2>
<p>V ceníku ICONO STUDIO k ${dateCs(published)} je P-Shine uvedený samostatně za ${price('zd-pshine')}. Manikúra s Gellakem stojí ${price('man-gellak')} a manikúra s CND Shellac ${price('man-cnd')}. U kombinace s další službou si předem ověřte, co má být součástí jednoho termínu.</p>
${table('P-Shine, klasická manikúra a gel lak v ICONO STUDIO', ['Položka v ceníku', 'Cena', 'Výsledek nebo účel'], compareRows(
  ['P-Shine', 'Klasická manikúra', 'Manikúra s Gellakem', 'Manikúra s CND Shellac'],
  ['Přirozený lesk na vlastních nehtech', 'Úprava délky, tvaru a kůžičky', 'Barva na vlastní délce', 'Barva na vlastní délce v systému CND'],
))}
<h2>Jak se rozhodnout podle vzhledu a údržby?</h2>
<ul class="post-list">
<li><strong>Chci lesk a vlastní odstín.</strong> Vyberte P-Shine. Počítejte s tím, že viditelné rozdíly v přirozené barvě nehtu překryje až barevná vrstva.</li>
<li><strong>Chci konkrétní odstín nebo zdobení.</strong> Objednejte manikúru s gel lakem. Ke zvolené službě můžete probrat francii nebo jiný design.</li>
<li><strong>Chci upravit délku a kůžičku.</strong> Začněte klasickou manikúrou a podle vzhledu přidejte lesk nebo lakování.</li>
<li><strong>Chci prodloužit vlastní nehty.</strong> Podívejte se na <a href="/gelove-akrylove-nehty-praha-2/">modeláž gelových a akrylových nehtů</a> a na <a href="/blog/gel-lak-vs-gelove-nehty/">rozdíl mezi gel lakem a modeláží</a>.</li>
</ul>
<h2>Co když už mám gel lak nebo modeláž?</h2>
<p>Řekněte při objednání, jestli máte gel lak, akryl, stavební gel nebo jiný materiál. Pokud produkt neznáte, stačí uvést, kdy a kde jste si nehty nechali udělat a jestli má materiál odrost nebo se zvedá. Studio podle toho naplánuje odstranění i následující službu.</p>
<p>Odstranění Gellaku je v ceníku za ${price('ost-odstr-lak', 'Gellak')}, CND Shellacu za ${price('ost-odstr-lak', 'Shellac')} a umělých nehtů za ${price('ost-odstr-umele')}. Materiál neodtrhávejte. Při výběru další úpravy po sundání vám pomůže <a href="/blog/pece-o-nehty-po-sundani-gelu/">průvodce péčí o vlastní nehty</a>.</p>
<h2>Co uvést při rezervaci manikúry?</h2>
<p>Uveďte požadovaný výsledek, případný materiál k sundání a to, zda chcete upravit délku a tvar. Třeba „mám zbytky Gellaku a chci krátké lesklé nehty bez barvy“ nebo „mám holé nehty a chci krátkou francii“. Podle toho se dá vybrat služba i čas na návštěvu.</p>
<p>Manikúru v <a href="/nail-studio-praha-2/">nehtovém studiu ICONO STUDIO</a> najdete na Bělehradské 643/77 v Praze 2 u I. P. Pavlova. Prohlédněte si <a href="/manikura-praha-2/">varianty manikúry</a> a před návštěvou se ozvěte, pokud si nejste jistí kombinací služeb.</p>`,
    faq: () => [
      { q: 'Je P-Shine druh gel laku?', a: 'P-Shine je leštění přírodního nehtu pomocí pasty a pudru. Gel lak je vrstva laku vytvrzená v lampě a může dodat konkrétní odstín.' },
      { q: 'Kolik stojí P-Shine v ICONO STUDIO?', a: `P-Shine je v ceníku uvedený za ${price('zd-pshine')}. Pokud chcete i klasickou manikúru nebo sundání starého materiálu, při rezervaci uveďte obě služby.` },
      { q: 'Můžu mít P-Shine na krátkých nehtech?', a: 'Ano, délka sama o sobě není překážka. P-Shine zvýrazňuje lesk vlastního nehtu a délku neprodlužuje.' },
    ],
  },
  {
    slug: fillSlug,
    category: 'nehty',
    published,
    modified: published,
    services: [extensionService],
    see: ['kolik-stoji-gelove-nehty-praha', 'sundani-gelovych-nehtu', 'gel-nebo-akryl-gel-x', 'gel-x-nehty-co-to-je-cena'],
    keyword: ['doplnění gelových nehtů'],
    title: 'Doplnění gelových nehtů: cena a kdy přijít | ICONO',
    description: 'Doplnění gelových nehtů v Praze 2: zjistěte, co je v ceně s barvou a podle čeho vybrat doplnění, opravu jednoho nehtu, sundání nebo novou modeláž.',
    h1: 'Doplnění gelových nehtů: kdy stačí a kolik stojí?',
    crumb: 'Doplnění gelových nehtů',
    teaser: 'Jak řešit odrost, zlomený nehet nebo set z jiného studia. Ceny doplnění, nové modeláže a odstranění v Praze 2.',
    about: 'Doplnění a údržba gelových nebo akrylových nehtů',
    tldr: () => `Doplnění gelových nehtů s barvou stojí v ICONO STUDIO ${price('mod-dopl')}. Hodí se při odrostu, pokud původní modeláž pevně drží. U jednoho zlomeného nehtu se zeptejte na samostatnou úpravu. Když se materiál odchlipuje na více nehtech nebo chcete podstatně jiný tvar, nechte před rezervací posoudit novou modeláž či odstranění.`,
    related: ['/gelove-akrylove-nehty-praha-2/', '/manikura-praha-2/', '/nail-studio-praha-2/', '/cenik/'],
    sources: refillSources,
    body: () => `
<h2>Co při doplnění nehtů řešíme?</h2>
<p>Doplnění udržuje stávající modeláž, když přírodní nehet odroste. Posuzuje se, kolik původního materiálu drží, zda je potřeba upravit tvar a kam se s odrostem posunulo místo, které nehtu dodává oporu. Podle stavu se odstraní uvolněná část a doplní čerstvý materiál.</p>
<p>Po doplnění se dá obvykle změnit barva nebo délku zkrátit. Pokud chcete přejít z krátkého oválu na výrazně delší mandle, dejte to vědět předem. Změna tvaru může změnit i to, kterou službu má smysl objednat.</p>
<h2>Kolik stojí doplnění gelových nehtů v Praze 2?</h2>
<p>V ceníku ICONO STUDIO k ${dateCs(published)} stojí doplnění gelových nebo akrylových nehtů s barvou ${price('mod-dopl')}. Nové gelové nebo akrylové nehty s barvou stojí ${price('mod-nove')}. Ceny jsou za uvedené služby. Případné sundání staré modeláže a zdobení si nechte potvrdit podle konkrétního termínu.</p>
${table('Doplnění, nový set a související služby v ICONO STUDIO', ['Služba', 'Cena', 'Kdy se na ni zeptat'], refillRows(
  ['Doplnění gelu nebo akrylu s barvou', 'Nová modeláž gelu nebo akrylu s barvou', 'Úprava jednoho nehtu', 'Odstranění umělých nehtů'],
  ['Odrost a dobře držící původní modeláž', 'První set nebo větší změna délky či tvaru', 'Jeden poškozený nehet', 'Chcete se vrátit ke své délce nebo změnit materiál'],
))}
<h2>Kdy přijít na doplnění?</h2>
<p>V ICONO STUDIO se doplnění obvykle plánuje po dvou až čtyřech týdnech. Praktický signál je viditelný odrost u kůžičky nebo změna tvaru při běžné práci rukama. Další termín si můžete domluvit podle toho, jak vám nehty odrůstají a jak dlouhý tvar nosíte.</p>
<p>Pokud se materiál výrazně odchlipuje nebo některý nehet praskl, ozvěte se dřív. Přiložte ostrou fotku shora a z boku. Z ní jde lépe poznat, zda je problém jen na jednom nehtu a kolik času pro návštěvu vyhradit.</p>
<h2>Jak vybrat mezi doplněním, úpravou a novým setem?</h2>
<ul class="post-list">
<li><strong>Odrost je rovnoměrný a modeláž drží.</strong> Začněte dotazem na doplnění. Při rezervaci zmiňte, pokud chcete nové zdobení nebo zkrácení.</li>
<li><strong>Zlomil se jeden nehet.</strong> Ozvěte se kvůli samostatné úpravě. Záleží na tom, zda je poškozený jen materiál, nebo i vlastní nehet pod ním.</li>
<li><strong>Několik nehtů se odchlipuje nebo měníte celý tvar.</strong> Pošlete fotku, aby studio mohlo navrhnout rozsah úpravy nebo nový set.</li>
<li><strong>Chcete pokračovat s vlastními nehty.</strong> Podívejte se na <a href="/blog/sundani-gelovych-nehtu/">salonní odstranění modeláže</a> a možnosti <a href="/manikura-praha-2/">manikúry na vlastní délce</a>.</li>
</ul>
${figNail(refillImage, 'Vínový design z galerie ICONO STUDIO jako inspirace pro výběr barvy.')}
<h2>Jde doplnit gel nebo akryl z jiného studia?</h2>
<p>Možnost doplnění se posuzuje podle materiálu a stavu původního setu. Pokud víte, co máte na nehtech a kdy byl set aplikovaný, připište to k rezervaci. Pokud jste nosili celoplošné tipy Gel X, zmiňte je. Při neznámém materiálu může být potřeba jiný postup a více času.</p>
<p>Než si rezervujete nový set, projděte si <a href="/blog/gel-nebo-akryl-gel-x/">srovnání gelu, akrylu a Gel X</a>. Jedna věc je délka nebo vzhled a druhá rozsah práce se starým materiálem. Dobrá fotka a stručný popis pomohou upřesnit obojí před návštěvou.</p>
<h2>Co napsat do rezervace v ICONO STUDIO?</h2>
<p>Uveďte stáří setu, materiál, stav nehtů a požadovanou změnu. Například „mám odrostlý gel z jiného studia, na jednom nehtu se zvedá okraj a chci zachovat délku“. Pokud chcete francii nebo výraznější malbu, pošlete také referenci zdobení.</p>
<p>Termín najdete přes <a href="/gelove-akrylove-nehty-praha-2/">modeláž a doplnění v Praze 2</a>. Přehled příplatků je v <a href="/cenik/#cenik-modelace">ceníku modeláže</a>. Na Bělehradské 643/77 u I. P. Pavlova můžete při návštěvě porovnat délku i tvar s fotkou z <a href="/nail-studio-praha-2/#nase-prace">galerie studia</a>.</p>`,
    faq: () => [
      { q: 'Je při doplnění v ceně nová barva?', a: `Ano, položka doplnění gelových nebo akrylových nehtů s barvou je za ${price('mod-dopl')}. Případné zdobení je v ceníku uvedené zvlášť.` },
      { q: 'Je sundání modeláže v ceně nového setu?', a: `Odstranění umělých nehtů je v ceníku samostatná položka za ${price('ost-odstr-umele')}. Při rezervaci nového setu uveďte, že přicházíte se stávající modeláží.` },
      { q: 'Dá se doplnit gel lak na přírodních nehtech?', a: 'Doplnění v tomto ceníku označuje údržbu gelové nebo akrylové modeláže. Pokud máte gel lak na vlastní délce, objednejte se na manikúru s gel lakem a uveďte, že na nehtech ještě máte předchozí barvu.' },
    ],
  },
];


export const nailCareGuides = [
  {
    id: 'gel-polish-p-shine',
    csSlug: comparisonSlug,
    category: 'nails',
    published,
    modified: published,
    services: [manicureService],
    en: {
      slug: 'gel-polish-vs-p-shine',
      crumb: 'Gel Polish vs P-Shine',
      teaser: 'Which manicure suits your natural nails? Compare colour, natural shine, removal and prices in Prague 2.',
      title: 'Gel Polish vs P-Shine Manicure in Prague 2 | ICONO',
      description: 'Gel polish or P-Shine? Compare colour, natural shine, removal and manicure prices at ICONO STUDIO in Prague 2. See what to mention when booking.',
      h1: 'Gel Polish vs P-Shine: Which Manicure Should You Book?',
      about: 'Japanese P-Shine manicure compared with gel polish',
      keyword: ['gel polish vs P-Shine', 'Japanese manicure Prague'],
      sources: pShineSources,
      image: site.photos.nails.src,
      tldr: () => 'Choose P-Shine if you want your own nails buffed to a shine without colour. Choose gel polish for a specific shade or design at your natural nail length. For either finish, tell ICONO STUDIO in Prague 2 if you already have product on your nails so the salon can allow time for removal.',
      body: () => `
<h2>What is a Japanese P-Shine manicure?</h2>
<p>P-Shine is a Japanese nail-buffing system for natural nails. The classic system uses a paste, powder and polishing buffers. A P-Shine finish brings out the shine of the nail itself, so your natural colour and nail shape remain visible. It suits someone who wants a polished look without choosing a shade.</p>
<p>The price list treats P-Shine and a classic manicure as separate items. If you also want your nails shortened, reshaped or your cuticles tidied, ask the studio to include the services you want in your booking. Short nails are fine for either a natural shine or a colour finish.</p>
<h2>What does a gel polish manicure do?</h2>
<p>Gel polish applies a coloured coating to the natural nail and sets it under a lamp. It is the option for a particular shade, a French tip or a simple design on your own nail length. You can choose a sheer pink that lets the nail show through, or a more opaque colour.</p>
<p>ICONO STUDIO lists Gellak and CND Shellac as separate gel polish manicures. The service choice affects the price and which product will need removing at a later appointment. If your main goal is to gain length, look at <a href="/gelove-akrylove-nehty-praha-2/">gel and acrylic nail extensions</a> instead of booking colour alone.</p>
${fig(site.photos.nails, 'photos.nails', 'Manicure at ICONO STUDIO in Prague 2.')}
<h2>How much are P-Shine and gel polish in Prague 2?</h2>
<p>At ICONO STUDIO, P-Shine is listed at ${price('zd-pshine')}, a manicure with Gellak at ${price('man-gellak')} and a manicure with CND Shellac at ${price('man-cnd')}. Ask about the combination when you want natural nail care as well as removal or a specific finish.</p>
${table('Manicure services and prices at ICONO STUDIO', ['Price list item', 'Price', 'What it suits'], compareRows(
  ['P-Shine', 'Classic manicure', 'Manicure with Gellak', 'Manicure with CND Shellac'],
  ['Natural shine on bare nails', 'Shaping and cuticle care', 'Gel colour at your own nail length', 'Gel colour using the CND system'],
))}
<h2>Which finish works better for everyday wear?</h2>
<p>Choose P-Shine for a clean, natural look that leaves your own nail colour visible. If you have short nails and want them neat for work or a trip, you can have them shaped first. Expect the shine to vary with wear and nail growth.</p>
<p>Choose gel polish when the colour matters. A sheer colour can be understated, while a more opaque shade changes the look entirely. If you want a detailed design for a specific date, send a reference photo when you book. The studio can check which service you need and whether the decoration is priced separately.</p>
<h2>What if you already have colour or extensions?</h2>
<p>When booking, mention gel polish or extensions that are still on your nails. The salon lists Gellak removal at ${price('ost-odstr-lak', 'Gellak')}, Shellac removal at ${price('ost-odstr-lak', 'Shellac')} and artificial nail removal at ${price('ost-odstr-umele')}. Product removal and the new finish are separate decisions.</p>
<p>If you do not know which product is on your nails, tell the studio what you remember about the last appointment. A photo can help explain what has grown out or lifted. Keep the product in place for the nail technician to assess instead of peeling it away yourself.</p>
<h2>What should you say when booking in Prague?</h2>
<p>Say which finish you want and whether you need removal, a new shape or nail art. For example, “I have gel polish on and would like a natural shine on short nails,” or “I have bare nails and would like a sheer gel colour.” This helps the salon book enough time for your visit.</p>
<p>ICONO STUDIO is at number 77 on Bělehradská in Prague 2, near the I. P. Pavlova metro station. See the <a href="/manikura-praha-2/">manicure services</a> and the <a href="/cenik/#cenik-manikura">full manicure price list</a> before booking. If you would like ideas for your colour, browse the <a href="/nail-studio-praha-2/#nase-prace">studio’s nail gallery</a>.</p>`,
      faq: () => [
        { q: 'Can I book P-Shine for short nails?', a: 'Yes. P-Shine polishes the surface of the natural nail, so it works with your existing length.' },
        { q: 'Do I need separate gel polish removal before P-Shine?', a: 'If you have gel polish on your nails, mention it when you book. The studio lists removal separately and can plan time for both services.' },
        { q: 'Is P-Shine the same as clear gel polish?', a: 'P-Shine creates shine by buffing the natural nail. Clear gel polish adds a coating that sets under a lamp.' },
      ],
    },
    de: {
      slug: 'gel-lack-oder-p-shine',
      crumb: 'Gel-Lack oder P-Shine',
      teaser: 'Natürlicher Glanz oder Wunschfarbe? Unterschiede, Entfernung und Preise für Ihre Maniküre in Prag 2.',
      title: 'Gel-Lack oder P-Shine? Maniküre in Prag 2 | ICONO',
      description: 'Gel-Lack oder P-Shine? Vergleichen Sie Farbe, natürlichen Glanz, Entfernung und Preise im ICONO STUDIO in Prag 2. Tipps für Ihre Terminbuchung.',
      h1: 'Gel-Lack oder P-Shine: Welche Maniküre passt zu Ihnen?',
      about: 'Gel-Lack und japanische P-Shine-Maniküre im Vergleich',
      keyword: ['Gel-Lack oder P-Shine', 'japanische Maniküre Prag'],
      sources: pShineSources,
      image: site.photos.nails.src,
      tldr: () => 'P-Shine eignet sich, wenn Ihre Naturnägel ohne Farblack glänzen sollen. Gel-Lack ist die Wahl für eine bestimmte Farbe oder ein Design auf der eigenen Nagellänge. Geben Sie bei der Buchung im ICONO STUDIO in Prag 2 an, ob noch alter Lack oder eine Modellage vorhanden ist.',
      body: () => `
<h2>Was ist eine japanische P-Shine-Maniküre?</h2>
<p>P-Shine ist eine japanische Poliermethode für Naturnägel. Das klassische System arbeitet mit Paste, Puder und Polierkissen. Die Nageloberfläche erhält dadurch Glanz, und der eigene Farbton des Nagels bleibt sichtbar. Das passt auch zu sehr kurzen Nägeln oder einem zurückhaltenden Look für den Alltag.</p>
<p>In der Preisliste stehen P-Shine und die klassische Maniküre als eigene Positionen. Wenn Sie auch die Länge oder Form ändern und die Nagelhaut pflegen lassen möchten, geben Sie das bei der Buchung an. So kann das Studio die gewünschte Kombination einplanen.</p>
<h2>Was kann Gel-Lack auf dem Naturnagel?</h2>
<p>Gel-Lack bildet eine Farbschicht auf dem Naturnagel und härtet in einer Lampe aus. Sie können einen transparenten Rosaton, eine kräftige Farbe oder weiße French-Spitzen wählen. Die Länge bleibt Ihre eigene. Wer die Nägel verlängern möchte, findet dafür die Leistungen unter <a href="/gelove-akrylove-nehty-praha-2/">Gel- und Acrylnägel</a>.</p>
<p>Das ICONO STUDIO bietet Maniküre mit Gellak sowie mit CND Shellac an. Beide stehen mit eigenem Preis in der Liste. Für die spätere Entfernung ist die Information hilfreich, welches Produkt auf den Nägeln ist. Wenn Sie es nicht wissen, geben Sie das bei der Buchung einfach an.</p>
${fig(site.photos.nails, 'photos.nails', 'Maniküre im ICONO STUDIO in Prag 2.')}
<h2>Was kosten P-Shine und Gel-Lack in Prag 2?</h2>
<p>Im ICONO STUDIO ist P-Shine mit ${price('zd-pshine')} aufgeführt. Die Maniküre mit Gellak kostet ${price('man-gellak')}, die Maniküre mit CND Shellac ${price('man-cnd')}. Für die Entfernung vorhandener Produkte und für zusätzliche Leistungen gelten die jeweiligen Positionen der <a href="/cenik/#cenik-manikura">Preisliste</a>.</p>
${table('Maniküre und Preise im ICONO STUDIO', ['Position', 'Preis', 'Wofür geeignet?'], compareRows(
  ['P-Shine', 'Klassische Maniküre', 'Maniküre mit Gellak', 'Maniküre mit CND Shellac'],
  ['Natürlicher Glanz auf freien Naturnägeln', 'Nagelform und Nagelhautpflege', 'Farbe auf der eigenen Nagellänge', 'Farblack im CND-System'],
))}
<h2>Welche Variante passt zu Ihrem Alltag?</h2>
<p>Wenn Sie im Beruf einen natürlichen Look bevorzugen, ist P-Shine eine Möglichkeit, den Nägeln Glanz zu geben und den eigenen Farbton sichtbar zu lassen. Wer zusätzlich eine gleichmäßige Länge möchte, kann die Form bei einer klassischen Maniküre anpassen lassen. Wie lange der Glanz sichtbar bleibt, hängt von der Beanspruchung ab.</p>
<p>Wenn Sie sich ein bestimmtes Rot, eine helle French-Spitze oder ein Design für einen Anlass wünschen, wählen Sie Gel-Lack. Schicken Sie vorab ein Foto, falls das Design aufwendig ist. Das Studio kann den Zeitbedarf und mögliche Zusatzkosten besser abschätzen, wenn es das Motiv kennt.</p>
<h2>Was tun, wenn noch Gel-Lack auf den Nägeln ist?</h2>
<p>Geben Sie beim Buchen an, ob Lack oder eine Modellage entfernt werden soll. Die Entfernung von Gellak kostet laut Preisliste ${price('ost-odstr-lak', 'Gellak')}, die von Shellac ${price('ost-odstr-lak', 'Shellac')}, die von Kunstnägeln ${price('ost-odstr-umele')}. Anschließend lässt sich der gewünschte neue Terminablauf abstimmen.</p>
<p>Wenn Sie das Produkt nicht kennen, reicht zunächst eine Beschreibung. Ein Foto von oben und gegebenenfalls von der Seite hilft, herausgewachsene Ränder oder abgelöste Stellen zu beurteilen. Lassen Sie vorhandenes Material für die Beurteilung am Nagel.</p>
<h2>So beschreiben Sie Ihren Wunsch bei der Buchung</h2>
<p>Nennen Sie die vorhandene Beschichtung, die gewünschte Länge und das Finish. Zum Beispiel: „Ich habe noch Gel-Lack und möchte danach kurze Nägel mit natürlichem Glanz.“ Oder: „Meine Nägel sind unlackiert und ich hätte gern helle French-Spitzen.“ Bei einem konkreten Farbwunsch hilft eine Aufnahme bei Tageslicht.</p>
<p>Das Studio liegt auf der Bělehradská 77 in Prag 2, nahe der Metrostation I. P. Pavlova. Zur Vorbereitung finden Sie die <a href="/manikura-praha-2/">Maniküre-Leistungen</a> und Beispiele in der <a href="/nail-studio-praha-2/#nase-prace">Nagelgalerie des Studios</a>.</p>`,
      faq: () => [
        { q: 'Funktioniert P-Shine bei kurzen Nägeln?', a: 'Ja. Poliert wird der eigene Nagel. Die vorhandene Länge bleibt dabei erhalten.' },
        { q: 'Ist die Entfernung von Gel-Lack im Preis von P-Shine enthalten?', a: 'P-Shine und die Entfernung stehen als eigene Positionen in der Preisliste. Geben Sie bei der Terminbuchung an, wenn noch Lack vorhanden ist.' },
        { q: 'Ist P-Shine dasselbe wie transparenter Gel-Lack?', a: 'Bei P-Shine wird der Naturnagel poliert. Transparenter Gel-Lack bildet eine in der Lampe ausgehärtete Schicht.' },
      ],
    },
  },
  {
    id: 'gel-nail-fill',
    csSlug: fillSlug,
    category: 'nails',
    published,
    modified: published,
    services: [extensionService],
    en: {
      slug: 'gel-nail-fill-prague',
      crumb: 'Gel Nail Fill in Prague',
      teaser: 'When an infill is enough, when to ask for a repair and how to book if your first set was done elsewhere.',
      title: 'Gel Nail Fill in Prague 2: Prices and Timing | ICONO',
      description: 'Planning a gel nail fill in Prague 2? See ICONO STUDIO prices for an infill with colour, a new set or removal, and learn what to mention when booking.',
      h1: 'Gel Nail Fill in Prague 2: When to Book and What It Costs',
      about: 'Gel and acrylic nail fills, repairs and replacement sets',
      keyword: ['gel nail fill Prague', 'gel nail infill'],
      sources: refillSources,
      image: site.photos.showcase[refillImage].src1200,
      tldr: () => `A gel or acrylic nail infill with colour costs ${price('mod-dopl')} at ICONO STUDIO in Prague 2. Book a fill for visible regrowth if the current enhancement is still well attached. If one nail is broken, ask about a single-nail service. For widespread lifting or a major change in shape, ask the studio to assess the set before booking.`,
      body: () => `
<h2>What happens during a gel nail infill?</h2>
<p>A nail infill maintains an existing gel or acrylic enhancement as the natural nail grows. The technician checks the condition of the old material, prepares the grown-out area and adjusts the structure where needed. A fill with colour also gives you a chance to change the shade while keeping much of the existing set.</p>
<p>The support built into the enhancement moves forward as the nail grows. A professional rebalance can restore the proportions of the nail as well as fill the gap near the cuticle. The approach depends on the system on your nails and whether the original material has lifted.</p>
<h2>How much does a gel nail fill cost in Prague 2?</h2>
<p>At ICONO STUDIO, a gel or acrylic infill with colour is ${price('mod-dopl')}, compared with ${price('mod-nove')} for a new gel or acrylic set with colour. Removal and decorative work are separate price list items. Mention removal or a detailed design when booking so the studio can confirm your appointment needs.</p>
${table('Gel and acrylic nail services at ICONO STUDIO', ['Service', 'Price', 'When to ask for it'], refillRows(
  ['Gel or acrylic infill with colour', 'New gel or acrylic set with colour', 'Single-nail service', 'Artificial nail removal'],
  ['Grown-out set that is still well attached', 'First set or substantial change in length or shape', 'One damaged or broken nail', 'You want to take off the existing enhancement'],
))}
<h2>How do you know it is time for a fill?</h2>
<p>At ICONO STUDIO a fill is usually booked after two to four weeks. Visible growth at the cuticle or a change in how the nails feel are practical signs. Natural nails grow at different rates, and the length and condition of your set can change when your next appointment makes sense.</p>
<p>If a corner catches on clothing, the material is lifting or a nail has cracked, contact the studio before your planned appointment. Tell us how many nails are affected and show the damage from above and from the side. This helps the studio allow time for an individual nail or a more extensive service.</p>
<h2>When is a repair or new set a better booking?</h2>
<ul class="post-list">
<li><strong>The set is attached, with visible regrowth.</strong> Ask for a fill. Say if you want a shorter length or a new colour.</li>
<li><strong>One nail has broken.</strong> Ask about the single-nail service. The technician can assess whether just the enhancement is damaged.</li>
<li><strong>Several nails are lifting, or the new shape is very different.</strong> Send a photo before booking. Depending on the set, you may need more work or a replacement set.</li>
<li><strong>You want to go back to your own nails.</strong> Ask about removing the enhancement and book a <a href="/manikura-praha-2/">manicure on your natural nails</a> if that is the finish you want.</li>
</ul>
${figNail(refillImage, 'Burgundy nail art from the ICONO STUDIO gallery for colour inspiration.')}
<h2>Can another salon’s gel or acrylic set be filled?</h2>
<p>It depends on the material and how well it is attached. If you know when the set was applied and what was used, tell the studio when booking. Mention full-cover Gel X tips if you have them. Unknown material, several lifted nails or a large change in shape may require a different service from a standard fill.</p>
<p>When you are visiting Prague and need a fix before leaving, give the date you can come in and describe your priority. “Repair one broken nail while keeping the existing colour” is a different booking from “remove the old set and start again.” You can check the <a href="/en/guides/nail-salon-prague-prices/">English guide to nail salon prices</a> before choosing.</p>
<h2>What information helps when booking in Prague 2?</h2>
<p>Send the age of the current set, the material if you know it, the number of nails affected, and what you want to keep or change. A photo from above and one from the side make length, shape and visible lifting easier to see. Send a design reference separately if you want more than one colour.</p>
<p>ICONO STUDIO is at number 77 on Bělehradská, near I. P. Pavlova in Prague 2. See <a href="/gelove-akrylove-nehty-praha-2/">gel and acrylic nail services</a>, then check the <a href="/cenik/#cenik-modelace">current price list</a> or browse the <a href="/nail-studio-praha-2/#nase-prace">nail gallery</a> for colour ideas.</p>`,
      faq: () => [
        { q: 'Is colour included in the infill price?', a: `Yes. The listed gel or acrylic infill includes colour and costs ${price('mod-dopl')}. More detailed decoration is listed separately.` },
        { q: 'Can I fill ordinary gel polish on natural nails?', a: 'The infill in the studio price list is for an existing gel or acrylic enhancement. If you wear gel polish on bare natural nails, book a gel polish manicure and mention that you already have colour on.' },
        { q: 'How much is artificial nail removal?', a: `Artificial nail removal is listed at ${price('ost-odstr-umele')}. Mention an existing set if you want removal and a new set at the same appointment.` },
      ],
    },
    de: {
      slug: 'gelnaegel-auffuellen-prag',
      crumb: 'Gelnägel auffüllen in Prag',
      teaser: 'Wann Auffüllen genügt, was eine Reparatur kostet und was bei einer Modellage aus einem anderen Studio wichtig ist.',
      title: 'Gelnägel auffüllen in Prag 2: Preise & Termin | ICONO',
      description: 'Gelnägel auffüllen in Prag 2? Preise für Auffüllen mit Farbe, Neumodellage und Entfernung im ICONO STUDIO. Erfahren Sie, wann welche Leistung passt.',
      h1: 'Gelnägel auffüllen in Prag 2: Wann lohnt es sich und was kostet es?',
      about: 'Auffüllen, Reparatur und Neumodellage von Gel- und Acrylnägeln',
      keyword: ['Gelnägel auffüllen Prag', 'Auffüllen mit Farbe'],
      sources: refillSources,
      image: site.photos.showcase[refillImage].src1200,
      tldr: () => `Im ICONO STUDIO in Prag 2 kostet das Auffüllen von Gel- oder Acrylnägeln mit Farbe ${price('mod-dopl')}. Es eignet sich, wenn die Nägel herausgewachsen sind und die vorhandene Modellage gut haftet. Bei einem gebrochenen Nagel fragen Sie nach einer Einzelreparatur. Bei mehreren abgelösten Stellen lässt sich der passende Termin am besten vorab abstimmen.`,
      body: () => `
<h2>Was passiert beim Auffüllen von Gelnägeln?</h2>
<p>Beim Auffüllen wird eine vorhandene Modellage an den nachgewachsenen Naturnagel angepasst. Die Nageldesignerin beurteilt zuerst den Halt des Materials und die Form. Der herausgewachsene Bereich wird ergänzt, und bei Bedarf wird der Aufbau neu ausbalanciert. Bei einem Termin mit Farbe kann auch der Farbton gewechselt werden.</p>
<p>Mit dem Nagelwachstum wandert der tragende Bereich der Modellage nach vorn. Eine professionelle Anpassung berücksichtigt deshalb sowohl den sichtbaren Ansatz an der Nagelhaut als auch die Proportionen des Nagels. Welche Arbeit nötig ist, hängt von der Länge, dem Material und dem Zustand des Sets ab.</p>
<h2>Was kostet Gelnägel auffüllen in Prag 2?</h2>
<p>Im ICONO STUDIO kostet das Auffüllen von Gel- oder Acrylnägeln mit Farbe ${price('mod-dopl')}. Eine Neumodellage mit Farbe ist mit ${price('mod-nove')} aufgeführt. Für Entfernung und aufwendiges Nageldesign gelten eigene Positionen. Klären Sie bei der Buchung, was bei Ihrem Termin zusammen eingeplant werden soll.</p>
${table('Preise für Gel- und Acrylnägel im ICONO STUDIO', ['Leistung', 'Preis', 'Wann anfragen?'], refillRows(
  ['Gel oder Acryl auffüllen mit Farbe', 'Gel- oder Acryl-Neumodellage mit Farbe', 'Einzelnen Nagel bearbeiten', 'Kunstnägel entfernen'],
  ['Herausgewachsene, gut haftende Modellage', 'Erstes Set oder größere Änderung von Länge oder Form', 'Ein Nagel ist beschädigt oder gebrochen', 'Die vorhandene Modellage soll entfernt werden'],
))}
<h2>Wann ist es Zeit für einen Auffülltermin?</h2>
<p>Im ICONO STUDIO wird das Auffüllen meist nach zwei bis vier Wochen eingeplant. Ein sichtbarer Ansatz an der Nagelhaut und eine veränderte Form sind praktische Hinweise. Da Naturnägel unterschiedlich schnell wachsen, lässt sich der nächste Termin am besten nach Länge und Zustand Ihrer Modellage planen.</p>
<p>Wenn ein Rand an der Kleidung hängen bleibt, sich Material löst oder ein Nagel reißt, melden Sie sich frühzeitig beim Studio. Ein Foto von oben und eines von der Seite helfen bei der Einschätzung. Schreiben Sie dazu, wie viele Nägel betroffen sind.</p>
<h2>Auffüllen, Einzelreparatur oder neues Set?</h2>
<ul class="post-list">
<li><strong>Die Modellage haftet, nur der Ansatz ist sichtbar.</strong> Fragen Sie nach einem Auffülltermin und nennen Sie einen Farbwechsel oder eine gewünschte Kürzung.</li>
<li><strong>Ein einzelner Nagel ist gebrochen.</strong> Fragen Sie nach der Bearbeitung eines einzelnen Nagels. Die Nageldesignerin prüft, wie weit der Bruch reicht.</li>
<li><strong>Mehrere Nägel lösen sich oder Sie möchten eine ganz andere Form.</strong> Schicken Sie vorab ein Foto. Dann lässt sich besser abschätzen, ob eine Neumodellage sinnvoll ist.</li>
<li><strong>Sie möchten zurück zum Naturnagel.</strong> Buchen Sie die Entfernung und fragen Sie bei Bedarf nach einer anschließenden <a href="/manikura-praha-2/">klassischen Maniküre</a>.</li>
</ul>
${figNail(refillImage, 'Bordeauxrotes Design aus der Galerie des ICONO STUDIO als Farbinspiration.')}
<h2>Kann eine Modellage aus einem anderen Studio aufgefüllt werden?</h2>
<p>Das hängt vom Material und von der Haftung ab. Sagen Sie bei der Buchung, wann das Set gemacht wurde und ob Sie Gel, Acryl oder vollflächige Gel-X-Tips tragen. Bei unbekanntem Material, mehreren abgelösten Stellen oder einer größeren Formänderung kann ein anderer Terminablauf erforderlich sein.</p>
<p>Wenn Sie nur kurz in Prag sind, nennen Sie den gewünschten Tag und Ihre Priorität. Ein gebrochener Nagel bei sonst gut sitzender Modellage ist ein anderer Termin als eine komplette Entfernung mit anschließendem Neuaufbau. Weitere Leistungen finden Sie im <a href="/de/ratgeber/nagelstudio-prag-preise/">deutschen Ratgeber zu Nagelstudio-Preisen</a>.</p>
<h2>Welche Angaben braucht das Studio bei der Buchung?</h2>
<p>Schreiben Sie, wie alt das Set ist, welches Material verwendet wurde, welche Nägel betroffen sind und wie das Ergebnis aussehen soll. Zum Beispiel: „Ich habe Gel aus einem anderen Studio, an einem Nagel löst sich der Rand und die Länge soll bleiben.“ Falls Sie ein bestimmtes Design möchten, schicken Sie dafür eine eigene Vorlage.</p>
<p>Das ICONO STUDIO befindet sich auf der Bělehradská 77 in Prag 2 an der Metrostation I. P. Pavlova. Vor der Buchung können Sie die <a href="/gelove-akrylove-nehty-praha-2/">Leistungen für Gel- und Acrylnägel</a>, die <a href="/cenik/#cenik-modelace">Preisliste</a> und Beispiele in der <a href="/nail-studio-praha-2/#nase-prace">Nagelgalerie</a> ansehen.</p>`,
      faq: () => [
        { q: 'Ist die Farbe beim Auffüllen im Preis enthalten?', a: `Ja. Auffüllen von Gel- oder Acrylnägeln mit Farbe kostet ${price('mod-dopl')}. Aufwendige Verzierungen stehen separat in der Preisliste.` },
        { q: 'Lässt sich Gel-Lack auf dem Naturnagel auffüllen?', a: 'Auffüllen bezeichnet hier die Pflege einer Gel- oder Acrylmodellage. Bei Gel-Lack auf eigenen Nägeln buchen Sie eine Maniküre mit Gel-Lack und geben an, dass noch Farbe vorhanden ist.' },
        { q: 'Was kostet es, Kunstnägel entfernen zu lassen?', a: `Die Entfernung von Kunstnägeln kostet laut Preisliste ${price('ost-odstr-umele')}. Geben Sie bei der Buchung an, wenn Sie danach gleich ein neues Set möchten.` },
      ],
    },
  },
];
