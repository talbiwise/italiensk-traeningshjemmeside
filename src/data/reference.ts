// Opslagsdata til forklaringssiden.

export type AuxChoice = 'avere' | 'essere' | 'begge'

export interface IrregularVerb {
  inf: string
  da: string
  /** Presente: io, tu, lui/lei, noi, voi, loro – kun når den er uregelmæssig. */
  presente?: string
  participio: string
  /** Anden mulig form af participiet. */
  participioAlt?: string
  aux: AuxChoice
  /** Futuro (io), kun når stammen er uregelmæssig. Condizionale har samme stamme. */
  futuro?: string
  /** Imperfetto (io), kun når den er uregelmæssig. */
  imperfetto?: string
  note?: string
}

// 50 almindelige uregelmæssige verber. Udvalgt efter hvor ofte de bruges i hverdagssprog,
// ikke efter en bestemt frekvensliste.
export const IRREGULAR_VERBS: IrregularVerb[] = [
  { inf: 'essere', da: 'at være', presente: 'sono sei è siamo siete sono', participio: 'stato', aux: 'essere', futuro: 'sarò', imperfetto: 'ero' },
  { inf: 'avere', da: 'at have', presente: 'ho hai ha abbiamo avete hanno', participio: 'avuto', aux: 'avere', futuro: 'avrò' },
  { inf: 'fare', da: 'at gøre/lave', presente: 'faccio fai fa facciamo fate fanno', participio: 'fatto', aux: 'avere', futuro: 'farò', imperfetto: 'facevo' },
  { inf: 'dire', da: 'at sige', presente: 'dico dici dice diciamo dite dicono', participio: 'detto', aux: 'avere', futuro: 'dirò', imperfetto: 'dicevo' },
  { inf: 'potere', da: 'at kunne', presente: 'posso puoi può possiamo potete possono', participio: 'potuto', aux: 'avere', futuro: 'potrò', note: 'Med et efterfølgende essere-verbum ofte essere: sono potuto andare.' },
  { inf: 'volere', da: 'at ville', presente: 'voglio vuoi vuole vogliamo volete vogliono', participio: 'voluto', aux: 'avere', futuro: 'vorrò', note: 'Med et efterfølgende essere-verbum ofte essere: sono voluto venire.' },
  { inf: 'dovere', da: 'at skulle/måtte', presente: 'devo devi deve dobbiamo dovete devono', participio: 'dovuto', aux: 'avere', futuro: 'dovrò', note: 'Med et efterfølgende essere-verbum ofte essere: sono dovuto partire.' },
  { inf: 'sapere', da: 'at vide/kunne', presente: 'so sai sa sappiamo sapete sanno', participio: 'saputo', aux: 'avere', futuro: 'saprò' },
  { inf: 'andare', da: 'at gå/tage hen', presente: 'vado vai va andiamo andate vanno', participio: 'andato', aux: 'essere', futuro: 'andrò' },
  { inf: 'venire', da: 'at komme', presente: 'vengo vieni viene veniamo venite vengono', participio: 'venuto', aux: 'essere', futuro: 'verrò' },
  { inf: 'stare', da: 'at være/have det', presente: 'sto stai sta stiamo state stanno', participio: 'stato', aux: 'essere', futuro: 'starò' },
  { inf: 'dare', da: 'at give', presente: 'do dai dà diamo date danno', participio: 'dato', aux: 'avere', futuro: 'darò' },
  { inf: 'vedere', da: 'at se', participio: 'visto', participioAlt: 'veduto', aux: 'avere', futuro: 'vedrò' },
  { inf: 'prendere', da: 'at tage', participio: 'preso', aux: 'avere' },
  { inf: 'mettere', da: 'at lægge/sætte', participio: 'messo', aux: 'avere' },
  { inf: 'rimanere', da: 'at blive (tilbage)', presente: 'rimango rimani rimane rimaniamo rimanete rimangono', participio: 'rimasto', aux: 'essere', futuro: 'rimarrò' },
  { inf: 'tenere', da: 'at holde', presente: 'tengo tieni tiene teniamo tenete tengono', participio: 'tenuto', aux: 'avere', futuro: 'terrò' },
  { inf: 'uscire', da: 'at gå ud', presente: 'esco esci esce usciamo uscite escono', participio: 'uscito', aux: 'essere' },
  { inf: 'riuscire', da: 'at lykkes/klare', presente: 'riesco riesci riesce riusciamo riuscite riescono', participio: 'riuscito', aux: 'essere' },
  { inf: 'bere', da: 'at drikke', presente: 'bevo bevi beve beviamo bevete bevono', participio: 'bevuto', aux: 'avere', futuro: 'berrò', imperfetto: 'bevevo' },
  { inf: 'leggere', da: 'at læse', participio: 'letto', aux: 'avere' },
  { inf: 'scrivere', da: 'at skrive', participio: 'scritto', aux: 'avere' },
  { inf: 'chiedere', da: 'at spørge/bede om', participio: 'chiesto', aux: 'avere' },
  { inf: 'rispondere', da: 'at svare', participio: 'risposto', aux: 'avere' },
  { inf: 'chiudere', da: 'at lukke', participio: 'chiuso', aux: 'avere' },
  { inf: 'aprire', da: 'at åbne', participio: 'aperto', aux: 'avere' },
  { inf: 'scegliere', da: 'at vælge', presente: 'scelgo scegli sceglie scegliamo scegliete scelgono', participio: 'scelto', aux: 'avere' },
  { inf: 'vivere', da: 'at leve/bo', participio: 'vissuto', aux: 'begge', futuro: 'vivrò', note: 'Uden objekt oftest essere (è vissuto a Roma), med objekt avere (ha vissuto una vita felice).' },
  { inf: 'nascere', da: 'at blive født', participio: 'nato', aux: 'essere' },
  { inf: 'morire', da: 'at dø', presente: 'muoio muori muore moriamo morite muoiono', participio: 'morto', aux: 'essere' },
  { inf: 'piacere', da: 'at behage (kunne lide)', presente: 'piaccio piaci piace piacciamo piacete piacciono', participio: 'piaciuto', aux: 'essere', note: 'Mi piace la pizza → mi è piaciuta la pizza.' },
  { inf: 'perdere', da: 'at miste/tabe', participio: 'perso', participioAlt: 'perduto', aux: 'avere' },
  { inf: 'decidere', da: 'at beslutte', participio: 'deciso', aux: 'avere' },
  { inf: 'correre', da: 'at løbe', participio: 'corso', aux: 'begge', note: 'Uden mål avere (ho corso), mod et mål essere (sono corso a casa).' },
  { inf: 'succedere', da: 'at ske', participio: 'successo', aux: 'essere', note: 'Cos’è successo? = Hvad er der sket?' },
  { inf: 'vincere', da: 'at vinde', participio: 'vinto', aux: 'avere' },
  { inf: 'offrire', da: 'at tilbyde/byde på', participio: 'offerto', aux: 'avere' },
  { inf: 'salire', da: 'at gå op/stige på', presente: 'salgo sali sale saliamo salite salgono', participio: 'salito', aux: 'begge', note: 'Uden objekt essere (sono salito sul treno), med objekt avere (ho salito le scale).' },
  { inf: 'scendere', da: 'at gå ned/stige af', participio: 'sceso', aux: 'begge', note: 'Uden objekt essere (sono sceso dal treno), med objekt avere (ho sceso le scale).' },
  { inf: 'spegnere', da: 'at slukke', presente: 'spengo spegni spegne spegniamo spegnete spengono', participio: 'spento', aux: 'avere' },
  { inf: 'accendere', da: 'at tænde', participio: 'acceso', aux: 'avere' },
  { inf: 'togliere', da: 'at fjerne/tage af', presente: 'tolgo togli toglie togliamo togliete tolgono', participio: 'tolto', aux: 'avere' },
  { inf: 'porre', da: 'at stille/sætte', presente: 'pongo poni pone poniamo ponete pongono', participio: 'posto', aux: 'avere', futuro: 'porrò', imperfetto: 'ponevo', note: 'Mest i sammensætninger: proporre, comporre, supporre.' },
  { inf: 'tradurre', da: 'at oversætte', presente: 'traduco traduci traduce traduciamo traducete traducono', participio: 'tradotto', aux: 'avere', futuro: 'tradurrò', imperfetto: 'traducevo' },
  { inf: 'sedersi', da: 'at sætte sig', presente: 'mi siedo, ti siedi, si siede, ci sediamo, vi sedete, si siedono', participio: 'seduto', aux: 'essere' },
  { inf: 'ridere', da: 'at le', participio: 'riso', aux: 'avere' },
  { inf: 'piangere', da: 'at græde', participio: 'pianto', aux: 'avere' },
  { inf: 'rompere', da: 'at gå i stykker/ødelægge', participio: 'rotto', aux: 'avere' },
  { inf: 'spendere', da: 'at bruge (penge)', participio: 'speso', aux: 'avere' },
  { inf: 'discutere', da: 'at diskutere', participio: 'discusso', aux: 'avere' },
]

