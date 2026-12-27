// Hjælpesiden om præpositioner: grundregler, tunge og sammensatte præpositioner, faste udtryk.

/** [italiensk, dansk] */
export type Phrase = [it: string, da: string]

/** Vælg præposition ud fra, hvad man vil sige: [situation, præposition, eksempel, dansk]. */
export const PREP_CHOICE: [situation: string, prep: string, it: string, da: string][] = [
  ['til eller i en by', 'a', 'Vado a Roma.', 'Jeg tager til Rom.'],
  ['til eller i et land', 'in', 'Vado in Italia.', 'Jeg tager til Italien.'],
  ['hen til en person', 'da', 'Vado da Marco.', 'Jeg tager hen til Marco.'],
  ['fra et sted', 'da', 'Vengo da Roma.', 'Jeg kommer fra Rom.'],
  ['give eller sige til nogen', 'a', 'Scrivo a Marco.', 'Jeg skriver til Marco.'],
  ['ejer («Marcos»)', 'di', 'la casa di Marco', 'Marcos hus'],
  ['ovenpå', 'su', 'È sul tavolo.', 'Den er på bordet.'],
  ['sammen med', 'con', 'Vengo con te.', 'Jeg kommer med dig.'],
  ['til gavn for, for at', 'per', 'È per te.', 'Den er til dig.'],
  ['mellem', 'tra', 'tra Roma e Napoli', 'mellem Rom og Napoli'],
]

/** Kort fortalt om hver præposition, og hvad man kan huske den på. */
export const PREP_SHORT: Record<string, { short: string; tip: string }> = {
  a: { short: 'A peger på et punkt: en by, et klokkeslæt eller den person, der får noget.', tip: 'Tænk «til»: til Rom, til Marco. Husk, at a også dækker «i» om byer: abito a Roma.' },
  in: { short: 'In er «inde i» noget, der er større end et punkt: et land, et rum eller en bil.', tip: 'By er a, land er in: a Palermo, men in Sicilia og in Italia.' },
  di: { short: 'Di viser, hvad noget hører til. Det svarer tit til dansk -s eller til et sammensat ord.', tip: 'Vend det danske om: «Marcos bog» bliver til «bogen af Marco», il libro di Marco.' },
  da: { short: 'Da har to hovedbetydninger: «fra» et sted og «hen til» eller «hos» en person.', tip: 'Er det en person? Så er det da: dal medico, da Marco. Da bruges også om tid: noget, der stadig løber (studio da due anni), eller en start (da domani, fra i morgen).' },
  su: { short: 'Su er «på» i betydningen oven på. Det bruges også om et emne: en bog om Sicilien.', tip: 'Kan man lægge noget ovenpå, er det su. Dansk «på arbejde» og «på kontoret» er ikke su.' },
  per: { short: 'Per er «til» eller «for»: gaven er til dig, jeg gør det for at lære noget.', tip: 'Kan du sige «for at» på dansk, er det per. Partire tager også per: parto per Roma.' },
  con: { short: 'Con betyder «med», næsten altid som på dansk.', tip: 'Con smelter normalt ikke sammen med artiklen: con il cane.' },
  tra: { short: 'Tra og fra betyder det samme: «mellem» to ting, eller «om» lidt tid.', tip: 'Tra due giorni er om to dage: efter tra står et stykke tid. Fra er ikke dansk «fra»: det hedder da.' },
}

export const PREP_INTRO = [
  'En præposition binder to ting sammen. I il libro è sul tavolo fortæller su, hvor bogen er i forhold til bordet. Ordet efter præpositionen kaldes styrelsen.',
  'Fem præpositioner smelter sammen med den bestemte artikel: a, da, di, in og su (al, dal, del, nel, sul). Se tabellen herunder.',
  'Foran vokal kan di blive til d’ (d’estate, d’accordo), og a kan blive til ad (ad ogni costo). Da forkortes ikke: vengo da Agrigento.',
]

