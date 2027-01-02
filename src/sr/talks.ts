import type { Dialogue, Turn } from '../data/dialogues'
import { ALL_LEVELS } from '../lib/levels'
import type { SrTalk } from './dsl'
import { glossary } from './lexicon'
import { TALKS_A0, TOPICS_A0 } from './talks/a0'
import { TALKS_A1, TOPICS_A1 } from './talks/a1'
import { TALKS_A2, TOPICS_A2 } from './talks/a2'
import { TALKS_B1, TOPICS_B1 } from './talks/b1'
import { TALKS_B2, TOPICS_B2 } from './talks/b2'
import { TALKS_C1, TOPICS_C1 } from './talks/c1'

// Serbiske samtaler på A0, skrevet af Claude. Samme form som de italienske (src/data/dialogues.ts).
// Samtalernes id'er og replikkernes rækkefølge må ikke ændres (`sr:dl:<samtale>:<nr>`, gennemført: `sr:talk:<samtale>`).
// Brugerens svar passer uanset køn. Priser og åbningstider må ikke stå som fakta.

const TOPICS = [...TOPICS_A0, ...TOPICS_A1, ...TOPICS_A2, ...TOPICS_B1, ...TOPICS_B2, ...TOPICS_C1]
const order = (t: SrTalk) => ALL_LEVELS.indexOf(t.level) * 100 + TOPICS.indexOf(t.topic)

type SrTurn = Turn & { /** Kort om, hvordan svaret er bygget. Ordene med dansk kommer fra ordlisten. */ build: string }