export interface EssereVerb {
  inf: string
  participio: string
  da: string
  /** Tager avere, når der er et objekt i akkusativ. */
  avereWithObject?: boolean
}

export interface EssereGroup {
  title: string
  verbs: EssereVerb[]
}

const ev = (inf: string, participio: string, da: string, avereWithObject = false): EssereVerb =>
  ({ inf, participio, da, avereWithObject })

// Verber der tager essere i passato prossimo.
export const ESSERE_GROUPS: EssereGroup[] = [
  {
    title: 'Bevægelse til eller fra et sted',
    verbs: [
      ev('andare', 'andato', 'at gå/tage hen'), ev('venire', 'venuto', 'at komme'), ev('arrivare', 'arrivato', 'at ankomme'),
      ev('partire', 'partito', 'at rejse/tage af sted'), ev('tornare', 'tornato', 'at vende tilbage'),
      ev('uscire', 'uscito', 'at gå ud'), ev('entrare', 'entrato', 'at gå ind'), ev('cadere', 'caduto', 'at falde'),
      ev('fuggire', 'fuggito', 'at flygte'), ev('salire', 'salito', 'at gå op/stige på', true),
      ev('scendere', 'sceso', 'at gå ned/stige af', true), ev('passare', 'passato', 'at komme forbi', true),
      ev('correre', 'corso', 'at løbe (mod et mål)', true),
    ],
  },
  {
    title: 'At være og blive',
    verbs: [
      ev('essere', 'stato', 'at være'), ev('stare', 'stato', 'at være/have det'), ev('restare', 'restato', 'at blive'),
      ev('rimanere', 'rimasto', 'at blive (tilbage)'), ev('vivere', 'vissuto', 'at leve/bo', true),
    ],
  },
  {
    title: 'Forandring',
    verbs: [
      ev('nascere', 'nato', 'at blive født'), ev('morire', 'morto', 'at dø'), ev('diventare', 'diventato', 'at blive (til)'),
      ev('crescere', 'cresciuto', 'at vokse', true), ev('invecchiare', 'invecchiato', 'at blive gammel'),
      ev('dimagrire', 'dimagrito', 'at tabe sig'), ev('ingrassare', 'ingrassato', 'at tage på'),
      ev('cambiare', 'cambiato', 'at ændre sig', true), ev('aumentare', 'aumentato', 'at stige', true),
      ev('diminuire', 'diminuito', 'at falde/blive mindre', true), ev('cominciare', 'cominciato', 'at begynde', true),
      ev('finire', 'finito', 'at slutte', true),
    ],
  },
  {
    title: 'Ske, lykkes, synes, behage',
    verbs: [
      ev('succedere', 'successo', 'at ske'), ev('accadere', 'accaduto', 'at ske'), ev('capitare', 'capitato', 'at ske/hænde'),
      ev('riuscire', 'riuscito', 'at lykkes/klare'), ev('sembrare', 'sembrato', 'at virke/synes'),
      ev('parere', 'parso', 'at synes'), ev('piacere', 'piaciuto', 'at behage (kunne lide)'),
      ev('dispiacere', 'dispiaciuto', 'at gøre ondt/beklage'), ev('mancare', 'mancato', 'at mangle/savne', true),
      ev('bastare', 'bastato', 'at være nok'), ev('servire', 'servito', 'at være til nytte', true),
      ev('costare', 'costato', 'at koste'), ev('valere', 'valso', 'at være værd'), ev('durare', 'durato', 'at vare'),
      ev('dipendere', 'dipeso', 'at afhænge'),
    ],
  },
  {
    title: 'Refleksive verber (alle tager essere)',
    verbs: [
      ev('alzarsi', 'alzato', 'at stå op'), ev('svegliarsi', 'svegliato', 'at vågne'), ev('chiamarsi', 'chiamato', 'at hedde'),
      ev('lavarsi', 'lavato', 'at vaske sig'), ev('vestirsi', 'vestito', 'at klæde sig på'), ev('sedersi', 'seduto', 'at sætte sig'),
      ev('divertirsi', 'divertito', 'at more sig'), ev('sentirsi', 'sentito', 'at føle sig'),
      ev('accorgersi', 'accorto', 'at opdage/lægge mærke til'), ev('innamorarsi', 'innamorato', 'at forelske sig'),
    ],
  },
  {
    title: 'Vejr (både essere og avere bruges)',
    verbs: [ev('piovere', 'piovuto', 'at regne'), ev('nevicare', 'nevicato', 'at sne')],
  },
]