/** De tre roller, hvor det er grammatikken og ikke betydningen, der bestemmer præpositionen. */
export const PREP_ROLES: { role: string; prep: string; rule: string; examples: Phrase[] }[] = [
  {
    role: 'Genitiv', prep: 'di',
    rule: 'Den, der ejer noget, eller det, noget hører til, står med di. Dansk bruger -s.',
    examples: [['il balcone di Lucia', 'Lucias balkon'], ['le porte della chiesa', 'kirkens døre']],
  },
  {
    role: 'Dativ', prep: 'a',
    rule: 'Modtageren står med a, også når dansk ikke har nogen præposition. Kun de korte pronominer klarer sig uden: mi, ti, gli, le, ci, vi.',
    examples: [['Scrivo una cartolina alla zia.', 'Jeg skriver et postkort til min tante.'], ['Offro un caffè al vicino.', 'Jeg giver naboen en kaffe.'], ['Le scrivo una cartolina.', 'Jeg skriver et postkort til hende.']],
  },
  {
    role: 'Agens', prep: 'da',
    rule: 'I passiv står den, der udfører handlingen, med da. Dansk siger «af». Får man nogen til at gøre noget (fare + grundform + en ting), står personen derimod oftest med a: faccio riparare la bici a Marco.',
    examples: [['Il pane è fatto da mio nonno.', 'Brødet er bagt af min bedstefar.'], ['Siamo stati invitati dai vicini.', 'Vi er blevet inviteret af naboerne.']],
  },
]

export const LIGHT_HEAVY = [
  'Lette præpositioner er små og meget almindelige: a, di, in og da, og tit også su, con og per. De siger ikke præcist, hvordan to ting hænger sammen, så de kan sjældent oversættes ord for ord: a scuola (i skole), in ufficio (på kontoret), in prigione (i fængsel). Lær dem sammen med verbet eller i faste udtryk.',
  'Tunge præpositioner har en tydelig betydning, fx sotto (under) og senza (uden). De svarer næsten altid til ét dansk ord.',
]

/** [præposition, dansk, eksempel, eksempel på dansk] */
export const HEAVY_PREPS: { title: string; rows: [prep: string, da: string, it: string, ex: string][] }[] = [
  {
    title: 'Sted og retning',
    rows: [
      ['sotto', 'under', 'Il gatto dorme sotto il tavolo.', 'Katten sover under bordet.'],
      ['sopra', 'over', 'C’è un quadro sopra il divano.', 'Der hænger et billede over sofaen.'],
      ['dentro', 'inde i', 'Il telefono è dentro la borsa.', 'Telefonen er inde i tasken.'],
      ['dietro', 'bag, bagved', 'Il bar è dietro la chiesa.', 'Baren ligger bag kirken.'],
      ['davanti a', 'foran', 'Ti aspetto davanti al teatro.', 'Jeg venter på dig foran teatret.'],
      ['dinanzi a', 'foran (mere højtideligt)', 'C’è una fontana dinanzi alla chiesa.', 'Der er et springvand foran kirken.'],
      ['intorno a', 'rundt om', 'Camminiamo intorno alla piazza.', 'Vi går rundt om pladsen.'],
      ['attraverso', 'gennem', 'Passiamo attraverso il mercato.', 'Vi går gennem markedet.'],
      ['lungo', 'langs', 'Passeggiamo lungo il mare.', 'Vi går tur langs havet.'],
      ['verso', 'hen imod', 'L’autobus va verso il centro.', 'Bussen kører mod centrum.'],
      ['contro', 'imod, op ad', 'La bici è contro il muro.', 'Cyklen står op ad muren.'],
      ['oltre', 'ud over, på den anden side af', 'L’albergo è oltre il ponte.', 'Hotellet ligger på den anden side af broen.'],
      ['presso', 'hos, nær ved', 'Lavora presso un’azienda di Palermo.', 'Hun arbejder hos en virksomhed i Palermo.'],
      ['vicino a', 'tæt på', 'Il bar è vicino al porto.', 'Baren ligger tæt på havnen.'],
      ['lontano da', 'langt fra', 'Non abito lontano dal mare.', 'Jeg bor ikke langt fra havet.'],
      ['tra / fra', 'mellem', 'La farmacia è tra il bar e la banca.', 'Apoteket ligger mellem baren og banken.'],
    ],
  },
  {
    title: 'Tid',
    rows: [
      ['prima di', 'før', 'Ti chiamo prima di cena.', 'Jeg ringer til dig før aftensmaden.'],
      ['dopo', 'efter', 'Dopo pranzo dormo un po’.', 'Efter frokost sover jeg lidt.'],
      ['durante', 'under, i løbet af', 'Durante il viaggio leggo.', 'Under rejsen læser jeg.'],
      ['tra / fra', 'om (tid fra nu)', 'Arrivo tra un’ora.', 'Jeg kommer om en time.'],
      ['avanti', 'før (mest om Kristus)', 'nel 200 avanti Cristo', 'i år 200 før Kristus'],
    ],
  },
  {
    title: 'Andet',
    rows: [
      ['senza', 'uden', 'un caffè senza zucchero', 'en kaffe uden sukker'],
      ['secondo', 'ifølge', 'Secondo me hai ragione.', 'Efter min mening har du ret.'],
      ['meno', 'undtagen', 'Vengono tutti meno Paolo.', 'Alle kommer undtagen Paolo.'],
      ['circa', 'vedrørende', 'Ho una domanda circa il prezzo.', 'Jeg har et spørgsmål vedrørende prisen.'],
    ],
  },
]

