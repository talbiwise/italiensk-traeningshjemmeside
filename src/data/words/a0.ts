import { themes } from './types'

export const WORDS_A0 = themes('A0', [
  {
    id: 'saluti', title: 'Hils og vær høflig', sub: 'Goddag, tak, undskyld',
    tip: 'Man siger buongiorno til sidst på eftermiddagen og derefter buonasera. Buonanotte siger man kun, når nogen skal i seng. Ciao er til dem, man siger du til.',
    words: `buongiorno|goddag, godmorgen|Goddag, fru Bruni!|___, signora Bruni!|buongiorno / buon giorno|Ciao bruger man kun til folk, man siger du til.
buonasera|godaften|Godaften, et bord til to.|___, un tavolo per due.|buonasera / buona sera|Det siges fra sidst på eftermiddagen, når man kommer.
buonanotte|godnat|Godnat, sov godt!|___, dormi bene!|buonanotte / buona notte|Kun når man skal sove. Om aftenen hilser man med buonasera.
ciao|hej, farvel|Hej Marco, hvordan går det?|___ Marco, come va?|ciao|Ciao bruges både, når man kommer, og når man går.
arrivederci|farvel|Tak og farvel!|Grazie e ___!|arrivederci / arrivederLa|Ordret «på gensyn», og det passer også til folk, man er De’s med.
grazie|tak|Mange tak!|___ mille!|grazie|Ordret «tusind tak». E’et til sidst skal kunne høres.
prego|selv tak, værsgo|– Tak! – Selv tak!|– Grazie! – ___!|prego / di niente / figurati|Prego bruges også, når man byder nogen indenfor eller lader dem gå først.
per favore|vær så venlig|En kaffe, tak. (når man beder om noget)|Un caffè, ___.|per favore / per piacere|Dansk siger «tak», men når man beder om noget, siger man per favore og ikke grazie.
scusi|undskyld (til en, man siger De til)|Undskyld, hvor er stationen?|___, dov’è la stazione?|scusi / mi scusi|Til en ven siger man scusa.
mi dispiace|det er jeg ked af, beklager|Beklager, jeg ved det ikke.|___, non lo so.|mi dispiace / mi spiace|Scusi beder om opmærksomhed eller tilgivelse. Mi dispiace siger, at man er ked af det.
piacere|rart at møde dig|– Jeg hedder Anna. – Rart at møde dig!|– Sono Anna. – ___!|piacere|Ordet betyder «fornøjelse». Man siger det, når man giver hånd første gang.
a domani|vi ses i morgen|Farvel, vi ses i morgen!|Ciao, ___!|a domani|A bruges sådan med alle tidspunkter: a stasera, a lunedì.`,
  },
  {
    id: 'numeri', title: 'Tal', sub: 'Fra nul til tusind',
    tip: 'Fra tyve og op sættes tallene sammen i ét ord: ventidue. Foran uno og otto falder den sidste vokal væk: ventuno, ventotto. Der er ingen «og» som i «toogtyve».',
    words: `uno|en, et|Et, to, tre!|___, due, tre!|uno|Når man tæller, hedder det uno. Foran et navneord bliver det til un, uno eller una.
tre|tre|Vi er tre.|Siamo in ___.|tre|Essere in tre betyder, at man er tre personer.
sei|seks|Klokken er seks.|Sono le ___.|sei|Sei betyder også «du er». Sammenhængen viser, hvilket det er.
otto|otte|Jeg vågner klokken otte.|Mi sveglio alle ___.|otto
dieci|ti|Det koster ti euro.|Costa ___ euro.|dieci|Euro hedder det samme i ental og flertal.
dodici|tolv|Børnene er tolv i alt.|I bambini sono ___ in tutto.|dodici
quindici|femten|Bussen kommer om femten minutter.|L’autobus arriva tra ___ minuti.|quindici
venti|tyve|Jeg har boet her i tyve år.|Abito qui da ___ anni.|venti
ventuno|enogtyve|Min datter er enogtyve år.|Mia figlia ha ___ anni.|ventuno / ventun|Venti mister i’et foran uno: ventuno.
quarantotto|otteogfyrre|Bogen koster otteogfyrre euro.|Il libro costa ___ euro.|quarantotto|Quaranta mister a’et foran otto. Tiere kommer først: fyrre-otte.
cento|hundrede|Hotellet har hundrede værelser.|L’hotel ha ___ camere.|cento|Der siges ikke «et» foran: bare cento.
mille|tusind|Huset har kostet tusind euro om måneden.|La casa è costata ___ euro al mese.|mille|Et tusind er mille, men to tusind er duemila.`,
  },
  {
    id: 'famiglia', title: 'Familien', sub: 'Mor, far, søn og datter',
    tip: 'Foran ét familiemedlem er der ingen artikel efter mio og mia: mia madre. I flertal kommer den med: i miei fratelli.',
    words: `la madre|moren|Min mor bor i Odense.|Mia ___ abita a Odense.|madre / mamma|Madre er neutralt. I daglig tale siger man mamma.
il padre|faren|Hendes far er læge.|Suo ___ è medico.|padre|Papà siger man mest til og om sin egen far.
il fratello|broren|Jeg har en bror.|Ho un ___.|fratello
la sorella|søsteren|Min søster hedder Louise.|Mia ___ si chiama Louise.|sorella
il figlio|sønnen|Vores søn er syv år.|Nostro ___ ha sette anni.|figlio|I flertal betyder i figli både «sønnerne» og «børnene».
la figlia|datteren|Deres datter læser i Rom.|La loro ___ studia a Roma.|figlia
il marito|ægtemanden|Hendes mand er italiener.|Suo ___ è italiano.|marito|Uomo er en mand, og marito er den, man er gift med.
la moglie|hustruen|Hans kone taler dansk.|Sua ___ parla danese.|moglie
i genitori|forældrene|Mine forældre er på ferie.|I miei ___ sono in vacanza.|genitori|Pas på: parenti betyder «slægtninge», ikke «forældre».
il nonno|bedstefaren|Min bedstefar er halvfems år.|Mio ___ ha novant’anni.|nonno|I flertal er i nonni «bedsteforældrene».
il bambino|barnet|Barnet sover.|Il ___ dorme.|bambino / bimbo|Et barn i almindelighed. Er det ens eget, siger man figlio.
l’amico|vennen|Paolo er en gammel ven.|Paolo è un vecchio ___.|amico`,
  },
  {
    id: 'mangiare', title: 'Mad og drikke', sub: 'Det første, du bestiller',
    tip: 'Un caffè er altid en espresso. Vil du have mælk i, hedder det un macchiato eller un cappuccino, og det sidste drikker de fleste kun om formiddagen.',
    words: `l’acqua|vandet|Et glas vand, tak.|Un bicchiere d’___, per favore.|acqua|Hunkøn: l’acqua fredda.
il caffè|kaffen|Jeg vil gerne have en kaffe.|Vorrei un ___.|caffè|Beder du om un caffè, får du en espresso.
il tè|teen|Om eftermiddagen drikker hun en te.|Il pomeriggio beve un ___.|tè / thè|Accenten skiller det fra te, der betyder «dig».
il latte|mælken|Mælken er i køleskabet.|Il ___ è nel frigo.|latte|Bestiller du un latte på en bar, får du et glas mælk.
il pane|brødet|Brødet er friskt.|Il ___ è fresco.|pane
il formaggio|osten|Et brød med ost.|Un panino con il ___.|formaggio
la carne|kødet|Jeg spiser ikke kød.|Non mangio ___.|carne
il pesce|fisken|I dag spiser vi fisk.|Oggi mangiamo il ___.|pesce
la mela|æblet|Jeg spiser et æble.|Mangio una ___.|mela|Mela er frugten. Træet hedder melo.
il vino|vinen|Et glas vin.|Un bicchiere di ___.|vino
la birra|øllet|En kold øl, tak!|Una ___ fredda, per favore!|birra
il conto|regningen|Regningen, tak.|Il ___, per favore.|conto|Conto er også en konto i banken.`,
  },
  {
    id: 'giorni', title: 'Dage og tid', sub: 'Mandag, i dag, i morgen',
    tip: 'Ugedage skrives med lille. Lunedì betyder «på mandag», og il lunedì betyder «om mandagen», altså hver mandag.',
    words: `lunedì|mandag|På mandag arbejder jeg.|___ lavoro.|lunedì|Ingen præposition: «på» siges ikke. Husk accenten.
mercoledì|onsdag|Kurset er om onsdagen.|Il corso è il ___.|mercoledì|Med il betyder det hver onsdag.
venerdì|fredag|Vi ses på fredag.|Ci vediamo ___.|venerdì
sabato|lørdag|Lørdag aften går vi ud.|___ sera usciamo.|sabato|Sabato og domenica har ingen accent.
domenica|søndag|Museet er lukket om søndagen.|Il museo è chiuso la ___.|domenica|Søndag er den eneste ugedag i hunkøn: la domenica.
oggi|i dag|I dag skinner solen.|___ c’è il sole.|oggi
domani|i morgen|I morgen tager vi til stranden.|___ andiamo al mare.|domani
ieri|i går|I går var det koldt.|___ faceva freddo.|ieri
adesso|nu|Jeg kan ikke nu.|___ non posso.|adesso / ora|Ora betyder også «nu», men som navneord er l’ora «timen».
la mattina|morgenen, formiddagen|Om morgenen drikker jeg kaffe.|La ___ bevo un caffè.|mattina|Italiensk har ét ord for morgen og formiddag.
la sera|aftenen|Om aftenen ser vi fjernsyn.|La ___ guardiamo la televisione.|sera
la settimana|ugen|Jeg bliver her en uge.|Resto qui una ___.|settimana`,
  },
])
