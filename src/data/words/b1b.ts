import { themes } from './types'

export const WORDS_B1C = themes('B1', [
  {
    id: 'helbred', title: 'Hos lægen og på hospitalet', sub: 'Symptomer, undersøgelser og råd',
    tip: 'Lægen bruger bydeform med Lei: respiri (træk vejret), apra la bocca (åbn munden), si spogli (tag tøjet af).',
    words: `il sintomo|symptomet|Hvilke symptomer har De?|Quali ___ ha?|sintomi
l’ospedale|hospitalet|Hun ligger på hospitalet.|È in ___.|ospedale|In ospedale står uden artikel.
il paziente|patienten|Patienten sover.|Il ___ dorme.|paziente
l’esame del sangue|blodprøven|Jeg skal have taget en blodprøve.|Devo fare gli esami del ___.|sangue|Italiensk bruger som regel flertal: gli esami del sangue.
l’allergia|allergien|Jeg har allergi over for valnødder.|Ho un’___ alle noci.|allergia|Le noci er kun valnødder. Nødder i almindelighed er la frutta a guscio. Tåler man ikke nødder, er det dét, man skal sige.
la ferita|såret|Såret er ikke dybt.|La ___ non è profonda.|ferita
rompersi|brække|Hun har brækket armen.|Si è ___ un braccio.|rotta|Refleksivt på italiensk: si è rotta un braccio. Man kan også sige rotto.
svenire|besvime|En dame er besvimet.|Una signora è ___.|svenuta
respirare|trække vejret|Træk vejret dybt! (lægen til dig)|___ profondamente!|respiri|Høflig bydeform på -are: respiri.
la cura|behandlingen|Behandlingen varer ti dage.|La ___ dura dieci giorni.|cura / terapia
curare|behandle, helbrede|Lægen har behandlet mig godt.|Il medico mi ha ___ bene.|curato / curata
operare|operere|De opererer ham i morgen.|Lo ___ domani.|operano / opereranno
la gravidanza|graviditeten|Hun er i den femte måned af graviditeten.|È al quinto mese di ___.|gravidanza
incinta|gravid|Min søster er gravid.|Mia sorella è ___.|incinta
ingrassare|tage på|Jeg har taget tre kilo på.|Sono ___ di tre chili.|ingrassato / ingrassata
dimagrire|tabe sig|Min far har tabt sig.|Mio padre è ___.|dimagrito
la dieta|diæten, slankekuren|Jeg er på kur.|Sono a ___.|dieta
in forma|i form|Du er i fin form!|Sei in ___!|forma`,
  },
  {
    id: 'uddannelse', title: 'Skole og uddannelse', sub: 'Fra skolegang til universitet',
    tip: 'Italienske børn går 5 år i scuola elementare, 3 i scuola media og 5 i scuola superiore, som fx er et liceo.',
    words: `la scuola superiore|gymnasiet, ungdomsuddannelsen|Min søn går i gymnasiet.|Mio figlio va alle ___.|superiori|I daglig tale: le superiori.
l’università|universitetet|Hun læser på universitetet.|Studia all’___.|università
laurearsi|tage en universitetsgrad|Jeg blev færdig på universitetet i 2010.|Mi sono ___ nel 2010.|laureato / laureata
la laurea|universitetsgraden|Han har en grad i historie.|Ha una ___ in storia.|laurea
iscriversi|melde sig ind|Jeg har meldt mig til et kursus.|Mi sono ___ a un corso.|iscritto / iscritta
la materia|faget|Hvad var dit yndlingsfag?|Qual era la tua ___ preferita?|materia
il professore|læreren, professoren|Læreren i matematik var streng.|Il ___ di matematica era severo.|professore|Bruges om lærere fra scuola media og op.
la maestra|lærerinden i de små klasser|Frøkenen læser en historie.|La ___ legge una storia.|maestra
superare un esame|bestå en eksamen|Jeg har bestået eksamen!|Ho ___ l’esame!|superato / passato
bocciare|dumpe (nogen)|I det andet år dumpede de ham.|Al secondo anno l’hanno ___.|bocciato
prendere appunti|tage noter|Jeg tager altid noter.|Prendo sempre ___.|appunti
l’aula|klasselokalet|Lokalet er på første sal.|L’___ è al primo piano.|aula
la borsa di studio|stipendiet|Hun har fået et stipendium.|Ha ricevuto una ___ di studio.|borsa
la ricerca|opgaven, forskningen|Børnene laver en opgave om vulkaner.|I bambini fanno una ___ sui vulcani.|ricerca
il livello|niveauet|På hvilket niveau er du?|A che ___ sei?|livello
migliorare|blive bedre, forbedre|Dit italiensk er blevet bedre.|Il tuo italiano è ___.|migliorato`,
  },
  {
    id: 'arbejdsliv', title: 'Arbejdslivet', sub: 'Søge job, møder og kolleger',
    tip: 'Man sender et CV (il curriculum) og går til samtale (il colloquio). Fare domanda er at søge.',
    words: `il curriculum|CV’et|Jeg har sendt mit CV.|Ho mandato il ___.|curriculum / CV
il colloquio|jobsamtalen|Jeg har en samtale i morgen.|Domani ho un ___.|colloquio
fare domanda|søge (et job)|Jeg har søgt om et job.|Ho fatto ___ per un lavoro.|domanda
a tempo pieno|på fuld tid|Hun arbejder på fuld tid.|Lavora a tempo ___.|pieno
part-time|på deltid|Jeg ville gerne arbejde på deltid.|Vorrei lavorare ___.|part-time
il turno|vagten, turen|Min vagt slutter klokken ti.|Il mio ___ finisce alle dieci.|turno|Også «tur»: è il mio turno, det er min tur.
disoccupato|arbejdsløs|Hans bror er arbejdsløs.|Suo fratello è ___.|disoccupato
l’aumento|lønforhøjelsen|Jeg har bedt om lønforhøjelse.|Ho chiesto un ___.|aumento
l’esperienza|erfaringen|De søger en med erfaring.|Cercano qualcuno con ___.|esperienza
il compito|opgaven|Min opgave er at svare kunderne.|Il mio ___ è rispondere ai clienti.|compito
organizzare|arrangere|Vi skal arrangere et møde.|Dobbiamo ___ una riunione.|organizzare
la fabbrica|fabrikken|Fabrikken lukkede for to år siden.|La ___ ha chiuso due anni fa.|fabbrica
la fattura|fakturaen|Jeg har ikke modtaget fakturaen.|Non ho ricevuto la ___.|fattura
in proprio|for sig selv, selvstændigt|Min mand arbejder for sig selv.|Mio marito lavora in ___.|proprio
dare le dimissioni|sige op|Hun har sagt op.|Ha dato le ___.|dimissioni
la pausa|pausen|Skal vi holde pause?|Facciamo una ___?|pausa`,
  },
  {
    id: 'landbrug-mad', title: 'Mad med rødder', sub: 'Landbrug, vin og lokale varer',
    tip: 'Mange egne har deres egne varer, som er beskyttet: DOP og IGP på mærkaten betyder, at de skal komme fra et bestemt område.',
    words: `il contadino|bonden|Bonden sælger sine egne oliven.|Il ___ vende le sue olive.|contadino
coltivare|dyrke|Her dyrker man citroner.|Qui si ___ i limoni.|coltivano
il campo|marken|Markerne er gule om sommeren.|In estate i ___ sono gialli.|campi
l’uliveto|olivenlunden|Familien har en lille olivenlund.|La famiglia ha un piccolo ___.|uliveto / oliveto
la vendemmia|vinhøsten|Vinhøsten begynder i august.|La ___ comincia ad agosto.|vendemmia
la raccolta|høsten, plukningen|Olivenhøsten er hårdt arbejde.|La ___ delle olive è un lavoro duro.|raccolta
il vino sfuso|vinen på fad|Her sælger de vin på fad.|Qui vendono il vino ___.|sfuso
la cantina|vinkælderen|Vi har besøgt en vinkælder.|Abbiamo visitato una ___.|cantina
biologico|økologisk|Er grøntsagerne økologiske?|La verdura è ___?|biologica|Verdura er ental og hunkøn: biologica.
di stagione|i sæson|Jordbærrene er ikke i sæson.|Le fragole non sono di ___.|stagione
il sapore|smagen|Den har en kraftig smag.|Ha un ___ forte.|sapore / gusto
la mandorla|mandlen|Kagen er lavet med mandler.|Il dolce è fatto con le ___.|mandorle
la spezia|krydderiet|Araberne bragte mange krydderier.|Gli arabi hanno portato molte ___.|spezie
il grano|hveden|Sicilien dyrker hvede.|La Sicilia coltiva il ___.|grano
la pesca|fiskeriet|Mange lever af fiskeri.|Molti vivono di ___.|pesca|Samme ord som frugten, en fersken.
la ricetta di famiglia|familieopskriften|Det er min bedstemors opskrift.|È la ___ di mia nonna.|ricetta`,
  },
  {
    id: 'det-offentlige', title: 'Kommune, politik og hverdag', sub: 'Hvem bestemmer hvad?',
    tip: 'Italien har 20 regioner, og Sicilien er en af de fem med særligt selvstyre (a statuto speciale). Kommunen hedder il Comune med stort.',
    words: `il Comune|kommunen, rådhuset|Kommunen har lukket gaden.|Il ___ ha chiuso la strada.|comune
la regione|regionen|Sicilien er den største region i Italien.|La Sicilia è la ___ più grande d’Italia.|regione
il sindaco|borgmesteren|Borgmesteren taler på torvet.|Il ___ parla in piazza.|sindaco
il presidente|præsidenten|Præsidenten bor i Rom.|Il ___ abita a Roma.|presidente
il ministro|ministeren|Ministeren svarede ikke.|Il ___ non ha risposto.|ministro
il partito|partiet|Hvilket parti stemmer du på?|Quale ___ voti?|partito|«Stemme på» er bare votare, uden præposition.
le elezioni|valget|Valget er i juni.|Le ___ sono a giugno.|elezioni|Et politisk valg er flertal: le elezioni. At vælge mellem ting er la scelta.
la politica|politikken|Politik interesserer mig ikke.|La ___ non mi interessa.|politica
la polizia|politiet|Politiet kom med det samme.|La ___ è arrivata subito.|polizia
i vigili del fuoco|brandvæsenet|Brandvæsenet har slukket branden.|I vigili del ___ hanno spento l’incendio.|fuoco
il vigile|færdselsbetjenten|Betjenten gav mig en bøde.|Il ___ mi ha fatto la multa.|vigile
la multa|bøden|Bøden er på fyrre euro.|La ___ è di quaranta euro.|multa
il popolo|folket|Folket ønskede fred.|Il ___ voleva la pace.|popolo
la pace|freden|De skrev under på freden.|Hanno firmato la ___.|pace
la libertà|friheden|Friheden har en pris.|La ___ ha un prezzo.|libertà
il diritto|retten|Det er min ret.|È un mio ___.|diritto`,
  },
])
