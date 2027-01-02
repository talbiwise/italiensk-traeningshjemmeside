import type { CefrLevel } from '../lib/levels'
import type { SrItem } from './data'
import type { SrUnit } from './dsl'
import { toCyrillic } from './script'

// Læsning med kyrilliske bogstaver efter de store bogstaver i data.ts: små bogstaver, skilte, beskeder og overskrifter.
// Teksten står med latinske bogstaver, og den kyrilliske regnes ud. Id `sr:cy:<del>:<nr>`; nye linjer tilføjes sidst.

const unit = (level: CefrLevel, id: string, title: string, short: string, steps: string[], example: [string, string], text: string): SrUnit => ({
  id, area: 'slova', level, title, short, steps, lists: [], examples: [example], more: [], words: [],
  items: text.trim().split('\n').map((line, i): SrItem => {
    const [sr, da, explain] = line.split('|').map((c) => c.trim())
    return {
      id: `sr:cy:${id}:${i}`, area: 'slova', sub: id, level, da: sr.includes(' ') ? 'Læs, og skriv det med latinske bogstaver' : 'Læs ordet, og skriv det med latinske bogstaver', task: toCyrillic(sr),
      answers: [sr.replace(/[.,!?:]/g, '')], display: sr, read: true, explain: `Det betyder «${da}». ${explain}`,
    }
  }),
})

export const UNITS_CYRILLIC: SrUnit[] = [
  unit('A0', 'mala-slova', 'Små bogstaver', 'De små kyrilliske bogstaver ligner de store, bare mindre. Kun nogle få skal man lægge mærke til: а, е, р, у og б.', [
    'Læs ordet ét bogstav ad gangen. De små bogstaver har samme lyd som de store.',
    'Pas på в (v), н (n), р (r), с (s), у (u) og х (h).',
    'Læg mærke til б: det lille b har en bue opad og ligner et 6-tal.',
  ], ['kafa', 'kaffe'], `
baba|bedstemor|Det lille б er b. Det ligner et 6-tal.
brat|bror|Т og т er t, og р er r.
ulica|gade|У er u, og ц er c, altså ts.
hvala|tak|Х er h, og в er v.
stan|lejlighed|С er s, og н er n.
vino|vin|В er v, og и er i.
gde|hvor|Г er g, og д er d.
ključ|nøgle|Љ er ét bogstav, lj, og ч er č.
džem|syltetøj|Џ er ét bogstav, dž.
pijaca|marked|П er p, ј er j, og ц er c.
žuto|gul|Ж er ž, og у er u.
noćas|i nat|Ћ er ć, og с er s.
šuma|skov|Ш er š, og у er u.
zgrada|bygning|З er z, og г er g.`),
  unit('A1', 'natpisi', 'Skilte og korte sætninger', 'Skilte i Serbien er tit på kyrillisk. Her læser du korte sætninger i stedet for enkelte ord.', [
    'Find først de ord, du kender på lyden.',
    'Læs resten ét bogstav ad gangen.',
    'Skriv hele teksten med latinske bogstaver. Punktum og store bogstaver tæller ikke.',
  ], ['Dobro došli!', 'Velkommen!'], `
Autobuska stanica|busstation|Stanica er «station», og autobuska er tillægsordet af bus.
Zabranjeno pušenje|rygning forbudt|Zabranjeno er «forbudt», og pušenje er «rygning».
Ne radi.|virker ikke, lukket|Det hænger på elevatorer, automater og butikker.
Guraj|skub|Det står på døre. Det modsatte er vuci, «træk».
Radno vreme|åbningstid|Ordret «arbejdstid».
Muzej je zatvoren.|museet er lukket|Zatvoren er «lukket», og otvoren er «åben».
Sveže voće i povrće|frisk frugt og grønt|Det ser du på markedet.
Dom zdravlja|lægehus, sundhedscenter|Dom er «hus, hjem», og zdravlje er «sundhed».
Trg Republike|Republikpladsen|Det er pladsen midt i Beograd. Trg har ingen vokal, men man hører r.
Pazi, pas!|pas på hunden|Pazi er «pas på».
Studentski park|studenterparken|En park midt i Beograd.
Živim u Beogradu.|jeg bor i Beograd|Ж er ž, og б er b.`),
  unit('A2', 'poruke-cir', 'Beskeder på kyrillisk', 'Opslag i opgangen og små beskeder er tit skrevet på kyrillisk. Her er hele sætninger.', [
    'Læs hele beskeden én gang uden at skrive.',
    'Skriv den så ord for ord med latinske bogstaver.',
    'Husk tegnene: ч er č, ћ er ć, ђ er đ, ш er š og ж er ž.',
  ], ['Vraćam se odmah.', 'Jeg er straks tilbage.'], `
Lift ne radi do petka.|elevatoren virker ikke før fredag|Do er her «indtil».
Molimo vas, zatvarajte vrata.|vær venlig at lukke døren|Zatvarajte er bydeform: hver gang.
Sutra neće biti vode.|i morgen er der ikke vand|Biti + genitiv i nægtelse: vode.
Čuvajte se psa!|pas på hunden|Čuvati se + genitiv: psa.
Ključ je kod komšije.|nøglen er hos naboen|Kod + genitiv: komšije.
Izdaje se stan.|lejlighed til leje|Izdavati er «leje ud».
Kupio sam hleb i mleko.|jeg har købt brød og mælk (mand)|Hleb begynder med х, som er h.
Vidimo se ispred bioskopa.|vi ses foran biografen|Ispred + genitiv: bioskopa.
Srećan rođendan, Ana!|tillykke med fødselsdagen, Ana|Ђ er đ.
Ne zaboravi kišobran!|glem ikke paraplyen|Ш er š, og б er b.`),
  unit('B1', 'naslovi', 'Overskrifter og skilte i byen', 'Aviser og officielle opslag bruger tit kyrillisk. Overskrifter er korte og udelader gerne verbet «er».', [
    'Find verbet eller det vigtigste navneord.',
    'Læs resten omkring det.',
    'Skriv overskriften med latinske bogstaver.',
  ], ['Počela je nova školska godina', 'Det nye skoleår er begyndt'], `
Sneg zatvorio puteve na jugu|sneen har lukket vejene i syd|I overskrifter udelader man tit je: zatvorio for je zatvorio.
Otvoren novi most na Savi|ny bro over Sava åbnet|Sava er floden gennem Beograd.
Cene stanova ponovo rastu|boligpriserne stiger igen|Stanova er genitiv flertal.
Kiša kvari planove za vikend|regnen ødelægger weekendens planer|Kvariti er «ødelægge».
Besplatan ulaz u sve muzeje|gratis adgang til alle museer|Ulaz u + akkusativ.
Traži se iskusan kuvar|erfaren kok søges|Traži se er «søges».
Zabranjeno parkiranje|parkering forbudt|Det står ved porte og indkørsler.
Saobraćaj usporen zbog radova|langsom trafik på grund af vejarbejde|Zbog + genitiv: radova.
Njegova knjiga prevedena na danski|hans bog er oversat til dansk|Њ er ét bogstav, nj.
Gradonačelnik obećao novi park|borgmesteren har lovet en ny park|Gradonačelnik er «borgmester».`),
]
