import { lettersIn, toCyrillic, type Letter } from './script'
import { FORMS, PERSONS, type FormKind } from './verb'
import type { CefrLevel } from '../lib/levels'

// Serbisk A0: øvelserne. Skrevet af Claude på ekavisk, som man taler i Beograd.
// Id'er må ikke ændres: status i databasen er knyttet til dem. Alle begynder med `sr:`.

export type SrArea = 'slova' | 'reci' | 'biti' | 'glagoli' | 'padezi' | 'recenice' | 'slusanje' | 'razgovori' | 'citanje'

export interface SrItem {
  id: string
  area: SrArea
  sub: string
  level: CefrLevel
  /** Dansk besked over opgaven. */
  da: string
  /** Serbisk tekst med ___, eller et kyrillisk ord, der skal læses. */
  task: string
  answers: string[]
  display: string
  explain: string
  /** Andre eksempler på det samme: serbisk og dansk. */
  more?: [string, string][]
  /** Svaret er en form af biti: hvilken række og person. */
  verb?: { kind: FormKind; person: number }
  /** Læseøvelse: det kyrilliske ord må ikke bare skrives af. */
  read?: boolean
  /** Hjælp før svaret. Må ikke afsløre det. */
  tip?: string
  /** Ordet i grundform, når det skal bøjes. Vises under opgaven. */
  base?: string
  /** To verber at vælge imellem, fx «čitati eller pročitati». Vises i stedet for grundformen, så svaret ikke røbes. */
  choice?: string
  /** Ordforråd: grundform og dansk. */
  vocabulary?: [string, string]
}

type Sentence = [id: string, da: string, task: string, answers: string, explain: string, tip: string, more?: [string, string][]]

// Bogstaver ---------------------------------------------------------------------------------------

const describe = (l: Letter) => l.kind === 'trap' ? `${l.cyr} er ${l.lat}, selv om det ligner ${l.looks}.` : `${l.cyr} er ${l.lat} (${l.sound}).`

/** Tre trin: bogstaver, du kender, dem, der snyder, og de nye. Ord på serbisk og dansk. */
const READ: Record<string, [string, string][]> = {
  kendte: [['mama', 'mor'], ['tata', 'far'], ['majka', 'mor'], ['jaje', 'æg'], ['oko', 'øje'], ['kako', 'hvordan'], ['tema', 'emne'], ['tako', 'sådan']],
  snyder: [['restoran', 'restaurant'], ['reka', 'flod'], ['nos', 'næse'], ['sat', 'ur, time'], ['sestra', 'søster'], ['ruka', 'hånd, arm'], ['hrana', 'mad'], ['vrata', 'dør'], ['most', 'bro'], ['more', 'hav'], ['sutra', 'i morgen'], ['trava', 'græs']],
  nye: [
    ['hleb', 'brød'], ['grad', 'by'], ['voda', 'vand'], ['đak', 'elev'], ['žena', 'kvinde'], ['zima', 'vinter'], ['pivo', 'øl'], ['mleko', 'mælk'], ['ključ', 'nøgle'],
    ['ljubav', 'kærlighed'], ['knjiga', 'bog'], ['apoteka', 'apotek'], ['kuća', 'hus'], ['kafa', 'kaffe'], ['cena', 'pris'], ['čaj', 'te'], ['džep', 'lomme'], ['šećer', 'sukker'],
    ['policija', 'politi'], ['pekara', 'bageri'], ['pošta', 'posthus'], ['ulaz', 'indgang'], ['izlaz', 'udgang'], ['bolnica', 'hospital'],
  ],
}

const SOUNDS: [word: string, letter: string, da: string, explain: string][] = [
  ['čaj', 'č', 'te', 'Č er det hårde tj. Č hører man tit først i ordet: čaj, čovek (menneske), čaša (glas).'],
  ['kuća', 'ć', 'hus', 'Ć er det bløde tj. Det kommer tit efter en vokal: kuća, noć, voće.'],
  ['šećer', 'š', 'sukker', 'Š er sj. Længere inde i ordet står ć, det bløde tj.'],
  ['žena', 'ž', 'kvinde', 'Ž er et sj med stemme, som j i det franske «jour».'],
  ['đak', 'đ', 'elev', 'Đ er et blødt dj. Skriv đ med streg, ikke d.'],
  ['džep', 'dž', 'lomme', 'Dž er det hårde dj, som i «jeans». Det skrives med to tegn, men er ét bogstav.'],
  ['ljubav', 'lj', 'kærlighed', 'Lj er ét bogstav på serbisk: l og j smeltet sammen.'],
  ['konj', 'nj', 'hest', 'Nj er ét bogstav: n og j smeltet sammen, som i «cognac».'],
  ['noć', 'ć', 'nat', 'Ć er det bløde tj. Noć og kuća har samme lyd.'],
  ['cena', 'c', 'pris', 'C er altid ts på serbisk, aldrig k eller s.'],
]

