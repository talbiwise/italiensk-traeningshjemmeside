import type { SrChapter } from './dsl'
import { STORIES_A0 } from './stories/a0'
import { STORIES_A1 } from './stories/a1'
import { STORIES_A2 } from './stories/a2'
import { STORIES_B1 } from './stories/b1'
import { STORIES_B2 } from './stories/b2'
import { STORIES_C1 } from './stories/c1'
import type { CefrLevel } from '../lib/levels'

// «Ida u Beogradu»: fire små kapitler på serbisk A0, skrevet af Claude. Kun nutid, korte sætninger og de samme to personer.
// 4 nøgleord per kapitel, hvert mindst 3 gange, og mindst halvdelen kommer igen i næste kapitel (testet).
// Kapitel-id'er og øvelsernes rækkefølge må ikke ændres (`sr:lw:<kapitel>:<nr>`, læst: `sr:read:<kapitel>`).

const wiki = (title: string, page: string) => ({ title, url: `https://it.wikipedia.org/wiki/${page}` })

export const SR_SERIES: Partial<Record<CefrLevel, { title: string; intro: string }>> = {
  A0: { title: 'Ida u Beogradu', intro: 'Ida er fra Danmark og er i Beograd for første gang. Der møder hun Marko.' },
  A1: { title: 'Ida i novi stan', intro: 'Ida kommer tilbage til Beograd for at lære serbisk. Hun lejer en lejlighed hos gospođa Nada og får nye naboer.' },
  A2: { title: 'Pismo iz lifta', intro: 'Elevatoren bliver endelig repareret, og bag knapperne ligger et gammelt brev. Hvem er Mira?' },
  B1: { title: 'Knjižara na uglu', intro: 'Den lille boghandel, hvor Ida arbejder om lørdagen, skal lukke. Samtidig får Marko et tilbud fra Wien.' },
  B2: { title: 'Vasina harmonika', intro: 'Tre dage før Jovanas bryllup er Vasas gamle harmonika væk. I kassen ligger der fem kilo kartofler.' },
  C1: { title: 'Koverat bez marke', intro: 'I en gammel digtsamling finder Ida et brev, som aldrig blev afleveret. Hr. Petrović siger, at hun skal smide det ud.' },
}