export const ESSERE_RULES = [
  'Med essere bøjes participiet efter subjektet: Marco è andato, Maria è andata, siamo andati, le ragazze sono andate.',
  'Med avere bøjes participiet ikke: ho mangiato, abbiamo mangiato. Undtagelse: når lo/la/li/le står foran (l’ho vista, le ho comprate).',
  'Verber med * tager avere, når der er et objekt i akkusativ: Il film è finito, men Ho finito il libro.',
  'Huskeregel: verber, der ikke kan have et objekt i akkusativ og handler om bevægelse, tilstand eller forandring, tager essere.',
]

export const PRONOUN_TABLE = {
  head: ['', 'Akkusativ', 'Dativ', 'Ubundet'],
  rows: [
    ['mig', 'mi', 'mi', 'me'],
    ['dig', 'ti', 'ti', 'te'],
    ['ham, den, det', 'lo', 'gli', 'lui'],
    ['hende, den, det', 'la', 'le', 'lei'],
    ['Dem (høfligt)', 'la', 'le', 'lei'],
    ['os', 'ci', 'ci', 'noi'],
    ['jer', 'vi', 'vi', 'voi'],
    ['dem (hankøn)', 'li', 'gli', 'loro'],
    ['dem (hunkøn)', 'le', 'gli', 'loro'],
  ],
}