const slova: SrItem[] = [
  ...Object.entries(READ).flatMap(([sub, list]) => list.map(([word, da]): SrItem => {
    const notable = lettersIn(word).filter((l) => l.kind !== 'same')
    return {
      id: `sr:sl:${word}`, area: 'slova', sub, level: 'A0', da: 'Læs ordet, og skriv det med latinske bogstaver', task: toCyrillic(word).toUpperCase(),
      answers: [word], display: word, read: true,
      explain: `${word[0].toUpperCase()}${word.slice(1)} betyder «${da}». ${notable.length > 0 ? notable.map(describe).join(' ') : 'Alle bogstaverne ser ud og læses som på dansk.'}`,
    }
  })),
  ...SOUNDS.map(([word, letter, da, explain]): SrItem => ({
    id: `sr:ly:${word}`, area: 'slova', sub: 'lyde', level: 'A0', da: `«${da}». Hvilket bogstav mangler?`, task: word.replace(letter, '___'), answers: [letter], display: letter, explain,
    tip: 'Vælg mellem č, ć, c, đ, š, ž, dž, lj og nj. De tre sidste skrives med to tegn, men er ét bogstav.',
  })),
]

// De første ord -----------------------------------------------------------------------------------

const WHO = 'Tænk på, hvem du taler med: én, du siger ti (du) til, eller én, du siger Vi (De) til.'
const DOBAR = 'Tillægsordet retter sig efter navneordet, fx «ny»: nov ved hankøn, nova ved hunkøn og novo ved intetkøn. Ord på -o og -e er næsten altid intetkøn.'

