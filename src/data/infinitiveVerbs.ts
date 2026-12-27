// 100 almindelige verber, der kan stå foran et andet verbum i grundform, og præpositionen imellem dem.
// Claudes udvalg, ikke en bestemt frekvensliste. Vises som én alfabetisk tabel på hjælpesiden om præpositioner.
// «–» betyder ingen præposition. Testet: 100 rækker, alfabetisk, ingen gentagelser, og de passer med øvelserne.

export type VerbCategory = 'bevaegelse' | 'begynde' | 'laere' | 'overtale' | 'slutte' | 'sige' | 'taenke' | 'foele' | 'kunne' | 'se' | 'andre'

/** Kategorierne som huskehjælp. `prep` er det, de fleste i gruppen tager; et verbum uden den præposition vises som undtagelse. */
export const VERB_CATEGORIES: { id: VerbCategory; title: string; prep?: string }[] = [
  { id: 'bevaegelse', title: 'Bevægelse og at blive', prep: 'a' },
  { id: 'begynde', title: 'Begynde og fortsætte', prep: 'a' },
  { id: 'laere', title: 'Lære, prøve og hjælpe', prep: 'a' },
  { id: 'overtale', title: 'Overtale og tvinge', prep: 'a' },
  { id: 'slutte', title: 'Slutte og lade være', prep: 'di' },
  { id: 'sige', title: 'Sige, bede og love', prep: 'di' },
  { id: 'taenke', title: 'Tænke, beslutte og huske', prep: 'di' },
  { id: 'foele', title: 'Føle og håbe', prep: 'di' },
  { id: 'kunne', title: 'Kunne, skulle og ville', prep: '–' },
  { id: 'se', title: 'Se, høre og lade', prep: '–' },
  { id: 'andre', title: 'Andre' },
]

/** Brugerens egen korte huskeregel. Den eneste om a og di foran grundform: vises øverst ved tabellen og med ét tryk under svaret. */
export const VERB_RULE: { prep: string; when: string }[] = [
  { prep: 'a', when: 'bevægelse, begynde og fortsætte, lære, prøve, hjælpe og lykkes, overtale' },
  { prep: '–', when: 'kunne, skulle, ville og foretrække, se, høre og lade' },
  { prep: 'di', when: 'næsten alle andre' },
  { prep: 'per', when: '«for at»: telefono per sapere' },
  { prep: 'da', when: 'efter qualcosa, niente, molto eller en ting: qualcosa da leggere' },
]
export const VERB_RULE_TIP: [string, string] = ['cercare di', 'prøve']

/** Handler øvelsen selv om undtagelsen (cerco ___ dormire)? */
export const revealsTip = (task: string): boolean => /\bcerc\p{L}+ ___/iu.test(task)

export type InfinitiveVerb = [verb: string, prep: string, da: string, category: VerbCategory]

export const isException = ([, prep, , category]: InfinitiveVerb): boolean => {
  const usual = VERB_CATEGORIES.find((c) => c.id === category)?.prep
  return usual !== undefined && !prep.split(' / ').includes(usual)
}