export const PREP_RULES = [
  'a: byer og små øer (a Roma, a Ustica), klokkeslæt (alle otto), dativ, altså modtageren (do il libro a Marco, chiedo al professore), steder man går hen til (al bar, al mare), faste udtryk (a casa, a scuola, a teatro, a letto, a piedi), etager (al terzo piano), hvor ofte (due volte al giorno), afstand (a due chilometri), alder (a vent’anni), smag og tilberedning af mad (gelato al limone, pasta alla norma), visse tillægsord (abituato a, disposto a), verbum + a + grundform (imparo a nuotare, comincio a capire, vado a dormire).',
  'in: lande, landsdele og store øer (in Italia, in Toscana, in Sicilia; men partire tager per: parto per la Sicilia), transportmidler (in treno, in macchina), steder uden artikel (in cucina, in ufficio, in banca, in centro, in città, in montagna), sprog (in italiano), årstider og måneder (in estate, in maggio), årstal (nel 2020), inde i en bestemt ting (nella borsa), faste udtryk (in ritardo).',
  'di: genitiv, altså ejer og tilhør (il libro di Marco, le strade di Roma), materiale (di legno), indhold og mængde (una tazza di caffè), oprindelse (sono di Roma, il pane di Monreale), navnet på et sted (la città di Palermo), emne og mening (parlare di, cosa pensi di), sammenligning og mål (più alto di me, più di due metri), mange tillægsord (contento di, stanco di, sicuro di), tid på dagen (di sera), verbum/udtryk + di (finisco di lavorare, cerco di, ho paura di), «noget» (del pane).',
  'da: fra et sted eller en person (vengo da Roma, dalla Danimarca, dal medico), hen til eller hos en person (vado dal medico, sono da Marco), siden/i om noget der stadig foregår (studio da due anni), formål (occhiali da sole, tazza da caffè), en ting der skal gøres noget ved (qualcosa da bere, una casa da affittare), som (da bambino), agens, altså «af» i passiv (scritto da Dante; efter fare + grundform oftest a), en periode fra … til (da lunedì a venerdì, dalle otto alle dodici), en start, også i fremtiden (da domani, dalle sette).',
  'su: på/oven på (sul tavolo, sul divano), om et emne, også når man læser eller skriver om det (un libro sulla storia, leggo qualcosa su Palermo; men parlare tager di), aviser og internet (sul giornale, su internet), ud til eller ud mod (sul mare, la finestra dà sulla strada), omkring et tal (sui trent’anni, sui cento euro), med ekstra di foran me, te, lui osv. (conto su di te, men conto su Marco).',
  'per: til en modtager (per te, libri per bambini), retning, også til lande og landsdele efter partire (parto per Roma, parto per la Sicilia, il treno per Napoli), afsluttet varighed (per tre ore), gennem (passo per Firenze, entro per la finestra), for at (per imparare), årsag (per il traffico), frist (per lunedì), faste udtryk (per la prima volta, per telefono).',
  'con: sammen med (vado con Marco, abito con lui), redskab (scrivo con la penna), tilbehør og kendetegn (tè con limone, una ragazza con i capelli biondi, camera con vista), måde (con piacere, con un sorriso), verber med con (parlare con, essere arrabbiato con, essere gentile con, d’accordo con), et bestemt transportmiddel (con il treno delle otto; ellers in treno). Trækkes ikke sammen (con il, con la).',
  'tra: tid fra nu, dansk «om» (tra dieci minuti, tra una settimana), mellem to ting (tra la banca e il bar), på et tidspunkt mellem to klokkeslæt (tra le cinque e le sei; hele perioden er dalle cinque alle sei), blandt (tra amici, tra i turisti), indbyrdes (tra noi, tra di noi). Tra og fra betyder det samme; vælg det, der lyder bedst (fra tre giorni, tra fratelli). Trækkes aldrig sammen.',
  'Præposition + bestemt artikel trækkes sammen. con og per gør det normalt ikke.',
]