const pozdravi: Sentence[] = [
  ['jutro', 'God morgen!', 'Dobro ___!', 'jutro', 'Jutro betyder morgen. Det ender på -o og er intetkøn, derfor dobro. Man siger det til omkring klokken ti.', 'Ordet betyder «morgen» og ender på -o.', [['Dobro veče!', 'Godaften!']]],
  ['dan', 'Goddag!', '___ dan!', 'dobar', 'Dan (dag) er hankøn, derfor dobar, ikke dobro.', DOBAR, [['Dobro jutro!', 'God morgen!']]],
  ['vece', 'Godaften!', '___ veče!', 'dobro', 'Veče (aften) er intetkøn i denne hilsen, derfor dobro.', DOBAR, [['Dobar dan!', 'Goddag!']]],
  ['noc', 'Godnat!', 'Laku ___!', 'noć', 'Laku noć siger man, når man går hjem eller i seng, ikke når man kommer. Når man kommer, er det dobro veče.', 'Ordet betyder «nat». Husk tegnet på det sidste bogstav.'],
  ['zdravo', 'Hej!', '___!', 'zdravo|ćao|ćao ćao', 'Zdravo kan bruges hele dagen til dem, du er dus med. Ćao betyder det samme og siges også, når man går. Det kommer af det italienske ciao.', 'Der er to almindelige måder. Den ene ligner italiensk.'],
  ['vidjenja', 'Farvel! (høfligt)', 'Do ___!', 'viđenja', 'Do viđenja betyder «på gensyn» og passer til alle. Til venner siger man tit ćao eller vidimo se.', 'Ordet har med at «se» at gøre, som i gensyn. Det har et đ.'],
  ['vidimo', 'Vi ses!', '___ se!', 'vidimo', 'Vidimo er «vi ser», og se betyder her «hinanden». Endelsen -mo er altid «vi».', 'Verbet er videti, «at se», og formen for «vi» ender på -mo.'],
  ['hvala', 'Mange tak!', 'Hvala ___!', 'lepo|puno|mnogo|ti puno|vam puno|vam lepo|ti lepo|vam mnogo|ti mnogo', 'Hvala lepo er ordret «tak smukt». Hvala puno og hvala mnogo betyder også mange tak.', 'Flere ord passer. Det ene betyder ordret «smukt».'],
  ['nemana', 'Selv tak! (Det var så lidt)', 'Nema na ___!', 'čemu', 'Nema na čemu er et fast svar på hvala, ordret «der er ikke noget at takke for». Det korte svar er molim.', 'Et fast udtryk. Ordet begynder med č.'],
  ['ne-hvala', 'Nej tak.', 'Ne, ___.', 'hvala', 'Hvala bruges også, når man siger nej tak. Ja tak er da, hvala eller da, molim.', 'Det samme ord som i «mange tak».'],
  ['izvinite', 'Undskyld, hvor er toilettet? (til en fremmed)', '___, gde je toalet?', 'izvinite|oprostite', 'Izvinite er den høflige form, når du vil have en fremmeds opmærksomhed. Til en ven siger man izvini. Oprostite betyder det samme.', 'Den høflige form ender på -te, ligesom ved Vi (De).'],
  ['kako-si', 'Hvordan har du det?', 'Kako ___?', 'si', 'Kako si? er ordret «hvordan er du?». Si er «du er».', WHO],
  ['kako-ste', 'Hvordan har De det?', 'Kako ___?', 'ste', 'Kako ste? siger man høfligt til én eller til flere. Ste er «De er» eller «I er».', WHO],
  ['dobro-sam', 'Jeg har det godt, tak.', 'Dobro ___, hvala.', 'sam', 'Dobro sam er ordret «godt er jeg». Det lille verbum sam kan ikke stå først, så dobro kommer før.', 'Der mangler «er» i formen for «jeg».'],
  ['drago', 'Rart at møde dig!', '___ mi je!', 'drago', 'Drago mi je er ordret «det er mig kært». Det siges, når man giver hånd første gang.', 'Et fast udtryk. Ordet begynder med d og ender på -o.'],
  ['dobrodosli', 'Velkommen! (til flere, eller høfligt)', 'Dobro ___!', 'došli', 'Dobro došli siges til flere og høfligt til én. Til en mand, du er dus med, hedder det dobro došao, og til en kvinde dobro došla.', 'Ordret «godt kommet». Formen til flere ender på -li.'],
  ['izvolite', 'Værsgo! (høfligt)', '___!', 'izvolite', 'Izvolite hører du hele tiden: når du får noget, og når en tjener spørger, hvad du skal have. Til en ven siger man izvoli.', 'Den høflige form ender på -te.'],
  ['ziveli', 'Skål!', '___!', 'živeli', 'Živeli er ordret «må vi leve». Se hinanden i øjnene, når I skåler.', 'Ordet kommer af živeti, «at leve», og ender på -li.'],
  ['razumem', 'Jeg forstår ikke.', 'Ne ___.', 'razumem', 'Razumem er «jeg forstår». Endelsen -m er «jeg», så ja (jeg) behøver ikke stå der. Ne foran gør det nægtende.', 'Verbet er razumeti, «at forstå», og formen for «jeg» ender på -m.'],
  ['malo', 'Jeg taler lidt serbisk.', 'Govorim malo ___.', 'srpski', 'Srpski er sproget serbisk. Sprog skrives med lille bogstav, også engleski (engelsk) og danski (dansk).', 'Sprog ender på -ski: engleski er engelsk.'],
  ['engleski', 'Taler De engelsk?', 'Da li govorite ___?', 'engleski', 'Engleski er engelsk. Da li gør sætningen til et spørgsmål, og govorite er «De taler».', 'Sprog ender på -ski: srpski er serbisk.'],
]