const FIRST: Omit<SrChapter, 'level'>[] = [
  {
    id: 'ida-1',
    title: 'Zdravo, Beograde!',
    photos: [{ key: 'skadarlija', after: 0 }, { key: 'tri-sesira', after: 3 }],
    paragraphs: [
      'Ovo je Ida. Ona je iz Danske. Danas je prvi put u Beogradu. Beograd je veliki grad. Grad je lep.',
      'Ida je u ulici Skadarlija. Ulica je stara i lepa. Ovde su restorani, muzika i cveće.',
      '– Zdravo! – kaže jedan mladić. – Ja sam Marko. Kako se zoveš?\n– Ja sam Ida.\n– Drago mi je! Odakle si?\n– Iz Danske. A ti?\n– Ja sam iz Beograda.',
      '– Da li je ovo tvoja ulica? – pita Ida.\n– Jeste. Ja stanujem ovde – kaže Marko.\n– Ulica je veoma lepa! A gde je reka?\n– Reka nije daleko. Idemo sutra?\n– Može!',
      'Ida je umorna, ali nije sama. Ovde je dobro. Zdravo, grade! Zdravo, Beograde!',
    ],
    translations: [
      'Det her er Ida. Hun er fra Danmark. I dag er hun i Beograd for første gang. Beograd er en stor by. Byen er smuk.',
      'Ida er i gaden Skadarlija. Gaden er gammel og smuk. Her er restauranter, musik og blomster.',
      '– Hej! siger en ung mand. – Jeg er Marko. Hvad hedder du?\n– Jeg er Ida.\n– Rart at møde dig! Hvor kommer du fra?\n– Fra Danmark. Og du?\n– Jeg er fra Beograd.',
      '– Er det her din gade? spørger Ida.\n– Ja, det er det. Jeg bor her, siger Marko.\n– Gaden er meget smuk! Og hvor er floden?\n– Floden er ikke langt væk. Skal vi gå derhen i morgen?\n– Ja, gerne!',
      'Ida er træt, men hun er ikke alene. Her er godt. Hej, by! Hej, Beograd!',
    ],
    keys: [
      { lemma: 'grad', da: 'by (hankøn)', forms: ['grad', 'grade'] },
      { lemma: 'ulica', da: 'gade (hunkøn)', forms: ['ulica', 'ulici'] },
      { lemma: 'lep', da: 'smuk, pæn', forms: ['lep', 'lepa', 'lepo'] },
      { lemma: 'ovde', da: 'her', forms: ['ovde'] },
    ],
    words: {
      ovo: 'det her', je: ['er', 'biti'], ida: 'Ida', ona: 'hun', iz: 'fra', danske: ['Danmark', 'Danska'], danas: 'i dag', 'prvi put': 'første gang', u: 'i', beogradu: ['Beograd', 'Beograd'], beograd: 'Beograd',
      veliki: ['stor', 'velik'], skadarlija: 'Skadarlija, en gammel gade med restauranter', stara: ['gammel', 'star'], i: 'og', su: ['er (de)', 'biti'], restorani: ['restauranter', 'restoran'], muzika: 'musik', cveće: 'blomster',
      kaže: ['siger', 'kazati'], jedan: 'en', mladić: 'ung mand', ja: 'jeg', sam: ['er (jeg)', 'biti'], marko: 'Marko', 'kako se zoveš': 'hvad hedder du', 'drago mi je': 'rart at møde dig', odakle: 'hvorfra',
      si: ['er (du)', 'biti'], a: 'og (hvad med)', ti: 'du', beograda: ['Beograd', 'Beograd'], 'da li': 'gør sætningen til et spørgsmål', tvoja: ['din', 'tvoj'], pita: ['spørger', 'pitati'], jeste: ['ja, det er det', 'biti'],
      stanujem: ['jeg bor', 'stanovati'], veoma: 'meget', gde: 'hvor', reka: 'flod', nije: ['er ikke', 'biti'], daleko: 'langt væk', idemo: ['vi går, lad os gå', 'ići'], sutra: 'i morgen', može: 'ja, gerne', umorna: ['træt', 'umoran'],
      ali: 'men', sama: ['alene', 'sam'], dobro: 'godt', zdravo: 'hej', beograde: ['Beograd! (når man taler til byen)', 'Beograd'],
    },
    questions: [
      { q: 'Hvor kommer Ida fra?', a: 'Hun er fra Danmark: iz Danske.' },
      { q: 'Hvordan er gaden Skadarlija?', a: 'Gammel og smuk: stara i lepa.' },
      { q: 'Hvad skal Ida og Marko i morgen?', a: 'Gå ned til floden.' },
    ],
    facts: 'Skadarlija er en virkelig gade i Beograd med brosten og restauranter. Ida og Marko er digtet.',
    sources: [wiki('Skadarlija (italiensk Wikipedia)', 'Skadarlija')],
    exercises: [
      { da: 'Novi Sad er en smuk by.', task: 'Novi Sad je lep ___.', answers: ['grad'], explain: 'Grad er «by». Lep uden endelse viser, at ordet er hankøn.' },
      { da: 'Min gade er lille.', task: 'Moja ___ je mala.', answers: ['ulica'], explain: 'Ulica er «gade». Den er hunkøn, derfor moja og mala.' },
      { da: 'Floden er smuk.', task: 'Reka je ___.', answers: ['lepa'], explain: 'Reka er hunkøn, derfor lepa. Ved hankøn er det lep og ved intetkøn lepo.' },
      { da: 'Jeg bor her.', task: 'Ja stanujem ___.', answers: ['ovde'], explain: 'Ovde er «her». Ordet bøjes ikke.' },
    ],
  },
  {
    id: 'ida-2',
    title: 'Reka i tvrđava',
    photos: [{ key: 'tvrdjava', after: 0 }, { key: 'usce', after: 3 }, { key: 'ruzica', after: 4 }],
    paragraphs: [
      'Danas je lep dan. Ida i Marko su na Kalemegdanu. Kalemegdan je veliki park. Ovde je i tvrđava.',
      '– Tvrđava je stara – kaže Marko. – Veoma stara!\n– I velika – kaže Ida.',
      'Ida gleda dole.\n– Šta je ono?\n– To je reka.\n– Jedna reka?\n– Ne, dve! Ovo je Sava, a ono je Dunav.\n– Da li je Dunav velika reka?\n– Jeste, veoma velika.',
      'Ovde je i jedna mala crkva. Crkva je stara. Zidovi su zeleni.\n– Kako je lepo! – kaže Ida.',
      'Sada je pet sati. Ida je umorna.\n– Gde je kafić? – pita ona.\n– Kafić je blizu. Grad je veliki, ali kafić nije daleko! – kaže Marko.\nTvrđava je iza njih, a reka je mirna.',
    ],
    translations: [
      'I dag er det en smuk dag. Ida og Marko er på Kalemegdan. Kalemegdan er en stor park. Her er også fæstningen.',
      '– Fæstningen er gammel, siger Marko. – Meget gammel!\n– Og stor, siger Ida.',
      'Ida ser ned.\n– Hvad er det der?\n– Det er floden.\n– Én flod?\n– Nej, to! Det her er Sava, og det der er Donau.\n– Er Donau en stor flod?\n– Ja, meget stor.',
      'Her er også en lille kirke. Kirken er gammel. Murene er grønne.\n– Hvor er her smukt! siger Ida.',
      'Nu er klokken fem. Ida er træt.\n– Hvor er der en café? spørger hun.\n– Caféen er tæt på. Byen er stor, men caféen er ikke langt væk! siger Marko.\nFæstningen er bag dem, og floden er rolig.',
    ],
    keys: [
      { lemma: 'reka', da: 'flod (hunkøn)', forms: ['reka', 'reke'] },
      { lemma: 'tvrđava', da: 'fæstning (hunkøn)', forms: ['tvrđava'] },
      { lemma: 'star', da: 'gammel', forms: ['star', 'stara', 'staro'] },
      { lemma: 'velik', da: 'stor', forms: ['velik', 'veliki', 'velika', 'veliko'] },
    ],
    words: {
      danas: 'i dag', je: ['er', 'biti'], lep: 'smuk', dan: 'dag', ida: 'Ida', i: 'og, også', marko: 'Marko', su: ['er (de)', 'biti'], na: 'på', kalemegdanu: ['Kalemegdan', 'Kalemegdan'], kalemegdan: 'Kalemegdan, parken ved fæstningen', park: 'park', ovde: 'her',
      kaže: ['siger', 'kazati'], veoma: 'meget', gleda: ['ser', 'gledati'], dole: 'ned', šta: 'hvad', ono: 'det der', to: 'det', jedna: ['en', 'jedan'], ne: 'nej', dve: ['to (hunkøn)', 'dva'], ovo: 'det her', sava: 'floden Sava', a: 'og, men', dunav: 'Donau',
      'da li': 'gør sætningen til et spørgsmål', jeste: ['ja, det er den', 'biti'], mala: ['lille', 'mali'], crkva: 'kirke', zidovi: ['mure', 'zid'], zeleni: ['grønne', 'zelen'], kako: 'hvor, hvordan', lepo: ['smukt', 'lep'], sada: 'nu', 'pet sati': 'klokken fem',
      umorna: ['træt', 'umoran'], gde: 'hvor', kafić: 'café', pita: ['spørger', 'pitati'], ona: 'hun', blizu: 'tæt på', grad: 'by', ali: 'men', nije: ['er ikke', 'biti'], daleko: 'langt væk', iza: 'bag', njih: ['dem', 'oni'], mirna: ['rolig', 'miran'],
    },
    questions: [
      { q: 'Hvad hedder de to floder?', a: 'Sava og Dunav (Donau).' },
      { q: 'Hvordan er kirken?', a: 'Lille og gammel, med grønne mure.' },
      { q: 'Hvorfor vil Ida på café?', a: 'Hun er træt: umorna.' },
    ],
    facts: 'Fæstningen i Beograd ligger i parken Kalemegdan, hvor Sava løber ud i Donau. Den lille kirke er Ružica, hvor murene er dækket af vedbend. Ida og Marko er digtet.',
    sources: [wiki('Fæstningen i Beograd (italiensk Wikipedia)', 'Fortezza_di_Belgrado'), wiki('Kirken Ružica (italiensk Wikipedia)', 'Chiesa_Ru%C5%BEica')],
    exercises: [
      { da: 'Donau er en flod.', task: 'Dunav je ___.', answers: ['reka'], explain: 'Reka er «flod». Der er intet ord for «en», når det bare er en oplysning.' },
      { da: 'Hvor er fæstningen?', task: 'Gde je ___?', answers: ['tvrđava'], explain: 'Tvrđava er «fæstning», med đ. Der er ingen bestemt form, så det er både «fæstning» og «fæstningen».' },
      { da: 'Min by er gammel.', task: 'Moj grad je ___.', answers: ['star'], explain: 'Grad er hankøn, derfor star uden endelse. Ved hunkøn er det stara.' },
      { da: 'Gaden er stor.', task: 'Ulica je ___.', answers: ['velika'], explain: 'Ulica er hunkøn, derfor velika.' },
    ],
  },
  {
    id: 'ida-3',
    title: 'Kafa i hram',
    photos: [{ key: 'kafic', after: 0 }, { key: 'hram', after: 3 }],
    paragraphs: [
      'Ida i Marko su u kafiću. Kafić je mali i topao.\n– Dobar dan! Izvolite? – kaže konobar.\n– Dve kafe, molim – kaže Marko.',
      'Ovo je domaća kafa.\n– Polako! – kaže Marko. – Kafa je veoma topla.\n– Dobra je! – kaže Ida. – Da li je ovo tvoj kafić?\n– Nije moj, ali sam uvek ovde.',
      'Posle kafe idu dalje.\n– Šta je ono? – pita Ida.\n– To je Hram Svetog Save. Hram je velik i beo.',
      '– Da li je hram star?\n– Nije. Tvrđava je stara, a hram je nov.',
      'Unutra je tiho i toplo. Hram je pun zlata. Ida gleda gore i ne govori ništa.\n– Lepo je – kaže ona posle.',
    ],
    translations: [
      'Ida og Marko er på café. Caféen er lille og varm.\n– Goddag! Hvad skulle det være? siger tjeneren.\n– To kaffe, tak, siger Marko.',
      'Det her er tyrkisk kaffe.\n– Rolig! siger Marko. – Kaffen er meget varm.\n– Den er god! siger Ida. – Er det her din café?\n– Den er ikke min, men jeg er her altid.',
      'Efter kaffen går de videre.\n– Hvad er det der? spørger Ida.\n– Det er Sankt Savas kirke. Kirken er stor og hvid.',
      '– Er kirken gammel?\n– Nej. Fæstningen er gammel, men kirken er ny.',
      'Indenfor er der stille og varmt. Kirken er fuld af guld. Ida ser op og siger ingenting.\n– Her er smukt, siger hun bagefter.',
    ],
    keys: [
      { lemma: 'hram', da: 'stor kirke, tempel (hankøn)', forms: ['hram'] },
      { lemma: 'kafić', da: 'café (hankøn)', forms: ['kafić', 'kafiću'] },
      { lemma: 'kafa', da: 'kaffe (hunkøn)', forms: ['kafa', 'kafe', 'kafu'] },
      { lemma: 'topao', da: 'varm', forms: ['topao', 'topla', 'toplo'] },
    ],
    words: {
      ida: 'Ida', i: 'og', marko: 'Marko', su: ['er (de)', 'biti'], u: 'i, på', je: ['er', 'biti'], mali: 'lille', 'dobar dan': 'goddag', izvolite: 'værsgo, hvad skulle det være', kaže: ['siger', 'kazati'], konobar: 'tjener', dve: ['to (hunkøn)', 'dva'], molim: 'tak (når man beder om noget)',
      ovo: 'det her', domaća: ['hjemmelavet; om kaffe: tyrkisk', 'domaći'], polako: 'rolig, langsomt', veoma: 'meget', dobra: ['god', 'dobar'], 'da li': 'gør sætningen til et spørgsmål', tvoj: 'din', nije: ['er ikke', 'biti'], moj: 'min', ali: 'men', sam: ['er (jeg)', 'biti'], uvek: 'altid', ovde: 'her',
      posle: 'efter, bagefter', idu: ['går (de)', 'ići'], dalje: 'videre', šta: 'hvad', ono: 'det der', pita: ['spørger', 'pitati'], to: 'det', 'hram svetog save': 'Sankt Savas kirke', velik: 'stor', beo: 'hvid', star: 'gammel', tvrđava: 'fæstning', stara: ['gammel', 'star'], a: 'men, og', nov: 'ny',
      unutra: 'indenfor', tiho: ['stille', 'tih'], pun: 'fuld', zlata: ['guld', 'zlato'], gleda: ['ser', 'gledati'], gore: 'op', 'ne govori ništa': ['siger ingenting', 'govoriti'], lepo: ['smukt', 'lep'], ona: 'hun',
    },
    questions: [
      { q: 'Hvad bestiller Marko?', a: 'To kaffe: dve kafe.' },
      { q: 'Er kirken gammel?', a: 'Nej, den er ny. Det er fæstningen, der er gammel.' },
      { q: 'Hvad er der inde i kirken?', a: 'Den er fuld af guld, og der er stille og varmt.' },
    ],
    facts: 'Hram Svetog Save er en af verdens største ortodokse kirker. Byggeriet begyndte i 1935 og trak ud i mange årtier, og indenfor er der store mosaikker med guld. Caféen og personerne er digtet.',
    sources: [wiki('Hram Svetog Save (italiensk Wikipedia)', 'Tempio_di_San_Sava')],
    exercises: [
      { da: 'Kirken er ny.', task: '___ je nov.', answers: ['hram'], explain: 'Hram er en stor kirke eller et tempel. En almindelig kirke hedder crkva, men den er hunkøn, og nov viser hankøn.' },
      { da: 'Caféen er lille.', task: '___ je mali.', answers: ['kafić'], explain: 'Kafić er «café», med ć til sidst. Mali viser, at ordet er hankøn.' },
      { da: 'To kaffe, tak.', task: 'Dve ___, molim.', answers: ['kafe'], explain: 'Kafa bliver til kafe efter dve (to).' },
      { da: 'Teen er varm.', task: 'Čaj je ___.', answers: ['topao', 'vruć'], explain: 'Čaj er hankøn: topao. Ved hunkøn forsvinder o’et, og der kommer l: topla kafa. Vruć betyder meget varm og passer også.' },
    ],
  },
  {
    id: 'ida-4',
    title: 'Na pijaci',
    photos: [{ key: 'pijaca', after: 0 }, { key: 'pekara', after: 2 }, { key: 'burek', after: 3 }],
    paragraphs: [
      'Danas je subota. Ida i Marko su na pijaci. Pijaca je velika. Ovde ima svega: paradajz, paprika, jabuke i med.',
      '– Dobro jutro! Izvolite? – kaže jedna žena.\n– Dobro jutro! Koliko košta med? – pita Ida.\n– O, govorite srpski! – kaže žena.\n– Malo – kaže Ida. – Učim.',
      'Pored pijace je pekara. Pekara je mala, ali veoma dobra.\n– Šta je to? – pita Ida.\n– To je burek – kaže Marko. – Dva bureka, molim!',
      'Burek je topao. Kafa je topla.\n– Kakav je burek? – pita Marko.\n– Odličan! – kaže Ida.',
      '– Pijaca, pekara, topao burek i kafa. To je moja subota – kaže Marko.\n– Sada je i moja – kaže Ida.',
    ],
    translations: [
      'I dag er det lørdag. Ida og Marko er på markedet. Markedet er stort. Her er alt: tomater, peberfrugt, æbler og honning.',
      '– God morgen! Hvad skulle det være? siger en kvinde.\n– God morgen! Hvad koster honningen? spørger Ida.\n– Nå, De taler serbisk! siger kvinden.\n– Lidt, siger Ida. – Jeg er ved at lære det.',
      'Ved siden af markedet er der et bageri. Bageriet er lille, men meget godt.\n– Hvad er det? spørger Ida.\n– Det er burek, siger Marko. – To burek, tak!',
      'Bureken er varm. Kaffen er varm.\n– Hvordan er bureken? spørger Marko.\n– Fremragende! siger Ida.',
      '– Marked, bageri, varm burek og kaffe. Det er min lørdag, siger Marko.\n– Nu er det også min, siger Ida.',
    ],
    keys: [
      { lemma: 'pijaca', da: 'marked (hunkøn)', forms: ['pijaca', 'pijaci', 'pijace'] },
      { lemma: 'pekara', da: 'bageri (hunkøn)', forms: ['pekara'] },
      { lemma: 'burek', da: 'burek, lagdelt tærte med kød eller ost (hankøn)', forms: ['burek', 'bureka'] },
      { lemma: 'topao', da: 'varm', forms: ['topao', 'topla', 'toplo'] },
    ],
    words: {
      danas: 'i dag', je: ['er', 'biti'], subota: 'lørdag', ida: 'Ida', i: 'og, også', marko: 'Marko', su: ['er (de)', 'biti'], na: 'på', velika: ['stor', 'velik'], ovde: 'her', 'ima svega': ['der er alt muligt', 'imati'], paradajz: 'tomat, tomater', paprika: 'peberfrugt', jabuke: ['æbler', 'jabuka'], med: 'honning',
      'dobro jutro': 'god morgen', izvolite: 'værsgo, hvad skulle det være', kaže: ['siger', 'kazati'], jedna: ['en', 'jedan'], žena: 'kvinde', koliko: 'hvor meget', košta: ['koster', 'koštati'], pita: ['spørger', 'pitati'], o: 'åh, nå', govorite: ['taler', 'govoriti'], srpski: 'serbisk', malo: 'lidt', učim: ['jeg lærer', 'učiti'],
      pored: 'ved siden af', mala: ['lille', 'mali'], ali: 'men', veoma: 'meget', dobra: ['god', 'dobar'], šta: 'hvad', to: 'det', dva: 'to', molim: 'tak (når man beder om noget)', kafa: 'kaffe', kakav: 'hvordan, hvilken slags', odličan: 'fremragende', moja: ['min', 'moj'], sada: 'nu',
    },
    questions: [
      { q: 'Hvilken dag er det?', a: 'Lørdag: subota.' },
      { q: 'Hvad spørger Ida om på markedet?', a: 'Hvad honningen koster: Koliko košta med?' },
      { q: 'Hvad spiser de?', a: 'Varm burek fra bageriet ved siden af markedet.' },
    ],
    facts: 'Burek spiser man over hele Balkan, og markeder med frugt og grønt er en del af hverdagen i Beograd. Netop dette marked, bageriet og personerne er digtet.',
    sources: [wiki('Burek (italiensk Wikipedia)', 'Burek')],
    exercises: [
      { da: 'Hvor er markedet?', task: 'Gde je ___?', answers: ['pijaca'], explain: 'Pijaca er «marked» med frugt og grønt. Det minder om det italienske piazza.' },
      { da: 'Bageriet er her.', task: '___ je ovde.', answers: ['pekara'], explain: 'Pekara er «bageri» og er hunkøn.' },
      { da: 'To burek, tak.', task: 'Dva ___, molim.', answers: ['bureka'], explain: 'Burek er hankøn. Efter dva (to) får det -a: dva bureka.' },
      { da: 'Kaffen er varm.', task: 'Kafa je ___.', answers: ['topla', 'vruća'], explain: 'Kafa er hunkøn, derfor topla. Ved hankøn er det topao. Vruća betyder meget varm og passer også.' },
    ],
  },
]