export const COMPOUND_RULES = [
  'Nogle tunge præpositioner får en let præposition med: davanti a, intorno a, prima di, lontano da. Den lette del smelter sammen med artiklen: davanti al teatro, lontano dal mare.',
]

/** «Su di te»: hvorfor der nogle gange står to præpositioner. */
export const DOUBLE_PREP = {
  short: 'Nogle præpositioner får et ekstra di, når der kommer me, te, lui, lei, noi, voi eller loro bagefter: conto su di te. Di betyder ikke noget her. Det er den første præposition, der har betydningen.',
  steps: [
    'Find den præposition, der har betydningen: «uden» → senza.',
    'Er det næste ord me, te, lui, lei, noi, voi eller loro? Så sæt di ind: senza di te.',
    'Er det et navn eller en ting? Så skal der ikke noget di ind: senza Marco.',
  ],
  notes: [
    'Det gælder su, senza, sopra, sotto, dietro, dentro, contro, dopo og presso.',
    'Efter tra og fra vælger du selv: tra noi og tra di noi er begge rigtige.',
    'Efter a, da, in, per og con kommer der ikke noget ekstra di: con te, per me, da lui.',
  ],
}

/** Med pronomen (di) over for uden: [med di, dansk, uden di, dansk] */
export const EXTRA_DI: [Phrase, Phrase][] = [
  [['Conto su di te.', 'Jeg regner med dig.'], ['Conto su Marco.', 'Jeg regner med Marco.']],
  [['Non parto senza di te.', 'Jeg rejser ikke uden dig.'], ['Non parto senza passaporto.', 'Jeg rejser ikke uden pas.']],
  [['Abitano sopra di noi.', 'De bor oven over os.'], ['Abitano sopra il bar.', 'De bor oven over baren.']],
  [['Il cane è dietro di lui.', 'Hunden er bag ham.'], ['Il cane è dietro la porta.', 'Hunden er bag døren.']],
  [['Arrivo dopo di voi.', 'Jeg kommer efter jer.'], ['Arrivo dopo cena.', 'Jeg kommer efter aftensmaden.']],
]

export const REPEAT_RULES = [
  'De lette præpositioner gentages foran hvert led: andiamo a Palermo e a Catania, parlo con Marco e con Lucia.',
  'Er præpositionen sammensat, gentages kun den sidste del: lontano dal centro e dal mare.',
  'Hører leddene sammen som en helhed, står præpositionen kun én gang: la storia di Romeo e Giulietta.',
]

/** Par, der ligner hinanden for en dansker, men betyder noget forskelligt. */
export const PREP_PAIRS: { note: string; rows: Phrase[] }[] = [
  { note: 'Di er indholdet, og da er formålet.', rows: [['una tazza di tè', 'en kop te'], ['una tazza da tè', 'en tekop']] },
  {
    note: 'Essere di er der, man stammer fra. Venire da er der, man kommer fra, fx lige nu. Om lande bruges venire da også om oprindelse: vengo dalla Danimarca.',
    rows: [['Lucia è di Palermo.', 'Lucia er fra Palermo (hun stammer derfra).'], ['Lucia viene da Palermo.', 'Lucia kommer fra Palermo (der var hun sidst).']],
  },
  { note: 'Steder tager a eller in, og personer tager da.', rows: [['Vado in farmacia.', 'Jeg går på apoteket.'], ['Vado dal farmacista.', 'Jeg går hen til apotekeren.']] },
  {
    note: 'Da … a er hele perioden fra start til slut. Tra … e er et tidspunkt et sted imellem.',
    rows: [['Lavoro dalle otto alle dodici.', 'Jeg arbejder fra otte til tolv.'], ['Arrivo tra le otto e le dodici.', 'Jeg kommer engang mellem otte og tolv.']],
  },
  {
    note: 'Både da og tra kan handle om fremtiden. Da + tidspunkt er starten («fra»). Tra + et stykke tid er, hvor længe der går («om»).',
    rows: [['Da domani studio di più.', 'Fra i morgen læser jeg mere.'], ['Tra due giorni ho un esame.', 'Om to dage har jeg en eksamen.']],
  },
  {
    note: 'Da: det er i gang endnu. Tra: det sker først senere. Per: hele varigheden.',
    rows: [['Studio da un’ora.', 'Jeg har læst i en time (og læser stadig).'], ['Studio tra un’ora.', 'Jeg læser om en time.'], ['Ho studiato per un’ora.', 'Jeg læste i en time (det er slut).']],
  },
  { note: 'Partire tager altid per om målet.', rows: [['Vado a Roma.', 'Jeg tager til Rom.'], ['Parto per Roma.', 'Jeg rejser til Rom.']] },
]