// Dativ (indirekte påvirket) og akkusativ (direkte påvirket).

export interface CaseVerb {
  inf: string
  example: string
  da: string
}

export interface CaseGroup {
  title: string
  note: string
  verbs: CaseVerb[]
}

const cv = (inf: string, example: string, da: string): CaseVerb => ({ inf, example, da })

export const DATIVE_GROUPS: CaseGroup[] = [
  {
    title: 'Pas på: dativ på italiensk, ingen præposition på dansk',
    note: 'På dansk står personen uden præposition, men på italiensk står der a.',
    verbs: [
      cv('rispondere a', 'le rispondo', 'jeg svarer hende'),
      cv('chiedere a', 'gli chiedo', 'jeg spørger ham'),
      cv('domandare a', 'gli domando', 'jeg spørger ham'),
      cv('insegnare a', 'le insegno l’italiano', 'jeg lærer hende italiensk'),
      cv('assomigliare a', 'gli assomiglia', 'hun ligner ham'),
      cv('credere a', 'non gli credo', 'jeg tror ham ikke'),
      cv('voler bene a', 'le voglio bene', 'jeg holder af hende'),
      cv('ricordare a', 'gli ricordo l’appuntamento', 'jeg minder ham om aftalen'),
    ],
  },
  {
    title: 'Til nogen: give, sige, sende, vise …',
    note: 'Tingen er akkusativ (direkte påvirket), og personen er dativ (indirekte påvirket).',
    verbs: [
      cv('dare a', 'gli do il libro', 'jeg giver ham bogen'),
      cv('dire a', 'le dico la verità', 'jeg siger sandheden til hende'),
      cv('telefonare a', 'gli telefono', 'jeg ringer til ham'),
      cv('scrivere a', 'le scrivo una lettera', 'jeg skriver et brev til hende'),
      cv('mandare a', 'ti mando un messaggio', 'jeg sender dig en besked'),
      cv('regalare a', 'gli regalo un libro', 'jeg giver ham en bog (i gave)'),
      cv('mostrare a', 'ci mostri la foto?', 'viser du os billedet?'),
      cv('spiegare a', 'vi spiego la regola', 'jeg forklarer jer reglen'),
      cv('prestare a', 'mi presti la penna?', 'låner du mig pennen?'),
      cv('portare a', 'le porto un caffè', 'jeg kommer med en kaffe til hende'),
      cv('offrire a', 'ti offro un caffè', 'jeg byder dig på en kaffe'),
      cv('raccontare a', 'gli racconto una storia', 'jeg fortæller ham en historie'),
      cv('parlare a', 'le parlo', 'jeg taler til hende'),
      cv('sorridere a', 'le sorrido', 'jeg smiler til hende'),
    ],
  },
  {
    title: 'Omvendte verber: tingen er subjekt, personen er dativ',
    note: 'Verbet bøjes efter tingen: mi piace il film, mi piacciono i film.',
    verbs: [
      cv('piacere a', 'mi piace il caffè', 'jeg kan lide kaffe'),
      cv('mancare a', 'mi manchi', 'jeg savner dig'),
      cv('sembrare a', 'mi sembra giusto', 'det virker rigtigt for mig'),
      cv('servire a', 'ti serve aiuto?', 'har du brug for hjælp?'),
      cv('interessare a', 'ci interessa', 'det interesserer os'),
      cv('bastare a', 'mi basta', 'det er nok for mig'),
      cv('dispiacere a', 'mi dispiace', 'jeg er ked af det'),
      cv('succedere a', 'cosa ti è successo?', 'hvad er der sket med dig?'),
      cv('fare male a', 'mi fa male la testa', 'jeg har ondt i hovedet'),
      cv('stare bene a', 'ti sta bene', 'det klæder dig'),
      cv('fare piacere a', 'mi fa piacere', 'det glæder mig'),
    ],
  },
]