const NUMBERS: [number, string][] = [[1, 'jedan'], [2, 'dva'], [3, 'tri'], [4, 'četiri'], [5, 'pet'], [6, 'šest'], [7, 'sedam'], [8, 'osam'], [9, 'devet'], [10, 'deset'], [11, 'jedanaest'], [12, 'dvanaest'], [20, 'dvadeset'], [100, 'sto']]
const NUMBER_WHY: Record<number, string> = {
  1: 'Jedan bruges, når man tæller, og om hankøn: jedan grad. Om hunkøn er det jedna og om intetkøn jedno.',
  2: 'Dva bruges, når man tæller. Om hunkøn er det dve: dve kafe.',
  3: 'Tri minder om det danske «tre».', 5: 'Pet minder om det græske penta, som i pentagon.',
  4: 'Četiri begynder med č, det hårde tj.', 6: 'Šest begynder med š (sj). Uden tegnet er det en stavefejl.',
  7: 'Sedam og osam ligner hinanden: sedam er 7, osam er 8.', 8: 'Osam er 8, og sedam er 7.', 9: 'Devet er 9, og deset er 10. Kun ét bogstav skiller dem.', 10: 'Deset er 10, og devet er 9. Kun ét bogstav skiller dem.',
  11: 'Tallene fra 11 til 19 ender på -naest: jedan + naest.', 12: 'Dva + naest. Sådan laves også trinaest (13) og petnaest (15).', 20: 'Dva + deset, altså «to tiere». Sådan laves også trideset (30).',
  100: 'Sto er 100. To hundrede er dvesta.',
}

const brojevi: Sentence[] = [
  ['dve', 'To kaffe, tak.', '___ kafe, molim.', 'dve', 'Kafa er hunkøn, så to hedder dve. Efter 2, 3 og 4 får navneordet en særlig form: kafa bliver kafe.', 'To har én form til hunkøn og en anden til hankøn og intetkøn. Kafa ender på -a.', [['dva piva', 'to øl'], ['dve knjige', 'to bøger']]],
  ['jedno', 'En øl, tak.', '___ pivo, molim.', 'jedno', 'Pivo ender på -o og er intetkøn, derfor jedno.', 'En har tre former. Se på, hvad pivo ender på.', [['jedan čaj', 'en te'], ['jedna kafa', 'en kaffe']]],
  ['sati', 'Klokken er fem.', 'Sada je ___ sati.', 'pet', 'Sada je pet sati er ordret «nu er fem timer». Ved 1 siger man jedan sat, ved 2, 3 og 4 sata, og fra 5 sati.', 'Det er tallet 5.'],
]

const rod: Sentence[] = [
  ['grad', 'en by', '___ grad', 'jedan', 'Grad ender på en konsonant og er hankøn: jedan.', 'Konsonant til sidst er hankøn, -a er hunkøn, -o og -e er intetkøn.', [['jedan hotel', 'et hotel']]],
  ['zena', 'en kvinde', '___ žena', 'jedna', 'Žena ender på -a og er hunkøn: jedna.', 'Konsonant til sidst er hankøn, -a er hunkøn, -o og -e er intetkøn.', [['jedna ulica', 'en gade']]],
  ['selo', 'en landsby', '___ selo', 'jedno', 'Selo ender på -o og er intetkøn: jedno.', 'Konsonant til sidst er hankøn, -a er hunkøn, -o og -e er intetkøn.', [['jedno pivo', 'en øl']]],
  ['dete', 'et barn', '___ dete', 'jedno', 'Dete ender på -e og er intetkøn: jedno.', 'Konsonant til sidst er hankøn, -a er hunkøn, -o og -e er intetkøn.', [['jedno jaje', 'et æg']]],
  ['knjiga', 'en bog', '___ knjiga', 'jedna', 'Knjiga ender på -a og er hunkøn: jedna.', 'Konsonant til sidst er hankøn, -a er hunkøn, -o og -e er intetkøn.', [['jedna kuća', 'et hus']]],
  ['noc', 'en nat', '___ noć', 'jedna', 'Noć er en undtagelse. Det ender på en konsonant, men er hunkøn: jedna noć. At tænke jedan er ellers rigtigt efter reglen.', 'Ordet følger ikke reglen. Tænk på et andet køn end det, endelsen viser.', [['jedna reč', 'et ord']]],
  ['brat', 'min bror', '___ brat', 'moj', 'Brat er hankøn: moj. Min hedder moja ved hunkøn og moje ved intetkøn.', 'Min har tre former, en til hvert køn. Se på navneordets endelse.', [['moj grad', 'min by']]],
  ['majka', 'min mor', '___ majka', 'moja', 'Majka ender på -a og er hunkøn: moja.', 'Min har tre former, en til hvert køn. Se på navneordets endelse.', [['moja sestra', 'min søster']]],
  ['moje-dete', 'mit barn', '___ dete', 'moje', 'Dete er intetkøn: moje.', 'Min har tre former, en til hvert køn. Se på navneordets endelse.', [['moje ime', 'mit navn']]],
  ['tata', 'min far', '___ tata', 'moj', 'Tata ender på -a som et hunkønsord, men en far er en mand, og derfor er ordet hankøn: moj tata.', 'Endelsen snyder. Tænk på, hvem ordet handler om.', [['moj kolega', 'min kollega']]],
  ['dobra-knjiga', 'en god bog', '___ knjiga', 'dobra|jedna dobra', 'Knjiga er hunkøn, og tillægsordet får også -a: dobra knjiga. «En» kan godt udelades på serbisk.', DOBAR, [['dobra kafa', 'god kaffe']]],
  ['velika-kuca', 'et stort hus', '___ kuća', 'velika|jedna velika', 'Kuća er hunkøn: velika. Ved hankøn er stor veliki og ved intetkøn veliko.', 'Stor er veliki ved hankøn. Endelsen retter sig efter navneordet.', [['velika reka', 'en stor flod']]],
  ['veliki-grad', 'en stor by', '___ grad', 'veliki|velik|jedan veliki', 'Grad er hankøn: veliki grad. Foran navneordet siger man næsten altid veliki, og efter «er» siger man velik: grad je velik.', 'Stor er velika ved hunkøn. Grad er hankøn.', [['veliki park', 'en stor park']]],
  ['malo-dete', 'et lille barn', '___ dete', 'malo|jedno malo', 'Dete er intetkøn: malo. Ved hankøn er lille mali og ved hunkøn mala.', 'Lille er mali ved hankøn. Endelsen retter sig efter navneordet.', [['malo selo', 'en lille landsby']]],
  ['dobro-vino', 'god vin', '___ vino', 'dobro', 'Vino ender på -o og er intetkøn: dobro.', DOBAR, [['dobro pivo', 'god øl']]],
  ['lep-dan', 'en smuk dag', '___ dan', 'lep|lepi|jedan lep', 'Dan er hankøn: lep dan. Smuk er lepa ved hunkøn og lepo ved intetkøn.', 'Smuk er lepa ved hunkøn. Dan ender på en konsonant.', [['lep grad', 'en smuk by']]],
]