/** Faste udtryk og tillægsord, der altid har den samme præposition. Nøglen er den samme som i PREP_EXAMPLES. */
export const PREP_PHRASES: Record<string, { fixed?: Phrase[]; adjectives?: Phrase[] }> = {
  a: {
    fixed: [
      ['ad ogni costo', 'for enhver pris'], ['ad ogni modo', 'under alle omstændigheder'], ['ad ogni momento', 'hvert øjeblik'],
      ['ad occhi chiusi', 'med lukkede øjne'], ['ad un tratto', 'pludselig'], ['alla fine dell’anno', 'ved årets slutning'],
      ['due volte al giorno', 'to gange om dagen'], ['tre euro al chilo', 'tre euro kiloet'], ['andare al cinema', 'gå i biografen'],
      ['essere al corrente di qualcosa', 'være klar over noget'], ['essere a disposizione', 'stå til rådighed'],
      ['giocare a carte', 'spille kort'], ['giocare a calcio (også al calcio)', 'spille fodbold'],
      ['imparare a memoria', 'lære udenad'], ['parlare ad alta voce', 'tale højt'],
    ],
    adjectives: [['abituato a', 'vant til'], ['costretto a', 'nødt til, tvunget til'], ['disposto a', 'villig til'], ['il primo a', 'den første til at']],
  },
  in: {
    fixed: [
      ['in estate', 'om sommeren'], ['in questo momento', 'lige nu'], ['in un attimo', 'på et øjeblik'], ['nel 2027', 'i 2027'],
      ['in tre ore', 'på tre timer'], ['in questo modo', 'på den måde'], ['andare in campagna', 'tage på landet'],
      ['andare in chiesa', 'gå i kirke'], ['in prigione', 'i fængsel'], ['un dottore in lettere', 'en kandidat i humaniora'],
    ],
    adjectives: [['bravo in matematica', 'god til matematik']],
  },
  di: {
    fixed: [
      ['credere di sì / di no', 'tro det / ikke tro det'], ['dire di sì / di no', 'sige ja / nej'], ['essere d’accordo', 'være enig'],
      ['essere di buon umore', 'være i godt humør'], ['essere di passaggio', 'være på gennemrejse'],
    ],
    adjectives: [
      ['accusato di', 'anklaget for'], ['capace di', 'i stand til'], ['certo di', 'sikker på'], ['sicuro di', 'sikker på'],
      ['colpevole di', 'skyldig i'], ['contento di', 'glad for'], ['convinto di', 'overbevist om'], ['povero di', 'fattig på'],
      ['ricco di', 'rig på'], ['soddisfatto di', 'tilfreds med'], ['stanco di', 'træt af'],
    ],
  },
  da: {
    fixed: [['Ho molto da fare.', 'Jeg har travlt (jeg har meget at lave).'], ['Da bere, cosa prende?', 'Hvad vil De have at drikke?']],
  },
  su: {
    fixed: [
      ['dare su', 'vende ud mod: La camera dà sul mare.'], ['informarsi su', 'søge oplysninger om'],
      ['una donna sui quarant’anni', 'en kvinde på omkring 40'], ['costare sui cento euro', 'koste omkring 100 euro'],
    ],
  },
  per: {
    fixed: [
      ['per fortuna', 'heldigvis'], ['per scherzo', 'for sjov'], ['per telefono', 'i telefon'], ['per molte ragioni', 'af mange grunde'],
      ['per quale motivo?', 'af hvilken grund?'], ['libri per ragazzi', 'børne- og ungdomsbøger'], ['per lo meno', 'i det mindste'],
      ['per lo più', 'for det meste'], ['su per giù', 'sådan cirka'],
    ],
  },
  con: { adjectives: [['arrabbiato con', 'vred på'], ['gentile con', 'venlig over for']] },
}