export const ACCUSATIVE_TRAPS: CaseGroup = {
  title: 'Omvendt: akkusativ på italiensk, præposition på dansk',
  note: 'Her er der ingen præposition på italiensk, så pronomenet er lo/la/li/le.',
  verbs: [
    cv('chiamare', 'la chiamo', 'jeg ringer til hende'),
    cv('ascoltare', 'lo ascolto', 'jeg lytter til ham'),
    cv('aspettare', 'l’aspetto', 'jeg venter på hende (la → l’ foran vokal)'),
    cv('cercare', 'li cerco', 'jeg leder efter dem'),
    cv('guardare', 'lo guardo', 'jeg ser på ham'),
    cv('pagare', 'lo pago io', 'jeg betaler for det'),
  ],
}

export const PENSARE_NOTE =
  'pensare a tager ikke gli: penso a lui (jeg tænker på ham), og om en ting ci penso (jeg tænker på det).'

// Eksempler per præposition: [brug, italiensk eksempel, dansk].
export interface PrepExamples {
  prep: string
  rows: [string, string, string][]
}

export const PREP_EXAMPLES: PrepExamples[] = [
  {
    prep: 'a',
    rows: [
      ['by', 'Abito a Roma.', 'Jeg bor i Rom.'],
      ['klokkeslæt', 'Ci vediamo alle otto.', 'Vi ses klokken otte.'],
      ['til en person (dativ)', 'Do il libro a Marco.', 'Jeg giver bogen til Marco.'],
      ['faste udtryk', 'Stasera resto a casa.', 'I aften bliver jeg hjemme.'],
      ['til fods', 'Vado a piedi.', 'Jeg går (til fods).'],
      ['verbum + a + grundform', 'Imparo a nuotare.', 'Jeg lærer at svømme.'],
      ['for at (efter bevægelse)', 'Vado a mangiare.', 'Jeg går hen og spiser.'],
      ['smag og tilbehør', 'Un gelato al cioccolato.', 'En chokoladeis.'],
      ['afstand', 'È a dieci minuti da qui.', 'Det ligger ti minutter herfra.'],
      ['tillægsord med a', 'Sono abituato al caldo.', 'Jeg er vant til varmen.'],
      ['måned (også in)', 'A maggio vado in Sicilia.', 'I maj tager jeg til Sicilien.'],
    ],
  },
  {
    prep: 'in',
    rows: [
      ['land og region', 'Vivo in Italia.', 'Jeg bor i Italien.'],
      ['transportmiddel', 'Vado in treno.', 'Jeg tager toget.'],
      ['rum og steder uden artikel', 'Sono in cucina.', 'Jeg er i køkkenet.'],
      ['rum og steder uden artikel', 'Lavoro in ufficio.', 'Jeg arbejder på kontoret.'],
      ['inde i noget (med artikel)', 'Le chiavi sono nella borsa.', 'Nøglerne er i tasken.'],
      ['årstal (med artikel)', 'Sono nato nel 1980.', 'Jeg er født i 1980.'],
      ['årstid (også d’estate)', 'In estate andiamo al mare.', 'Om sommeren tager vi til havet.'],
      ['hvor lang tid noget tager', 'L’ho fatto in due ore.', 'Jeg gjorde det på to timer.'],
      ['sprog', 'Parliamo in italiano.', 'Vi taler italiensk.'],
    ],
  },
  {
    prep: 'di',
    rows: [
      ['genitiv (ejer)', 'La macchina di Paolo.', 'Paolos bil.'],
      ['oprindelse (essere di)', 'Sono di Milano.', 'Jeg er fra Milano.'],
      ['indhold', 'Un bicchiere di vino.', 'Et glas vin.'],
      ['materiale', 'Una giacca di pelle.', 'En læderjakke.'],
      ['emne', 'Parliamo di politica.', 'Vi taler om politik.'],
      ['sammenligning', 'Marco è più alto di me.', 'Marco er højere end mig.'],
      ['mål', 'Il muro è alto più di due metri.', 'Muren er mere end to meter høj.'],
      ['navnet på et sted', 'La città di Palermo.', 'Byen Palermo.'],
      ['tillægsord med di', 'Sono contento del viaggio.', 'Jeg er glad for rejsen.'],
      ['noget (med artikel)', 'Compro del pane.', 'Jeg køber noget brød.'],
      ['verbum + di + grundform', 'Ho deciso di partire.', 'Jeg har besluttet at rejse.'],
      ['tid på døgnet', 'Di sera leggo.', 'Om aftenen læser jeg.'],
    ],
  },
  {
    prep: 'da',
    rows: [
      ['fra et sted (bevægelse)', 'Il treno parte da Milano.', 'Toget kører fra Milano.'],
      ['til en person', 'Vado dal medico.', 'Jeg går til lægen.'],
      ['fra en person', 'Torno adesso dal dentista.', 'Jeg kommer lige fra tandlægen.'],
      ['hos en person', 'Stasera ceno da Marco.', 'I aften spiser jeg hos Marco.'],
      ['siden/i (med presente)', 'Studio italiano da due anni.', 'Jeg har læst italiensk i to år.'],
      ['periode fra … til', 'Lavoro dalle otto alle dodici.', 'Jeg arbejder fra otte til tolv.'],
      ['formål', 'Una tazza da tè.', 'En tekop (una tazza di tè = en kop te).'],
      ['noget at gøre', 'Ho molto da fare.', 'Jeg har meget at lave.'],
      ['agens («af» i passiv)', 'Il libro è stato scritto da Calvino.', 'Bogen er skrevet af Calvino.'],
      ['som (alder, rolle)', 'Da bambino giocavo a calcio.', 'Som barn spillede jeg fodbold.'],
    ],
  },
  {
    prep: 'su',
    rows: [
      ['på/oven på', 'Il libro è sul tavolo.', 'Bogen ligger på bordet.'],
      ['op på', 'Salgo sul treno.', 'Jeg stiger på toget.'],
      ['om et emne', 'Un film sulla guerra.', 'En film om krigen.'],
      ['avis og internet', 'L’ho letto sul giornale.', 'Jeg læste det i avisen.'],
      ['ud mod', 'La camera dà su un cortile.', 'Værelset vender ud mod en gård.'],
      ['søge viden om', 'Mi informo sugli orari.', 'Jeg undersøger tiderne.'],
      ['cirka', 'Costa sui venti euro.', 'Det koster omkring 20 euro.'],
      ['ud af', 'Tre studenti su dieci.', 'Tre ud af ti studerende.'],
    ],
  },
  {
    prep: 'per',
    rows: [
      ['til en modtager', 'Questo regalo è per te.', 'Den her gave er til dig.'],
      ['destination med partire', 'Domani parto per Roma.', 'I morgen rejser jeg til Rom.'],
      ['varighed', 'Ho dormito per otto ore.', 'Jeg sov i otte timer.'],
      ['gennem', 'Passiamo per Firenze.', 'Vi kører gennem Firenze.'],
      ['ind gennem', 'Il gatto entra per la finestra.', 'Katten kommer ind gennem vinduet.'],
      ['for at + grundform', 'Studio per imparare.', 'Jeg studerer for at lære.'],
      ['årsag/tak', 'Grazie per l’aiuto.', 'Tak for hjælpen.'],
      ['middel', 'Te lo mando per email.', 'Jeg sender det til dig på mail.'],
    ],
  },
  {
    prep: 'con',
    rows: [
      ['sammen med', 'Vado al cinema con Marco.', 'Jeg går i biografen med Marco.'],
      ['redskab', 'Scrivo con la penna.', 'Jeg skriver med kuglepen.'],
      ['kendetegn', 'Una camera con vista sul mare.', 'Et værelse med havudsigt.'],
      ['måde', 'Con piacere!', 'Med glæde!'],
      ['verber med con', 'Sono d’accordo con te.', 'Jeg er enig med dig.'],
      ['«på» og «over for»', 'È gentile con tutti.', 'Hun er venlig over for alle.'],
      ['bestemt transportmiddel', 'Arrivo con il treno delle otto.', 'Jeg kommer med toget kl. 8.'],
    ],
  },
  {
    prep: 'tra/fra',
    rows: [
      ['om (tid fra nu)', 'Il treno parte tra dieci minuti.', 'Toget kører om ti minutter.'],
      ['mellem', 'La farmacia è tra la banca e il bar.', 'Apoteket ligger mellem banken og baren.'],
      ['på et tidspunkt mellem', 'Ci vediamo tra le cinque e le sei.', 'Vi ses engang mellem fem og seks.'],
      ['blandt', 'Siamo tra amici.', 'Vi er blandt venner.'],
      ['indbyrdes', 'Resta tra noi.', 'Det bliver mellem os.'],
      ['lyden afgør', 'Parto fra tre giorni.', 'Jeg rejser om tre dage.'],
    ],
  },
]