const pitanja: Sentence[] = [
  ['sta', 'Hvad er det?', '___ je to?', 'šta', 'Šta er «hvad». Det begynder med š.', 'Spørg om en ting, ikke en person.'],
  ['ko', 'Hvem er det?', '___ je to?', 'ko', 'Ko er «hvem». Šta je to? spørger om en ting, ko je to? om en person.', 'Spørg om en person, ikke en ting.'],
  ['gde', 'Hvor er hotellet?', '___ je hotel?', 'gde', 'Gde er «hvor». Der er ingen bestemt form på serbisk, så hotel er både «hotel» og «hotellet».', 'Spørg om et sted.'],
  ['zoves', 'Hvad hedder du?', 'Kako se ___?', 'zoveš', 'Kako se zoveš? er ordret «hvordan kalder du dig?». Endelsen -š er «du». Høfligt hedder det kako se zovete.', 'Formen for «du» ender på -š. «Jeg hedder» er zovem se.'],
  ['kako', 'Hvad hedder du?', '___ se zoveš?', 'kako', 'Dansk spørger «hvad hedder du», men serbisk spørger «hvordan»: kako.', 'Serbisk spørger med et andet spørgeord end dansk.'],
  ['koliko', 'Hvor meget koster det?', '___ košta?', 'koliko', 'Koliko er «hvor meget» og «hvor mange». Koliko košta? kan du sige i alle butikker.', 'Spørg om en mængde. Ét ord.'],
  ['kada', 'Hvornår er koncerten?', '___ je koncert?', 'kada|kad', 'Kada er «hvornår». I daglig tale siger man også kad.', 'Spørg om et tidspunkt.'],
  ['zasto', 'Hvorfor ikke?', '___ ne?', 'zašto', 'Zašto er «hvorfor». Svaret begynder tit med zato što, «fordi».', 'Spørg om en grund.'],
  ['odakle', 'Hvor kommer du fra?', '___ si?', 'odakle', 'Odakle er «hvorfra» i ét ord. Odakle si? er ordret «hvorfra er du?».', 'Ikke «hvor», men «hvorfra», i ét ord.'],
  ['dali', 'Er det langt væk?', 'Da ___ je daleko?', 'li', 'Da li gør en sætning til et spørgsmål, som man kan svare ja eller nej til. Ordstillingen bagefter er den samme.', 'Et lille ord på to bogstaver, der viser, at det er et spørgsmål.'],
  ['zovem', 'Jeg hedder Ida.', '___ se Ida.', 'zovem', 'Zovem se er ordret «jeg kalder mig». Endelsen -m er «jeg».', 'Formen for «jeg» ender på -m. «Du hedder» er zoveš se.'],
  ['danske', 'Jeg er fra Danmark.', 'Ja sam iz ___.', 'danske', 'Danmark er Danska, men efter iz (fra) bliver -a til -e: iz Danske. Sådan også Srbija, iz Srbije.', 'Danmark er Danska. Efter iz ændrer endelsen sig fra -a til -e.', [['Marko je iz Srbije.', 'Marko er fra Serbien.']]],
]

