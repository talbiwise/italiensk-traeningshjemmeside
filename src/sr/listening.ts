import type { CefrLevel } from '../lib/levels'
import type { SrItem } from './data'
import { LISTEN_A1 } from './listening/a1'
import { LISTEN_A2 } from './listening/a2'
import { LISTEN_B1 } from './listening/b1'
import { LISTEN_B2 } from './listening/b2'
import { LISTEN_C1 } from './listening/c1'

// Lytteøvelser: man hører en sætning og skriver den. Teksten vises først efter svaret.
// Id `sr:la:<gruppe>:<nr>`. Gruppens id og rækkefølgen må ikke ændres; nye sætninger tilføjes sidst i gruppen.

export interface SrListening {
  id: string
  level: CefrLevel
  title: string
  /** Det, man skal lægge mærke til, før man svarer. Må ikke afsløre en sætning. */
  tip: string
  items: SrItem[]
}

const withoutMarks = (s: string) => s.replace(/[.,!?:]/g, '')

/** serbisk | dansk | forklaring | andre rigtige måder at skrive det på (/) */
const group = (id: string, title: string, tip: string, text: string, level: CefrLevel = 'A0'): SrListening => ({
  id, level, title, tip,
  items: text.trim().split('\n').map((line, i): SrItem => {
    const [sr, da, explain, also] = line.split('|').map((c) => c.trim())
    if (!explain) throw new Error(`Mangler felter: ${line}`)
    return {
      id: `sr:la:${id}:${i}`, area: 'slusanje', sub: id, level, da, task: '___', answers: [withoutMarks(sr), ...(also ? also.split(' / ') : [])],
      display: sr, explain, tip,
    }
  }),
})

/** A1 og op står i hver sin fil: «@ id | titel | hjælp» og derefter sætningerne. */
const groups = (level: CefrLevel, source: string) => source.trim().split(/\n(?=@ )/).map((block) => {
  const [head, ...lines] = block.split('\n')
  const [id, title, tip] = head.slice(2).split('|').map((c) => c.trim())
  return group(id, title, tip, lines.join('\n'), level)
})