export const SR_CHAPTERS: SrChapter[] = [...FIRST.map((c): SrChapter => ({ ...c, level: 'A0' })), ...STORIES_A0, ...STORIES_A1, ...STORIES_A2, ...STORIES_B1, ...STORIES_B2, ...STORIES_C1]

export const SR_CHAPTER_BY_ID = new Map(SR_CHAPTERS.map((c) => [c.id, { ...c, index: SR_CHAPTERS.filter((x) => x.level === c.level).indexOf(c), glosses: Object.fromEntries(Object.entries(c.words).map(([f, w]) => [f, typeof w === 'string' ? w : w[0]])) }]))

/** Grundformen til et ord i teksten. */
export function srLemma(chapterId: string) {
  const words = SR_CHAPTERS.find((c) => c.id === chapterId)!.words
  return (form: string) => { const w = words[form.toLowerCase()]; return typeof w === 'string' ? undefined : w?.[1] }
}

export const srReadKey = (id: string) => `sr:read:${id}`

export const SR_READING_RULES = [
  'Læs kapitlet en gang uden at slå alt op. Tryk på et ord, når du går i stå.',
  'Tryk på højttaleren for at høre historien, et afsnit eller et ord. Har din telefon ingen serbisk stemme, og det har en iPhone ikke, læser en kroatisk stemme op. Lydene er næsten de samme, men tonefaldet kan være lidt anderledes.',
  'Tryk på «Kyrillisk» under et afsnit, når du vil øve dig i at læse det med de andre bogstaver.',
  'De fremhævede nøgleord kommer igen mange gange. Bagefter øver du dem i nye sætninger.',
  'Læs gerne kapitlet igen en anden dag. Det giver mere end at læse det to gange i træk.',
]