const sentence = (area: SrArea, sub: string, prefix: string) => ([id, da, task, answers, explain, tip, more]: Sentence): SrItem => {
  const list = answers.split('|')
  return { id: `sr:${prefix}:${id}`, area, sub, level: 'A0', da, task, answers: list, display: list[0], explain, tip, more }
}

const reci: SrItem[] = [
  ...pozdravi.map(sentence('reci', 'pozdravi', 'po')),
  ...NUMBERS.map(([n, word]): SrItem => ({
    id: `sr:br:${n}`, area: 'reci', sub: 'brojevi', level: 'A0', da: 'Skriv tallet', task: `${n} = ___`, answers: [word], display: word,
    explain: NUMBER_WHY[n], tip: n > 12 ? 'Større tal bygges af små: «to tiere».' : n > 10 ? 'Tallene fra 11 til 19 er det lille tal med endelsen -naest.' : `Tæl op til tallet: ${NUMBERS.slice(0, 10).map(([m, w]) => (m === n ? '?' : w)).join(', ')}.`,
  })),
  ...brojevi.map(sentence('reci', 'brojevi', 'br')),
  ...rod.map(sentence('reci', 'rod', 'ro')),
  ...pitanja.map(sentence('reci', 'pitanja', 'pi')),
]

// At være -----------------------------------------------------------------------------------------

type Be = [id: string, da: string, task: string, person: number, why: string, answers?: string]