export const SR_LISTENING: SrListening[] = [
  group('glasovi', 'Lyde, der ligner hinanden', 'Hør efter s og š, z og ž, c og č. Hvert bogstav har altid samme lyd.', `
Žena je ovde.|Kvinden er her.|Ž er et sj med stemme. Uden tegnet ville det være z, som i zima.
Zima je hladna.|Vinteren er kold.|Z er et s med stemme. Hør forskellen fra ž i žena.
Šešir je nov.|Hatten er ny.|Š er sj, og det er der to af i šešir.
Sestra je kod kuće.|Søsteren er derhjemme.|S er et almindeligt s. Kuće har ć, det bløde tj.
Čaj je topao.|Teen er varm.|Č er det hårde tj. Topao har to vokaler til sidst.
Cena je dobra.|Prisen er god.|C er altid ts: «tsena».
Noć je duga.|Natten er lang.|Ć er det bløde tj. Noć er hunkøn, derfor duga.
Ključ je ovde.|Nøglen er her.|Lj er ét bogstav, og č er det hårde tj.
Konj je lep.|Hesten er smuk.|Nj er ét bogstav og lyder som gn i «cognac».
Hleb je svež.|Brødet er friskt.|H høres tydeligt foran l. Svež ender på ž.`),
  group('uho-pozdravi', 'Hilsner og høflighed', 'Det er faste vendinger. Skriv dem, du kender, og gæt resten ud fra lyden.', `
Dobro jutro!|God morgen!|J lyder som dansk j. Jutro er intetkøn, derfor dobro.
Dobar dan, gospođo.|Goddag, frue.|Dan er hankøn, derfor dobar. Đ er det bløde dj.
Laku noć, Marko!|Godnat, Marko!|Laku står kun sådan i denne hilsen.
Hvala lepo.|Mange tak.|H høres foran v: «hvala».
Kako si danas?|Hvordan har du det i dag?|Si er «du er».
Dobro sam, hvala.|Jeg har det godt, tak.|Sam er «jeg er» og kan ikke stå først.
Izvinite, ne razumem.|Undskyld, jeg forstår ikke.|Izvinite er den høflige form. Ne skrives for sig selv.
Drago mi je.|Det glæder mig at møde dig.|Tre små ord, der siges i ét træk.
Vidimo se sutra!|Vi ses i morgen!|Se står lige efter verbet. Sutra er «i morgen».
Zovem se Ana.|Jeg hedder Ana.|Ordret «jeg kalder mig Ana».`),
  group('uho-brojevi', 'Tal, priser og klokken', 'Skriv tallet med bogstaver eller cifre. Tieren kommer først, og så enerne.', `
Imam dva brata.|Jeg har to brødre.|Efter dva hedder det brata.|imam 2 brata
Sada je tri sata.|Klokken er tre.|Sata efter 2, 3 og 4.|sada je 3 sata
Sada je sedam sati.|Klokken er syv.|Sedam er 7. Osam er 8. Sati bruges fra 5 og op.|sada je 7 sati
Voz ide u osam.|Toget kører klokken otte.|Osam er 8. U er «klokken», når man siger et tidspunkt.|voz ide u 8
To je sto dinara.|Det er hundrede dinarer.|Sto er 100. Šest med š er 6.|to je 100 dinara
Košta dvesta dinara.|Det koster to hundrede dinarer.|Dvesta er 200: dve + sta.|košta 200 dinara / košta dve stotine dinara
Dve kafe, molim.|To kaffe, tak.|Kafa er hunkøn, derfor dve og ikke dva.|2 kafe molim
Imam dvanaest knjiga.|Jeg har tolv bøger.|Dvanaest er 12. Dvadeset er 20.|imam 12 knjiga
Imam dvadeset godina.|Jeg er tyve år.|Dvadeset er 20, «to tiere». På serbisk «har» man år.|imam 20 godina
Autobus ide u pet i deset.|Bussen kører ti minutter over fem.|Pet i deset er «fem og ti».|autobus ide u 5 i 10 / autobus ide u 5.10 / autobus ide u 5:10`),
  group('uho-mnozina', 'Én eller flere?', 'Hør den sidste vokal i navneordet og det lille verbum: je ved én, su ved flere.', `
Knjiga je nova.|Bogen er ny.|-a og je: én bog.
Knjige su nove.|Bøgerne er nye.|-e og su: flere bøger. Nove følger med.
Grad je star.|Byen er gammel.|Grad ender på en konsonant: én by.
Gradovi su stari.|Byerne er gamle.|-ovi og su: flere byer.
Selo je malo.|Landsbyen er lille.|-o og je: én landsby.
Sela su mala.|Landsbyerne er små.|-a og su: flere. Det er su, der viser, at det er flertal.
Gde je karta?|Hvor er billetten?|Karta og je: én billet.
Gde su karte?|Hvor er billetterne?|Karte og su: flere billetter.
Deca su umorna.|Børnene er trætte.|Deca er flertal af dete, men ender på -a.
Ljudi su ljubazni.|Menneskene er venlige.|Ljudi er flertal af čovek. Begge ord begynder med lj.`),
  group('uho-rod', 'Hankøn, hunkøn og intetkøn', 'Endelsen går igen: hører du -a i det ene ord, er der tit -a i det næste.', `
Moj brat je visok.|Min bror er høj.|Brat er hankøn: moj og visok.
Moja sestra je visoka.|Min søster er høj.|Sestra er hunkøn: moja og visoka.
Moje dete je malo.|Mit barn er lille.|Dete er intetkøn: moje og malo.
Taj hotel je skup.|Det hotel er dyrt.|Hotel er hankøn: taj og skup.
Ta kuća je velika.|Det hus er stort.|Kuća er hunkøn: ta og velika.
To selo je lepo.|Den landsby er smuk.|Selo er intetkøn: to og lepo.
Ovo je dobro vino.|Det er god vin.|Vino er intetkøn: dobro.
Ovo je dobra kafa.|Det er god kaffe.|Kafa er hunkøn: dobra.
Moj tata je umoran.|Min far er træt.|Tata ender på -a, men er hankøn, fordi en far er en mand.
Moja mama je ovde.|Min mor er her.|Mama er hunkøn: moja.`),
  group('uho-nastavci', 'Endelser på navneord', 'Den sidste vokal fortæller, hvad ordet laver i sætningen: -a, -u, -e eller -i. Hør også det lille ord foran.', `
Želim kafu.|Jeg vil gerne have kaffe.|Kaffen er det, du vil have: kafa bliver kafu.
Kafa je topla.|Kaffen er varm.|Sætningen handler om kaffen: kafa i grundform.
Čitam knjigu.|Jeg læser en bog.|Bogen er det, du læser: knjigu.
Ja sam u gradu.|Jeg er i byen.|Byen er stedet: gradu.
Ja sam iz grada.|Jeg er fra byen.|Iz er «fra», og så får grad -a.
Marko je u kući.|Marko er i huset.|Huset er stedet: kuća bliver kući.
Čaj bez šećera, molim.|Te uden sukker, tak.|Bez er «uden», og så får šećer -a.
Ona je iz Danske.|Hun er fra Danmark.|Iz er «fra»: Danska bliver Danske.
Imam sestru i brata.|Jeg har en søster og en bror.|Sestra får -u. Brat er en person i hankøn og får -a.
Živim u Beogradu.|Jeg bor i Beograd.|Byen er stedet: Beograd får -u.`),
  group('uho-pitanja', 'Spørgsmål og korte svar', 'Spørgeordet står først. Hører du «da li», er det et ja/nej-spørgsmål.', `
Gde je stanica?|Hvor er stationen?|Gde er «hvor». G høres svagt foran d.
Koliko košta?|Hvad koster det?|Koliko er «hvor meget». Košta har š.
Šta je ovo?|Hvad er det her?|Šta er «hvad» og begynder med š.
Ko je to?|Hvem er det?|Ko er «hvem».
Odakle si?|Hvor kommer du fra?|Odakle er «hvorfra» i ét ord.
Da li imate čaj?|Har De te?|Da li gør sætningen til et spørgsmål. Imate er den høflige form.
Da li je daleko?|Er det langt væk?|Daleko er «langt væk».
Da, jesam.|Ja, det er jeg.|I korte svar bruges den lange form jesam.
Nije daleko.|Det er ikke langt væk.|Nije er «er ikke» i ét ord.
Ne znam.|Det ved jeg ikke.|Ne skrives for sig selv, og znam er «jeg ved».`),
  group('uho-dan', 'Små sætninger fra hverdagen', 'Lyt først til hele sætningen. Skriv så det, du husker, og lyt igen.', `
Danas je ponedeljak.|I dag er det mandag.|Ponedeljak er mandag. Lj er ét bogstav.
Napolju je hladno.|Det er koldt udenfor.|Napolju er «udenfor». H høres i hladno.
Pada kiša.|Det regner.|Ordret «regnen falder». Kiša har š.
Boli me glava.|Jeg har ondt i hovedet.|Ordret «hovedet smerter mig».
Moja majica je plava.|Min T-shirt er blå.|Majica er hunkøn: moja og plava.
Gde su moje cipele?|Hvor er mine sko?|Cipele er flertal: su og moje.
Ne jedem meso.|Jeg spiser ikke kød.|Jedem er «jeg spiser». Ne skrives for sig selv.
Račun, molim.|Regningen, tak.|Račun har č, det hårde tj.
Govorim malo srpski.|Jeg taler lidt serbisk.|Sprog skrives med lille bogstav.
Danas radim, a sutra ne.|I dag arbejder jeg, men i morgen gør jeg ikke.|Her er a «men»: det stiller de to dage op mod hinanden.`),
  ...groups('A1', LISTEN_A1), ...groups('A2', LISTEN_A2), ...groups('B1', LISTEN_B1), ...groups('B2', LISTEN_B2), ...groups('C1', LISTEN_C1),
]
export const SR_LISTENING_ITEMS = SR_LISTENING.flatMap((g) => g.items)

/** Hjælpesiden og hjælpen før svaret. */
export const SR_LISTENING_RULES = [
  'Lyt til hele sætningen én gang, før du skriver. Lyt så igen ord for ord. Tryk «Langsomt», hvis det går for stærkt.',
  'Serbisk skrives, som det lyder. Hvert bogstav har én lyd, også midt i et ord.',
  'De små ord je, su, sam og se siges næsten sammen med ordet foran. Skriv dem alligevel for sig selv.',
  'Č og ć lyder næsten ens, og mange serbere gør ikke forskel. Dem må man lære med ordet: čaj, men kuća.',
  'Punktum, komma og store bogstaver tæller ikke. Tal må skrives med cifre. Č, ć, đ, š og ž tæller.',
  'På iPhone er stemmen kroatisk, for der er ingen serbisk. Ordene udtales næsten ens.',
]
