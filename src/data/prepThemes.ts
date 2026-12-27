import { PREP_USE_BY_ID } from './prepUses'
import { VERB_PAIRS } from './verbPairs'
import type { Phrase } from './prepositionGuide'

// Hjælp FØR svaret: de præpositioner, man skal vælge imellem, stillet op mod hinanden.
// Hjælpen må ikke afsløre svaret. Derfor viser den altid flere muligheder og aldrig, hvilken der er rigtig.

export interface PrepThemeRow {
  prep: string
  when: string
  /** Vises det første, der ikke ligner øvelsen. */
  examples: Phrase[]
}

export interface PrepTheme {
  id: string
  title: string
  ask: string
  rows: PrepThemeRow[]
  /** Én øvelse fra hver brug i `prepUses.ts`; resten af brugens øvelser følger med. */
  uses: string
}

export const PREP_THEMES: PrepTheme[] = [
  {
    id: 'sted', title: 'Sted og retning', ask: 'Hvad er det for et sted, eller er det en person?',
    rows: [
      { prep: 'a', when: 'by, lille ø eller et afgrænset sted; også etage og afstand', examples: [['Abito a Catania.', 'Jeg bor i Catania.'], ['Andiamo al parco.', 'Vi går i parken.']] },
      { prep: 'in', when: 'land, landsdel, rum, gade, eller inde i noget', examples: [['Lavoro in Francia.', 'Jeg arbejder i Frankrig.'], ['Dormo in salotto.', 'Jeg sover i stuen.']] },
      { prep: 'da', when: 'hen til eller hos en person, eller væk fra et sted', examples: [['Vado da Paolo.', 'Jeg går hen til Paolo.'], ['Ceno da mia zia.', 'Jeg spiser hos min tante.']] },
      { prep: 'su', when: 'oven på noget, op på noget, eller ud til noget', examples: [['Il gatto è sulla sedia.', 'Katten er på stolen.'], ['Il vaso è sullo scaffale.', 'Vasen står på hylden.']] },
      { prep: 'per', when: 'målet, når man rejser af sted, eller gennem et sted', examples: [['Partono per Londra.', 'De rejser til London.'], ['Passo per il centro.', 'Jeg går gennem centrum.']] },
    ],
    uses: 'a1 a6 a25 a27 in1 in3 in36 in6 da2 su1 su4 su11 p2 p5',
  },
  {
    id: 'fra', title: 'Fra et sted eller en person', ask: 'Bevæger man sig derfra, eller er det dér, man hører til?',
    rows: [
      { prep: 'da', when: 'man kommer, går eller får noget derfra', examples: [['Arrivo da Napoli.', 'Jeg ankommer fra Napoli.'], ['Scendo dal treno.', 'Jeg står af toget.']] },
      { prep: 'di', when: 'essere + den by, man stammer fra', examples: [['Paola è di Genova.', 'Paola er fra Genova.'], ['Siamo di Aarhus.', 'Vi er fra Aarhus.']] },
      { prep: 'a', when: 'målet, altså «til»', examples: [['da Napoli a Bari', 'fra Napoli til Bari']] },
    ],
    uses: 'da1 da30 di2',
  },
  {
    id: 'tid', title: 'Tid', ask: 'Er det et tidspunkt, en hel periode, noget der er i gang, eller noget der først sker senere?',
    rows: [
      { prep: 'a', when: 'et klokkeslæt eller et bestemt tidspunkt', examples: [['Mi sveglio alle sei.', 'Jeg vågner klokken seks.'], ['Mi alzo a mezzogiorno.', 'Jeg står op klokken tolv.']] },
      { prep: 'da', when: 'det begyndte før og er i gang endnu, starten på en periode, også i fremtiden («fra»), eller «som» om en alder', examples: [['Lavoro qui da un mese.', 'Jeg har arbejdet her i en måned (og gør det stadig).'], ['Dormo da mezzanotte alle sei.', 'Jeg sover fra midnat til seks.']] },
      { prep: 'tra', when: 'der går et stykke tid, før det sker («om»), eller det er på et tidspunkt mellem to andre (tra … e)', examples: [['Comincio tra un’ora.', 'Jeg begynder om en time.'], ['Ti chiamo tra le due e le tre.', 'Jeg ringer engang mellem to og tre.']] },
      { prep: 'per', when: 'hvor længe noget varer i alt, eller en frist', examples: [['Ho dormito per nove ore.', 'Jeg sov i ni timer.'], ['Resto per un mese.', 'Jeg bliver i en måned.']] },
      { prep: 'in', when: 'måned, årstid og årstal, eller hvor lang tid noget tager', examples: [['Sono nato nel 1990.', 'Jeg er født i 1990.'], ['In autunno piove.', 'Om efteråret regner det.']] },
      { prep: 'di', when: 'en vane på en bestemt tid af døgnet', examples: [['Di notte non esco.', 'Om natten går jeg ikke ud.']] },
    ],
    uses: 'a4 a45 in8 in15 in32 di14 da3 da22 p3 p14 t1 t4',
  },
  {
    id: 'tal', title: 'Tal og mål', ask: 'Hvad siger tallet noget om?',
    rows: [
      { prep: 'a', when: 'hvor tit, pris per stykke, eller den alder, man har, når noget sker', examples: [['due volte al mese', 'to gange om måneden'], ['A dieci anni nuotavo già.', 'Som tiårig svømmede jeg allerede.']] },
      { prep: 'su', when: 'omkring et tal, eller «ud af»', examples: [['Costa sui dieci euro.', 'Det koster omkring ti euro.'], ['due su cinque', 'to ud af fem'], ['Ha sui trent’anni.', 'Hun er omkring tredive.']] },
      { prep: 'di', when: 'alder og mål, der beskriver nogen eller noget', examples: [['un muro di tre metri', 'en mur på tre meter']] },
      { prep: 'in', when: 'hvor mange man er sammen', examples: [['Viviamo in cinque.', 'Vi bor fem sammen.'], ['Giochiamo in otto.', 'Vi er otte, der spiller.']] },
      { prep: 'per', when: 'gange i et regnestykke', examples: [['Cinque per due fa dieci.', 'Fem gange to er ti.'], ['Tre per due fa sei.', 'Tre gange to er seks.']] },
    ],
    uses: 'a23 a24 su13 su29 in33 p27 di45',
  },
  {
    id: 'person', title: 'Personen i sætningen', ask: 'Hvilken rolle har personen?',
    rows: [
      { prep: 'a', when: 'modtager, altså dativ: den, man giver eller siger noget til', examples: [['Mando un messaggio a Paolo.', 'Jeg sender en besked til Paolo.'], ['Offro un gelato a Sara.', 'Jeg giver Sara en is.']] },
      { prep: 'per', when: 'den, noget er beregnet til', examples: [['La torta è per Sara.', 'Kagen er til Sara.']] },
      { prep: 'con', when: 'den, man er sammen med', examples: [['Ballo con Sara.', 'Jeg danser med Sara.']] },
      { prep: 'da', when: 'den, man får noget fra, eller den, der har gjort noget (agens)', examples: [['una lettera da Paolo', 'et brev fra Paolo'], ['un quadro dipinto da Sara', 'et billede malet af Sara']] },
      { prep: 'di', when: 'genitiv: den, der ejer noget', examples: [['il cane di Sara', 'Saras hund'], ['la moto di Sara', 'Saras motorcykel']] },
    ],
    uses: 'a5 p1 c1 da18 da37 h18',
  },
  {
    id: 'ting', title: 'Noget, der beskriver en ting', ask: 'Hvad fortæller ordet efter hullet om tingen?',
    rows: [
      { prep: 'di', when: 'ejer eller tilhør, materiale, indhold, eller «noget af»', examples: [['un anello d’oro', 'en guldring'], ['un piatto di riso', 'en tallerken ris']] },
      { prep: 'da', when: 'hvad tingen er beregnet til', examples: [['scarpe da calcio', 'fodboldstøvler']] },
      { prep: 'a', when: 'smag, tilberedning, mønster og type', examples: [['risotto ai funghi', 'risotto med svampe'], ['una barca a motore', 'en motorbåd']] },
      { prep: 'con', when: 'det, tingen har eller serveres med', examples: [['un giardino con piscina', 'en have med pool'], ['pane con burro', 'brød med smør']] },
      { prep: 'per', when: 'den, tingen er til', examples: [['un regalo per la zia', 'en gave til min tante']] },
    ],
    uses: 'di1 di3 di12 di10 da6 a11 a44 c2',
  },
  {
    id: 'grundform', title: 'Før et verbum i grundform', ask: 'Hvilken slags ord står før hullet, eller er det «for at»?',
    rows: [
      { prep: 'a', when: 'efter verber om at begynde, fortsætte, lære, lykkes og hjælpe, og efter bevægelse', examples: [['Provo a cantare.', 'Jeg prøver at synge.'], ['Corro a prendere l’autobus.', 'Jeg løber hen for at nå bussen.']] },
      { prep: 'di', when: 'efter verber om at slutte, forsøge, beslutte, håbe og bede om, og efter udtryk med avere', examples: [['Smetto di fumare.', 'Jeg holder op med at ryge.'], ['Ho paura di cadere.', 'Jeg er bange for at falde.']] },
      { prep: 'da', when: 'når det beskriver ordet lige før: noget, der kan eller skal gøres', examples: [['un libro da leggere', 'en bog, der skal læses'], ['una lettera da spedire', 'et brev, der skal sendes']] },
      { prep: 'per', when: 'når du kan sige «for at»', examples: [['Corro per dimagrire.', 'Jeg løber for at tabe mig.']] },
    ],
    uses: 'a9 a42 di7 da7 p6',
  },
  {
    id: 'styrer', title: 'Ordet før hullet bestemmer', ask: 'Hvad er forholdet mellem ordet før hullet og det, der kommer efter?',
    rows: [
      { prep: 'a', when: 'det, tanken eller handlingen retter sig mod', examples: [['Gioco a carte.', 'Jeg spiller kort.'], ['Credo a Sara.', 'Jeg tror på Sara (det, hun siger).']] },
      { prep: 'di', when: 'det, man taler om, mener noget om, mangler eller føler noget ved', examples: [['Sono fiero di te.', 'Jeg er stolt af dig.'], ['Mi fido di Sara.', 'Jeg stoler på Sara.']] },
      { prep: 'su', when: 'emnet i en tekst, avis og internet, eller det, man bygger på', examples: [['un film su Garibaldi', 'en film om Garibaldi'], ['Rifletto sul problema.', 'Jeg tænker over problemet.']] },
      { prep: 'con', when: 'den, man har med at gøre', examples: [['Litigo con Sara.', 'Jeg skændes med Sara.']] },
    ],
    uses: 'a31 di5 di6 di8 su6 su3 su2 c7',
  },
  {
    id: 'hvordan', title: 'Hvordan, hvorfor og faste udtryk', ask: 'Er det en måde, et middel, en grund eller et fast udtryk?',
    rows: [
      { prep: 'in', when: 'transportmiddel uden artikel, sprog, og faste udtryk', examples: [['Vado in bicicletta.', 'Jeg cykler.'], ['Siamo in vacanza.', 'Vi er på ferie.']] },
      { prep: 'a', when: 'faste udtryk uden artikel', examples: [['fatto a mano', 'lavet i hånden'], ['a voce alta', 'med høj stemme']] },
      { prep: 'con', when: 'redskab, måde, vejr, og et bestemt transportmiddel', examples: [['Taglio la carta con le forbici.', 'Jeg klipper papiret med saksen.'], ['Lo faccio con calma.', 'Jeg gør det i ro og mag.']] },
      { prep: 'per', when: 'grund, tak og undskyldning, hvordan man sender noget, og faste udtryk', examples: [['Piango per amore.', 'Jeg græder af kærlighed.'], ['per fortuna', 'heldigvis']] },
    ],
    uses: 'a3 in4 in16 in17 c3 c5 c12 p4 p15 p16',
  },
  {
    id: 'sammenlign', title: 'Sammenligning, mellem og blandt', ask: 'Bliver noget sammenlignet, eller er det mellem eller blandt andre?',
    rows: [
      { prep: 'di', when: 'mere eller mindre «end», og den største «i» et område', examples: [['Sara è più giovane di Paolo.', 'Sara er yngre end Paolo.'], ['il fiume più lungo d’Italia', 'Italiens længste flod']] },
      { prep: 'tra', when: 'mellem to, blandt flere, eller indbyrdes', examples: [['Mi siedo tra Sara e Paolo.', 'Jeg sætter mig mellem Sara og Paolo.'], ['uno tra tanti', 'en blandt mange']] },
      { prep: 'con', when: 'sammen med', examples: [['Sto con Sara e Paolo.', 'Jeg er sammen med Sara og Paolo.']] },
    ],
    uses: 'di11 di42 t3 t5 t7',
  },
]

// Øvelser, hvor hjælpen skal være en anden end for resten af deres brug.
const OWN: Record<string, string> = { da39: 'tid', da22: 'tid', da17: 'tid' }

const THEME_BY_USE = new Map(PREP_THEMES.flatMap((t) => t.uses.split(' ').map((id) => [PREP_USE_BY_ID.get(id), t] as const)))
const TIME = new Set(VERB_PAIRS.filter((p) => p.title.endsWith('om tid?')).flatMap((p) => p.ids.split(' ')))

/** Temaet for en øvelse (fuldt id, fx pp:da43). Også samtaler om tid får tidstemaet. */
export function prepTheme(id: string): PrepTheme | undefined {
  const short = id.replace(/^pp:/, '')
  const own = OWN[short] ?? (TIME.has(id) ? 'tid' : undefined)
  return own ? PREP_THEMES.find((t) => t.id === own) : THEME_BY_USE.get(PREP_USE_BY_ID.get(short))
}
