import { themes } from './types'

export const WORDS_A0C = themes('A0', [
  {
    id: 'flere-tal', title: 'Flere tal', sub: 'Tal i hverdagen',
    tip: 'Tal skrives i ét ord. Priser siges med euro imellem: tre euro e cinquanta. Et telefonnummer siger man ofte ét eller to cifre ad gangen.',
    words: `due|to|To kaffe, tak.|___ caffè, per favore.|due|Due er ens i hankøn og hunkøn.
quattro|fire|Jeg bliver her i fire uger.|Resto qui ___ settimane.|quattro|To t’er, der holdes længe.
cinque|fem|Fem æbler, tak.|___ mele, per favore.|cinque
sette|syv|Ugen har syv dage.|La settimana ha ___ giorni.|sette|To t’er. Sete med ét t er tørst.
nove|ni|Markedet åbner klokken ni.|Il mercato apre alle ___.|nove
undici|elleve|Klokken er elleve.|Sono le ___.|undici
tredici|tretten|Hendes søn er tretten år.|Suo figlio ha ___ anni.|tredici
diciotto|atten|Man skal være atten år.|Bisogna avere ___ anni.|diciotto|Fra 17 til 19 kommer dici først: diciassette, diciotto, diciannove.
trenta|tredive|Juni har tredive dage.|Giugno ha ___ giorni.|trenta
cinquanta|halvtreds|Det koster halvtreds cent.|Costa ___ centesimi.|cinquanta
primo|første|Min første dag i Palermo.|Il mio ___ giorno a Palermo.|primo|Il giorno er hankøn: primo. I hunkøn: la prima volta.
secondo|anden|Værelset er på anden sal.|La camera è al ___ piano.|secondo|Il piano er hankøn: secondo.`,
  },
  {
    id: 'maaneder', title: 'Månederne', sub: 'Fra januar til december',
    tip: 'Måneder skrives med lille, som på dansk. «I maj» er a maggio. Datoen siges med almindelige tal: il due maggio. Kun den første er anderledes: il primo maggio.',
    words: `gennaio|januar|I januar er det koldt.|A ___ fa freddo.|gennaio
febbraio|februar|Jeg rejser i februar.|Parto a ___.|febbraio|To b’er.
marzo|marts|Foråret begynder i marts.|La primavera comincia a ___.|marzo
aprile|april|Påsken er i april i år.|Quest’anno Pasqua è ad ___.|aprile|Foran a bliver a til ad: ad aprile.
maggio|maj|Den første maj er fridag.|Il primo ___ è festa.|maggio|To g’er, der lyder som «dj».
giugno|juni|Skolen slutter i juni.|La scuola finisce a ___.|giugno
luglio|juli|I juli er der fest i Palermo.|A ___ c’è una festa a Palermo.|luglio|Festen er for Santa Rosalia.
agosto|august|I august er alle ved havet.|Ad ___ sono tutti al mare.|agosto|Foran a bliver a til ad: ad agosto.
settembre|september|Vandet er varmt i september.|A ___ l’acqua è calda.|settembre
ottobre|oktober|Min fødselsdag er i oktober.|Il mio compleanno è a ___.|ottobre|Foran o er både a og ad i orden.
novembre|november|I november regner det meget.|A ___ piove molto.|novembre
dicembre|december|Julen er i december.|Natale è a ___.|dicembre`,
  },
  {
    id: 'ugen-og-uret', title: 'Ugen og klokken', sub: 'Tirsdag, middag, sent',
    tip: 'Klokken er flertal: sono le tre. Kun klokken et, middag og midnat er ental: è l’una, è mezzogiorno. «Om mandagen» er il lunedì.',
    words: `martedì|tirsdag|I dag er det tirsdag.|Oggi è ___.|martedì|Accent på den sidste vokal.
giovedì|torsdag|Kurset er om torsdagen.|Il corso è il ___.|giovedì|Il foran dagen betyder «hver torsdag».
il giorno|dagen|Hav en god dag!|Buona giornata! È un bel ___.|giorno
la notte|natten|Natten er varm.|La ___ è calda.|notte
il pomeriggio|eftermiddagen|Om eftermiddagen er butikken lukket.|Il ___ il negozio è chiuso.|pomeriggio
mezzogiorno|klokken tolv om dagen|Vi spiser klokken tolv.|Mangiamo a ___.|mezzogiorno|Ordret «midt-dag».
mezzanotte|midnat|Det er midnat.|È ___.|mezzanotte
l’ora|timen, klokken|Hvad er klokken?|Che ___ è?|ora / ore|Man kan også sige Che ore sono?
il minuto|minuttet|Et minut, tak!|Un ___, per favore!|minuto / attimo / momento
presto|tidligt|Jeg står tidligt op.|Mi alzo ___.|presto|A presto! betyder «vi ses snart».
tardi|sent|Det er sent.|È ___.|tardi
il mese|måneden|Jeg bliver her i en måned.|Resto qui un ___.|mese`,
  },
  {
    id: 'lande-sprog', title: 'Lande og sprog', sub: 'Hvor du er fra, og hvad du taler',
    tip: 'Lande får in: abito in Italia. Byer får a: abito a Palermo. Sprog og nationalitet skrives med lille: sono danese, parlo danese.',
    words: `la Danimarca|Danmark|Jeg bor i Danmark.|Abito in ___.|Danimarca
l’Italia|Italien|Italien er smukt.|L’___ è bella.|Italia
danese|dansk, dansker|Jeg er dansk.|Sono ___.|danese|Ens for mænd og kvinder.
italiano|italiensk, italiener|Marco er italiener.|Marco è ___.|italiano|Marco er hankøn: italiano. Om en kvinde: italiana.
inglese|engelsk|Taler De engelsk?|Parla ___?|inglese
tedesco|tysk|Jeg taler lidt tysk.|Parlo un po’ di ___.|tedesco
francese|fransk|Min veninde er fransk.|La mia amica è ___.|francese|Ord på -ese er ens for mænd og kvinder.
la Sicilia|Sicilien|Palermo er på Sicilien.|Palermo è in ___.|Sicilia
la lingua|sproget|Italiensk er et smukt sprog.|L’italiano è una bella ___.|lingua|Lingua betyder også «tunge».
il paese|landet, landsbyen|Hvilket land er du fra?|Di che ___ sei?|paese
la città|byen|Palermo er en stor by.|Palermo è una grande ___.|città|Accent på den sidste vokal.
straniero|udlænding, fremmed|Peter er udlænding.|Peter è ___.|straniero|Om en kvinde: straniera.`,
  },
  {
    id: 'smaa-ord', title: 'De små ord', sub: 'og, men, med, her, også',
    tip: 'De små ord bliver brugt hele tiden. Kan du dem, kan du sætte to korte sætninger sammen til én god.',
    words: `e|og|En kaffe og en is.|Un caffè ___ un gelato.|e / ed|Uden accent. È med accent betyder «er».
ma|men|Det er lille, men smukt.|È piccolo ___ bello.|ma
o|eller|Kaffe eller te?|Caffè ___ tè?|o / oppure
con|med|En kaffe med mælk.|Un caffè ___ latte.|con / col|Foran en artikel bliver con stående: con il latte.
senza|uden|En te uden sukker.|Un tè ___ zucchero.|senza
anche|også|Jeg vil også gerne have en is.|___ io vorrei un gelato.|anche / anch'|Anche står lige foran det, det handler om.
molto|meget|Det er meget godt.|È ___ buono.|molto / tanto
poco|lidt, kun lidt|Jeg spiser kun lidt.|Mangio ___.|poco|Un po’ er «en smule». Poco er «ikke ret meget».
qui|her|Jeg er her.|Sono ___.|qui / qua
lì|der|Baren er der.|Il bar è ___.|lì / là|Med accent.
dopo|bagefter, efter|Vi spiser bagefter.|Mangiamo ___.|dopo / poi
sempre|altid|Nino er altid glad.|Nino è ___ contento.|sempre|Det står som regel lige efter verbet.`,
  },
  {
    id: 'arbejde-foerst', title: 'Hvad laver du?', sub: 'De mest almindelige job',
    tip: 'Man kan sige sono insegnante eller faccio l’insegnante. Med sono er der ingen artikel, med faccio er den med.',
    words: `l’insegnante|læreren|Jeg er lærer.|Sono ___.|insegnante|Ens for mænd og kvinder. Der er ingen artikel efter sono.
lo studente|den studerende|Paolo er studerende.|Paolo è ___.|studente|Om en kvinde: studentessa.
il medico|lægen|Jeg skal bruge en læge.|Ho bisogno di un ___.|medico / dottore
l’infermiera|sygeplejersken|Sara er sygeplejerske.|Sara è ___.|infermiera|Om en mand: infermiere.
il cuoco|kokken|Kokken er fra Catania.|Il ___ è di Catania.|cuoco
il cameriere|tjeneren|Tjeneren er meget venlig.|Il ___ è molto gentile.|cameriere|Om en kvinde: cameriera.
l’impiegato|kontoransat|Luca er kontoransat.|Luca è ___.|impiegato|Om en kvinde: impiegata.
il commesso|ekspedienten|Hvor er ekspedienten?|Dov’è il ___?|commesso|Om en kvinde: la commessa.
la pensione|pensionen|Min far er på pension.|Mio padre è in ___.|pensione
il lavoro|arbejdet|Hvad arbejder du med?|Che ___ fai?|lavoro|Ordret «hvilket arbejde laver du?».
l’ufficio|kontoret|Kontoret er i centrum.|L’___ è in centro.|ufficio
la scuola|skolen|Skolen er lukket i dag.|La ___ è chiusa oggi.|scuola`,
  },
])