const TALKS: (Omit<Dialogue, 'turns'> & { turns: SrTurn[] })[] = [
  {
    id: 'stepenice',
    title: 'Na stepenicama',
    da: 'På trappen',
    who: 'Jelena',
    setting: 'Du møder din nye nabo, Jelena, på trappen om morgenen. I siger Vi (De) til hinanden.',
    turns: [
      {
        them: 'Dobro jutro!', themDa: 'God morgen!',
        cue: 'Hils igen.',
        reply: 'Dobro jutro!', replyDa: 'God morgen!',
        alts: ['Jutro!', 'Dobar dan!'],
        task: '___ jutro!', answers: ['dobro'],
        explain: 'Jutro er intetkøn, derfor dobro. Man kan også nøjes med at sige jutro.',
        build: 'Hilsnen er tillægsord + navneord: «god morgen». Morgen er intetkøn og ender på -o, og det gør ordet for «god» så også.',
      },
      {
        them: 'Kako ste?', themDa: 'Hvordan har De det?',
        cue: 'Sig, at du har det godt, sig tak, og spørg igen: «Og De?»',
        reply: 'Dobro sam, hvala. A Vi?', replyDa: 'Jeg har det godt, tak. Og De?',
        alts: ['Dobro, hvala. A Vi?', 'Dobro sam, hvala. Kako ste Vi?', 'Dobro, hvala. Kako ste Vi?', 'Dobro, hvala, a Vi?', 'Hvala, dobro. A Vi?', 'Hvala, dobro sam. A Vi?'],
        task: 'Dobro sam, hvala. ___ Vi?', answers: ['a'],
        explain: 'A er et «og», der skifter over til den anden: a Vi? (og De?), a ti? (og du?). Det almindelige «og» er i.',
        build: 'Ordret siger du «godt er jeg, tak». «Er» (sam) kan ikke stå først, så «godt» kommer foran. Derefter vender du spørgsmålet: «og De?» med a, ikke i.',
      },
      {
        them: 'I ja sam dobro. Da li stanujete ovde?', themDa: 'Jeg har det også godt. Bor De her?',
        cue: 'Sig: ja, jeg bor her.',
        reply: 'Da, stanujem ovde.', replyDa: 'Ja, jeg bor her.',
        alts: ['Da, ovde stanujem.', 'Da, živim ovde.', 'Da.'],
        task: 'Da, ___ ovde.', answers: ['stanujem', 'živim'],
        explain: '(Ja) stanujem er «jeg bor»: endelsen -m er «jeg». Jelena spørger med stanujete, formen for Vi (De). Živim, «jeg lever», kan også bruges.',
        build: '«Jeg» behøver du ikke sige, for endelsen -m på verbet viser det. Så: ja, bor her.',
      },
      {
        them: 'Dobro došli! Prijatan dan!', themDa: 'Velkommen! Hav en god dag!',
        cue: 'Sig tak, i lige måde.',
        reply: 'Hvala, i Vama!', replyDa: 'Tak, i lige måde!',
        alts: ['Hvala, takođe!', 'Hvala i Vama!', 'Hvala! I Vama!', 'Hvala! Takođe!', 'Hvala, prijatan dan!', 'Hvala, prijatan dan i Vama!'],
        task: 'Hvala, ___!', answers: ['i Vama', 'takođe'],
        explain: 'I Vama er «og til Dem» i dativ. Til en ven siger man i tebi. Takođe er «også» og kan bruges på samme måde.',
        build: 'Ordret «tak, og til Dem». I betyder her «også».',
      },
    ],
    end: { them: 'Do viđenja!', themDa: 'Farvel!' },
    tip: 'Sig Vi til voksne, du ikke kender, også til naboer. Ofte siger den ældste selv, når I kan gå over til ti.',
  },
  {
    id: 'upoznavanje',
    title: 'Upoznavanje',
    da: 'At lære en ny at kende',
    who: 'Marko',
    setting: 'Du møder Marko ved fæstningen i Beograd. Han er på din alder, og I siger ti (du) til hinanden.',
    turns: [
      {
        them: 'Zdravo! Ja sam Marko. Kako se zoveš?', themDa: 'Hej! Jeg er Marko. Hvad hedder du?',
        cue: 'Sig, at du hedder Kim.',
        reply: 'Zovem se Kim.', replyDa: 'Jeg hedder Kim.',
        alts: ['Ja sam Kim.', 'Zdravo! Ja sam Kim.', 'Zdravo! Zovem se Kim.', 'Kim.', 'Ja se zovem Kim.', 'Zdravo, ja sam Kim.', 'Ćao! Ja sam Kim.'],
        task: '___ se Kim.', answers: ['zovem'],
        explain: '(Ja) zovem se er «jeg hedder»: endelsen -m er «jeg». Marko siger zoveš, formen for «du».',
        build: 'Ordret «kalder mig Kim». «Jeg» ligger i endelsen -m. Det lille ord se kan ikke stå først, så verbet kommer før.',
      },
      {
        them: 'Drago mi je! Odakle si?', themDa: 'Rart at møde dig! Hvor kommer du fra?',
        cue: 'Sig, at du er fra Danmark.',
        reply: 'Ja sam iz Danske.', replyDa: 'Jeg er fra Danmark.',
        alts: ['Iz Danske sam.', 'Iz Danske.', 'I meni je drago. Ja sam iz Danske.', 'Drago mi je! Ja sam iz Danske.', 'Dolazim iz Danske.'],
        task: 'Ja sam ___ Danske.', answers: ['iz'],
        explain: 'Iz er «fra» om lande og byer. Efter iz bliver Danska til Danske.',
        build: 'Ordret «jeg er fra Danmark». Efter iz skifter Danska endelse til Danske.',
      },
      {
        them: 'Super! Da li govoriš srpski?', themDa: 'Super! Taler du serbisk?',
        cue: 'Sig: lidt. Jeg lærer serbisk.',
        reply: 'Malo. Učim srpski.', replyDa: 'Lidt. Jeg lærer serbisk.',
        alts: ['Malo. Ja učim srpski.', 'Samo malo. Učim srpski.', 'Da, malo. Učim srpski.', 'Govorim malo. Učim srpski.', 'Malo govorim. Učim srpski.'],
        task: 'Malo. ___ srpski.', answers: ['učim'],
        explain: '(Ja) učim er «jeg lærer»: endelsen -m er «jeg». Verbet er učiti.',
        build: 'To korte sætninger: «Lidt.» og «Lærer serbisk.» Endelsen -m på verbet er «jeg».',
      },
      {
        them: 'Odlično! Da li si prvi put u Beogradu?', themDa: 'Fint! Er det første gang, du er i Beograd?',
        cue: 'Sig: ja, det er jeg. Beograd er en smuk by.',
        reply: 'Da, jesam. Beograd je lep grad.', replyDa: 'Ja, det er jeg. Beograd er en smuk by.',
        alts: ['Jesam. Beograd je lep grad.', 'Da, prvi put. Beograd je lep grad.', 'Da. Beograd je lep grad.', 'Da, jesam. Beograd je lep.', 'Da. Beograd je lep.', 'Da, prvi put. Beograd je lep.'],
        task: 'Da, ___. Beograd je lep grad.', answers: ['jesam', 'prvi put'],
        explain: 'Sam kan ikke stå alene, så det korte svar er den lange form jesam, «det er jeg». Da, prvi put (ja, første gang) kan man også svare.',
        build: 'Svar først «ja, det er jeg» med den lange form af «er», fordi den skal stå alene. Derefter: «Beograd er smuk by», uden noget ord for «en».',
      },
    ],
    end: { them: 'Hvala! Vidimo se, Kim!', themDa: 'Tak! Vi ses, Kim!' },
    tip: 'Unge siger hurtigt ti til hinanden. Er du i tvivl, så begynd med Vi.',
  },
  {
    id: 'kafic',
    title: 'U kafiću',
    da: 'På café',
    who: 'Konobar',
    setting: 'Du sidder på en café. Tjeneren kommer hen til dit bord, og I siger Vi (De) til hinanden.',
    turns: [
      {
        them: 'Dobar dan! Izvolite?', themDa: 'Goddag! Hvad skulle det være?',
        cue: 'Hils, og bed om en kaffe.',
        reply: 'Dobar dan! Jednu kafu, molim.', replyDa: 'Goddag! En kaffe, tak.',
        alts: ['Jednu kafu, molim.', 'Dobar dan! Jednu kafu, molim Vas.', 'Dobar dan! Kafu, molim.', 'Kafu, molim.', 'Dobar dan! Molim Vas, jednu kafu.', 'Dobar dan! Molim jednu kafu.', 'Jednu kafu, molim Vas.'],
        task: 'Dobar dan! Jednu ___, molim.', answers: ['kafu'],
        explain: 'Kaffen er det, du beder om, og står i akkusativ. Ved hunkøn bliver -a til -u: jedna kafa, men jednu kafu. Mere om det på A1.',
        build: 'Hils, og nævn så det, du vil have, i akkusativ: -a bliver til -u både i «en» og i «kaffe». Slut med molim.',
      },
      {
        them: 'Domaću ili espreso?', themDa: 'Hjemmelavet (tyrkisk) eller espresso?',
        cue: 'Vælg den tyrkiske, og vær høflig.',
        reply: 'Domaću, molim.', replyDa: 'Den tyrkiske, tak.',
        alts: ['Domaću.', 'Domaću, molim Vas.', 'Domaću kafu, molim.', 'Jednu domaću, molim.'],
        task: '___, molim.', answers: ['domaću'],
        explain: 'Domaća kafa er kogt kaffe med grums, den man også kalder tyrkisk. Her står den i akkusativ ligesom kafu: domaću.',
        build: 'Du behøver ikke gentage «kaffe». Ordet for «hjemmelavet» står i akkusativ med -u, fordi det er det, du beder om.',
      },
      {
        them: 'Sa mlekom?', themDa: 'Med mælk?',
        cue: 'Sig nej tak, uden mælk.',
        reply: 'Ne, hvala. Bez mleka.', replyDa: 'Nej tak. Uden mælk.',
        alts: ['Bez mleka, hvala.', 'Ne, bez mleka.', 'Ne, hvala.', 'Bez mleka, molim.', 'Ne, bez mleka, hvala.', 'Ne, bez mleka, molim.'],
        task: 'Ne, hvala. ___ mleka.', answers: ['bez'],
        explain: 'Bez er «uden», og sa er «med». Efter bez bliver mleko til mleka.',
        build: 'Sig «nej, tak», og så «uden mælk». Efter bez får mleko endelsen -a.',
      },
      {
        them: 'Da li želite i vodu?', themDa: 'Vil De også have vand?',
        cue: 'Sig ja, gerne, tak.',
        reply: 'Može, hvala.', replyDa: 'Ja, gerne, tak.',
        alts: ['Da, hvala.', 'Da, molim.', 'Može.', 'Da, može, hvala.', 'Da, molim Vas.', 'Može, molim.'],
        task: '___, hvala.', answers: ['može', 'da'],
        explain: 'Može er ordret «det kan gå» og er den almindelige måde at sige «ja, gerne» på.',
        build: 'Ét ord for «ja, gerne» og så tak.',
      },
      {
        them: 'Izvolite, kafa i voda.', themDa: 'Værsgo, kaffe og vand.',
        cue: 'Sig tak, og bed om regningen.',
        reply: 'Hvala! Račun, molim.', replyDa: 'Tak! Regningen, tak.',
        alts: ['Hvala! Račun, molim Vas.', 'Hvala lepo! Račun, molim.', 'Hvala. Molim Vas, račun.', 'Hvala! Mogu li da dobijem račun?', 'Hvala. Mogu li da platim?', 'Hvala! Platio bih.', 'Hvala! Platila bih.'],
        task: 'Hvala! ___, molim.', answers: ['račun'],
        explain: 'Račun er regningen, med č. Det er hankøn og en ting og ser derfor ens ud, når det er det, du beder om.',
        build: 'Sig tak, og bed så om regningen på samme måde som om kaffen: tingen først, molim bagefter.',
      },
    ],
    end: { them: 'Odmah. Prijatno!', themDa: 'Lige straks. Velbekomme!' },
    tip: 'Izvolite betyder både «hvad skulle det være?» og «værsgo». Domaća kafa drikker man langsomt, og man lader grumset ligge i bunden.',
  },
]