const jesam: Be[] = [
  ['iz-danske', 'Jeg er fra Danmark.', 'Ja ___ iz Danske.', 0, 'Ja er «jeg», derfor sam.'],
  ['gde-si', 'Hvor er du?', 'Gde ___?', 1, 'Der spørges til én, du er dus med: ti (du) er underforstået, derfor si.'],
  ['beograd', 'Hun er fra Beograd.', 'Ona ___ iz Beograda.', 2, 'Ona er «hun», derfor je.'],
  ['student', 'Marko er studerende.', 'Marko ___ student.', 2, 'Marko kan erstattes med on (han), derfor je.'],
  ['centar', 'Vi er i centrum.', 'Mi ___ u centru.', 3, 'Mi er «vi», derfor smo.'],
  ['ljubazni', 'De er meget venlig. (høfligt til én)', 'Vi ___ veoma ljubazni.', 4, 'Vi med stort er det høflige «De». Det tager altid formen for flere, ste, også når man taler til én.'],
  ['kod-kuce', 'De er hjemme.', 'Oni ___ kod kuće.', 5, 'Oni er «de», derfor su.'],
  ['umorna', 'Jeg er træt. (siger Ida)', 'Umorna ___.', 0, '(Ja) er udeladt, for sam viser, at det er «jeg». Sam kan ikke stå først, så umorna kommer før. En mand siger umoran sam.'],
  ['kafa', 'Kaffen er varm.', 'Kafa ___ topla.', 2, 'Kafa kan erstattes med ona (den, hunkøn), derfor je.'],
  ['knjige', 'Bøgerne er på bordet.', 'Knjige ___ na stolu.', 5, 'Knjige er flertal: «de», derfor su.'],
  ['sestra', 'Det her er min søster.', 'Ovo ___ moja sestra.', 2, 'Ovo er «det her», ental, derfor je.'],
  ['lep-dan', 'I dag er det en smuk dag.', 'Danas ___ lep dan.', 2, 'Der er ikke noget ord for «det» på serbisk. Dagen er ental, derfor je.'],
  ['odakle', 'Hvor kommer I fra?', 'Odakle ___?', 4, 'Der spørges til flere: vi (I) er underforstået, derfor ste.'],
  ['spremni', 'Vi er klar.', 'Spremni ___.', 3, '(Mi) er udeladt, for smo viser, at det er «vi».'],
]
const nisam: Be[] = [
  ['srbija', 'Jeg er ikke fra Serbien.', 'Ja ___ iz Srbije.', 0, 'Ja er «jeg»: ni + sam = nisam.'],
  ['star', 'Du er ikke gammel, Marko!', '___ star, Marko!', 1, 'Der tales til Marko, altså ti (du): ni + si = nisi.'],
  ['problem', 'Det er ikke noget problem.', 'To ___ problem.', 2, 'To er «det», ental: ni + je = nije. Nije problem siger man hele tiden.'],
  ['turisti', 'Vi er ikke turister.', 'Mi ___ turisti.', 3, 'Mi er «vi»: ni + smo = nismo.'],
  ['sami', 'I er ikke alene.', 'Vi ___ sami.', 4, 'Vi er «I»: ni + ste = niste.'],
  ['ovde', 'De er her ikke.', 'Oni ___ ovde.', 5, 'Oni er «de»: ni + su = nisu.'],
  ['hladna', 'Kaffen er ikke kold.', 'Kafa ___ hladna.', 2, 'Kafa er ental, «den»: ni + je = nije.'],
  ['ida', 'Ida er ikke hjemme.', 'Ida ___ kod kuće.', 2, 'Ida kan erstattes med ona (hun): ni + je = nije.'],
]
const dali: Be[] = [
  ['gladan', 'Er du sulten, Marko?', 'Da li ___ gladan, Marko?', 1, 'Der tales til Marko, altså ti (du), derfor si. Efter da li kommer verbet med det samme.'],
  ['ste-beograd', 'Er De fra Beograd?', 'Da li ___ iz Beograda?', 4, 'Det er høflig tiltale, Vi (De), derfor ste.'],
  ['daleko', 'Er det langt væk?', 'Da li ___ daleko?', 2, '«Det» står ikke på serbisk. Det er ental, derfor je.'],
  ['spremni', 'Er I klar?', 'Da li ___ spremni?', 4, 'Spremni er flertal, og der spørges til vi (I), derfor ste.'],
]
const kratko: [Be, FormKind][] = [
  [['da-jesam', 'Ja, det er jeg.', '– Da li si iz Danske? – Da, ___.', 0, 'Den korte form sam kan ikke stå alene. I et kort svar bruges den lange: jesam.'], 'long'],
  [['da-jeste', 'Ja, det er det.', '– Da li je to Skadarlija? – Da, ___.', 2, 'Den korte form je kan ikke stå alene. I et kort svar bruges den lange: jeste. I daglig tale siger man også jest.', 'jeste|jest'], 'long'],
  [['ne-nije', 'Nej, det er det ikke.', '– Da li je to Marko? – Ne, ___.', 2, 'De nægtende former kan godt stå alene: nije.'], 'neg'],
  [['ne-nisam', 'Nej, det er jeg ikke.', '– Da li si iz Beograda? – Ne, ___.', 0, 'Der svares med «jeg»: nisam. De nægtende former kan godt stå alene.'], 'neg'],
]

const be = (sub: string, kind: FormKind) => ([id, da, task, person, why, answers]: Be): SrItem => {
  const list = answers?.split('|') ?? [FORMS[kind][person]]
  return { id: `sr:bi:${sub}:${id}`, area: 'biti', sub, level: 'A0', da, task, answers: list, display: list[0], explain: why, verb: { kind, person } }
}

const biti: SrItem[] = [
  ...jesam.map(be('sam', 'short')), ...nisam.map(be('nisam', 'neg')), ...dali.map(be('pitanja', 'short')),
  ...kratko.map(([b, kind]) => be('pitanja', kind)(b)),
]

export const personOf = (v: { person: number }) => PERSONS[v.person]

export const GRAMMAR_ITEMS: SrItem[] = [...slova, ...reci, ...biti]