export const INFINITIVE_VERBS: InfinitiveVerb[] = [
  ['abituarsi', 'a', 'vænne sig til', 'begynde'],
  ['accettare', 'di', 'gå med til', 'sige'],
  ['accorgersi', 'di', 'opdage', 'taenke'],
  ['aiutare', 'a', 'hjælpe med', 'laere'],
  ['ammettere', 'di', 'indrømme', 'sige'],
  ['andare', 'a', 'gå hen og', 'bevaegelse'],
  ['aspettare', 'di', 'vente på', 'taenke'],
  ['aspettarsi', 'di', 'regne med', 'taenke'],
  ['avere', 'da', 'have noget, man skal (ho da fare)', 'kunne'],
  ['avere bisogno', 'di', 'have brug for', 'foele'],
  ['avere paura', 'di', 'være bange for', 'foele'],
  ['avere voglia', 'di', 'have lyst til', 'foele'],
  ['bastare', '–', 'være nok', 'kunne'],
  ['bisognare', '–', 'være nødvendigt (bisogna: man skal)', 'kunne'],
  ['cercare', 'di', 'prøve', 'laere'],
  ['chiedere', 'di', 'bede om', 'sige'],
  ['cominciare', 'a / con', 'a: begynde at. con: begynde med at (med artikel: col dire)', 'begynde'],
  ['consigliare', 'di', 'råde til', 'sige'],
  ['consistere', 'in', 'bestå i (med artikel: nel fare)', 'andre'],
  ['continuare', 'a', 'fortsætte', 'begynde'],
  ['convincere', 'a', 'overtale til', 'overtale'],
  ['correre', 'a', 'løbe hen og', 'bevaegelse'],
  ['costringere', 'a', 'tvinge til', 'overtale'],
  ['credere', 'di', 'tro', 'taenke'],
  ['decidere', 'di', 'beslutte', 'taenke'],
  ['desiderare', '–', 'ønske', 'kunne'],
  ['dimenticare', 'di', 'glemme', 'taenke'],
  ['dire', 'di', 'sige til (nogen), at de skal', 'sige'],
  ['divertirsi', 'a', 'more sig med', 'foele'],
  ['dovere', '–', 'skulle, være nødt til', 'kunne'],
  ['entrare', 'a', 'gå ind og', 'bevaegelse'],
  ['evitare', 'di', 'undgå', 'slutte'],
  ['fare', '–', 'få (nogen) til', 'se'],
  ['fermarsi', 'a', 'standse og', 'bevaegelse'],
  ['fingere', 'di', 'lade som om', 'taenke'],
  ['finire', 'di / per', 'di: blive færdig med. per: ende med', 'slutte'],
  ['guardare', '–', 'se på (nogen gøre noget)', 'se'],
  ['imparare', 'a', 'lære (selv)', 'laere'],
  ['impedire', 'di', 'forhindre i', 'sige'],
  ['iniziare', 'a', 'begynde', 'begynde'],
  ['insegnare', 'a', 'lære (en anden)', 'laere'],
  ['insistere', 'per', 'insistere på', 'sige'],
  ['invitare', 'a', 'invitere til', 'overtale'],
  ['lasciare', '–', 'lade', 'se'],
  ['mandare', 'a', 'sende (nogen) hen for at', 'bevaegelse'],
  ['meritare', 'di', 'fortjene', 'andre'],
  ['mettersi', 'a', 'gå i gang med', 'begynde'],
  ['minacciare', 'di', 'true med', 'sige'],
  ['obbligare', 'a', 'tvinge til', 'overtale'],
  ['offrire', 'di', 'tilbyde', 'sige'],
  ['ordinare', 'di', 'give ordre til', 'sige'],
  ['osare', '–', 'turde', 'kunne'],
  ['passare', 'a', 'komme forbi og', 'bevaegelse'],
  ['pensare', 'di / a', 'di: have tænkt sig. a: tænke på, sørge for', 'taenke'],
  ['pentirsi', 'di', 'fortryde', 'foele'],
  ['permettere', 'di', 'give lov til', 'sige'],
  ['piacere', '–', 'kunne lide', 'kunne'],
  ['portare', 'a', 'tage (nogen) med hen for at', 'bevaegelse'],
  ['potere', '–', 'kunne, måtte', 'kunne'],
  ['preferire', '–', 'foretrække', 'kunne'],
  ['pregare', 'di', 'bede (nogen) om', 'sige'],
  ['preoccuparsi', 'di', 'sørge for', 'foele'],
  ['prepararsi', 'a', 'gøre sig klar til', 'begynde'],
  ['proibire', 'di', 'forbyde', 'sige'],
  ['promettere', 'di', 'love', 'sige'],
  ['proporre', 'di', 'foreslå', 'sige'],
  ['provare', 'a', 'prøve', 'laere'],
  ['rendersi conto', 'di', 'blive klar over', 'taenke'],
  ['restare', 'a', 'blive og', 'bevaegelse'],
  ['ricordare', 'di', 'huske', 'taenke'],
  ['ricordarsi', 'di', 'huske', 'taenke'],
  ['rifiutare', 'di', 'afslå', 'slutte'],
  ['rimanere', 'a', 'blive og', 'bevaegelse'],
  ['ringraziare', 'di / per', 'takke for', 'sige'],
  ['rinunciare', 'a', 'opgive', 'slutte'],
  ['rischiare', 'di', 'risikere', 'andre'],
  ['riuscire', 'a', 'kunne, lykkes med', 'laere'],
  ['salire', 'a', 'gå op og', 'bevaegelse'],
  ['sapere', '–', 'kunne (have lært)', 'kunne'],
  ['scegliere', 'di', 'vælge', 'taenke'],
  ['scendere', 'a', 'gå ned og', 'bevaegelse'],
  ['scusarsi', 'di / per', 'undskylde', 'sige'],
  ['sembrare', '– / di', 'se ud til. Med di: mi sembra di (jeg synes, jeg)', 'kunne'],
  ['sentire', '–', 'høre (nogen gøre noget)', 'se'],
  ['servire', 'a', 'bruges til', 'andre'],
  ['sforzarsi', 'di', 'anstrenge sig for', 'laere'],
  ['smettere', 'di', 'holde op med', 'slutte'],
  ['sognare', 'di', 'drømme om', 'foele'],
  ['sperare', 'di', 'håbe', 'foele'],
  ['stancarsi', 'di', 'blive træt af', 'foele'],
  ['stare', 'per / a', 'per: være lige ved. a: stå eller sidde og', 'bevaegelse'],
  ['suggerire', 'di', 'foreslå', 'sige'],
  ['temere', 'di', 'frygte', 'foele'],
  ['tentare', 'di', 'forsøge', 'laere'],
  ['tornare', 'a', 'komme tilbage og, gøre igen', 'bevaegelse'],
  ['uscire', 'a / per', 'gå ud og', 'bevaegelse'],
  ['vedere', '–', 'se (nogen gøre noget)', 'se'],
  ['venire', 'a', 'komme og', 'bevaegelse'],
  ['vergognarsi', 'di', 'skamme sig over', 'foele'],
  ['volere', '–', 'ville', 'kunne'],
]

export const INFINITIVE_VERBS_TITLE = '100 verber foran et andet verbum'