const FIRST: SrTalk[] = TALKS.map((d) => ({
  ...d, level: 'A0', topic: d.id === 'kafic' ? 'Kafić og restaurant' : 'At møde folk', photo: d.id,
  turns: d.turns.map((t) => ({ ...t, help: { words: glossary(t.reply), build: t.build } })),
}))

/** Alle samtaler i den rækkefølge, de tages: niveau for niveau, emne for emne. */
export const SR_TALKS: SrTalk[] = [...FIRST, ...TALKS_A0, ...TALKS_A1, ...TALKS_A2, ...TALKS_B1, ...TALKS_B2, ...TALKS_C1].sort((a, b) => order(a) - order(b))

export const srTalkKey = (id: string) => `sr:talk:${id}`

export const SR_TALK_RULES = [
  'Læs, hvad den anden siger, og tryk på «Dansk», hvis du ikke forstår det.',
  'Tryk på højttaleren for at høre replikkerne. Har din telefon ingen serbisk stemme, og det har en iPhone ikke, læser en kroatisk stemme op. Lydene er næsten de samme, men tonefaldet kan være lidt anderledes.',
  'Skriv hele dit svar. Du må skrive med latinske eller kyrilliske bogstaver.',
  'Der er tit flere rigtige svar. Kender appen ikke dit, viser den et forslag, du kan sammenligne med.',
  'Bagefter øver du ét ord fra hvert svar, og de kommer igen i den daglige repetition.',
]
