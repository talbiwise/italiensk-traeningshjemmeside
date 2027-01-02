// Noveller til læsning, skrevet af Claude til brugeren. Én serie per niveau med de samme personer.
// Hvert kapitel har 6 nøgleord, der står mindst 3 gange i kapitlet og kommer igen i senere kapitler.
// Kapitel-id'er og rækkefølgen af øvelser må ikke ændres: status i databasen er knyttet til dem
// (øvelser: `lw:<kapitel-id>:<nr>`, læst: `read:<kapitel-id>`). Nye øvelser tilføjes sidst.

import { PALERMO } from './palermo'
import { PALERMO_B1 } from './palermoB1'
import type { CefrLevel } from '../lib/levels'
import { NOVELLA_A0, NOVELLA_A1 } from './novelle/begynder'
import { NOVELLA_B2, NOVELLA_C1 } from './novelle/oevet'

/** Niveauer med historier. */
export type Level = CefrLevel

export interface KeyWord {
  /** Grundform, som den vises i ordlisten. */
  lemma: string
  da: string
  /** Bøjede former, som de står i teksten (små bogstaver). Bruges til ordforklaring og test. */
  forms: string[]
}

export interface WordExercise {
  da: string
  /** Italiensk sætning med ___ der, hvor ordet skal stå. */
  task: string
  answers: string[]
  /** Hvorfor netop denne form. Skal med, når ordet er et verbum eller et tillægsord (testet). */
  explain?: string
  /** Verbets bøjning, vist under svaret. Skal med ved alle verber (testet). */
  conj?: Conjugation
}

export interface Conjugation {
  tense: 'presente' | 'passato'
  /** 0 = jeg … 5 = de. Udelades, når svaret er en grundform. */
  person?: number
  /** Seks former adskilt af komma: jeg, du, han/hun, vi, I, de. */
  forms: string
}

export interface Chapter {
  id: string
  title: string
  /** Billeder i teksten: nøgle i STORY_PHOTOS, og hvor mange afsnit der står før billedet (0 = øverst). Mindst 2. */
  photos: { key: string; after: number }[]
  paragraphs: string[]
  /** Dansk oversættelse, ét afsnit for hvert afsnit i paragraphs. */
  translations: string[]
  keys: KeyWord[]
  /** Ordforklaringer til andre ord i teksten: form (små bogstaver) → dansk. Flere ord er tilladt. */
  glosses: Record<string, string>
  questions: { q: string; a: string }[]
  exercises: WordExercise[]
  /** Niveau for netop dette kapitel (bruges i serier, hvor niveauet følger brugerens svar). */
  level?: Level
  /** Dato for udgivelse (ÅÅÅÅ-MM-DD), bruges i den daglige Palermo-serie. */
  date?: string
  /** Kort dansk note om, hvad i historien der er sandt, og hvad der er digtet. */
  facts?: string
  /** Kilder til de historiske oplysninger. */
  sources?: { title: string; url: string }[]
}

export interface Story {
  id: string
  level: Level
  title: string
  intro: string
  chapters: Chapter[]
  /** Serien vises uanset valgt niveau, og hvert kapitel har sit eget niveau. */
  adaptive?: boolean
}

export const STORIES: Story[] = [
  PALERMO,
  PALERMO_B1,
  {
    id: 'a2-bologna',
    level: 'A2',
    title: 'Una nuova vita a Bologna',
    intro: 'Anna er dansk og flytter til Bologna for at arbejde.',
    chapters: [
      {
        id: 'a2-bologna-1',
        title: 'L’arrivo',
        photos: [{ key: 'anna-ankomst', after: 0 }, { key: 'bologna-tage', after: 6 }],
        paragraphs: [
          'Anna è danese e ha trentadue anni. Vive a Copenaghen, ma da lunedì lavora a Bologna, in un’azienda di design. Oggi arriva in treno con due valigie grandi e una borsa piccola.',
          'La stazione è piena di gente. Anna è stanca, perché il viaggio è stato lungo: dodici ore di treno. Prende un taxi e dà al tassista l’indirizzo: via del Pratello 14. «È un bel quartiere», dice il tassista. «Ci sono tanti bar e tante osterie. La sera c’è sempre gente in strada.»',
          'Davanti al portone aspetta la signora Bruni, la proprietaria dell’appartamento. È una donna anziana con gli occhiali e un sorriso gentile. «Benvenuta!» dice, e saluta Anna con due baci. «Ecco le chiavi: questa grande è per il portone, questa piccola è per la porta di casa.» Anna prende le chiavi e le mette nella borsa.',
          'L’appartamento è al quarto piano e non c’è l’ascensore. Anna sale le scale con le valigie. Al secondo piano si ferma: è molto stanca. Un ragazzo esce da una porta e la saluta. «Ciao! Io sono Marco, abito qui. Ti aiuto?» Prende una valigia e sale con lei fino al quarto piano.',
          '«Grazie mille», dice Anna. «Sei molto gentile.» «Figurati», risponde Marco. «Ho un forno qui sotto, il forno Gallo. Se domani hai fame, passa a prendere un cornetto. Il migliore del quartiere!»',
          'Anna apre la porta con la chiave piccola. L’appartamento è piccolo, ma luminoso, con un balcone sulla strada. Dal balcone vede i tetti rossi e le torri della città. Mette le valigie in camera e si siede sul letto.',
          'La sera esce a fare una passeggiata nel quartiere. Le strade sono strette, e sotto i portici ci sono studenti, famiglie e anziani che parlano ad alta voce. Anna non capisce tutto, ma è contenta. Torna a casa alle dieci. Davanti al forno saluta Marco, che chiude la porta del negozio. Poi sale le scale piano piano. È stanca, ma felice, e pensa: «Domani comincia la mia nuova vita.»',
        ],
        translations: [
          'Anna er dansk og er toogtredive år. Hun bor i København, men fra mandag arbejder hun i Bologna, i et designfirma. I dag kommer hun med tog med to store kufferter og en lille taske.',
          'Stationen er fuld af mennesker. Anna er træt, for rejsen har været lang: tolv timer med tog. Hun tager en taxa og giver chaufføren adressen: Via del Pratello 14. «Det er et dejligt kvarter», siger chaufføren. «Der er mange barer og mange værtshuse. Om aftenen er der altid folk på gaden.»',
          'Foran porten venter fru Bruni, som ejer lejligheden. Hun er en ældre dame med briller og et venligt smil. «Velkommen!» siger hun og hilser på Anna med to kys. «Her er nøglerne: den store er til porten, den lille er til lejlighedens dør.» Anna tager nøglerne og lægger dem i tasken.',
          'Lejligheden ligger på fjerde sal, og der er ingen elevator. Anna går op ad trappen med kufferterne. På anden sal stopper hun: hun er meget træt. En ung fyr kommer ud af en dør og hilser på hende. «Hej! Jeg hedder Marco, jeg bor her. Skal jeg hjælpe dig?» Han tager en kuffert og går med hende helt op på fjerde sal.',
          '«Mange tak», siger Anna. «Du er meget venlig.» «Det var så lidt», svarer Marco. «Jeg har et bageri hernede, bageriet Gallo. Hvis du er sulten i morgen, så kig ind og få en cornetto. Den bedste i kvarteret!»',
          'Anna åbner døren med den lille nøgle. Lejligheden er lille, men lys, med en altan ud mod gaden. Fra altanen ser hun byens røde tage og tårne. Hun stiller kufferterne i soveværelset og sætter sig på sengen.',
          'Om aftenen går hun en tur i kvarteret. Gaderne er smalle, og under arkaderne står studerende, familier og ældre mennesker og taler højt. Anna forstår ikke alt, men hun er glad. Hun kommer hjem klokken ti. Foran bageriet hilser hun på Marco, som er ved at lukke butikken. Så går hun langsomt op ad trappen. Hun er træt, men glad, og tænker: «I morgen begynder mit nye liv.»',
        ],
        keys: [
          { lemma: 'la valigia', da: 'kufferten', forms: ['valigia', 'valigie'] },
          { lemma: 'la chiave', da: 'nøglen', forms: ['chiave', 'chiavi'] },
          { lemma: 'stanco', da: 'træt', forms: ['stanco', 'stanca', 'stanchi', 'stanche'] },
          { lemma: 'il quartiere', da: 'kvarteret', forms: ['quartiere', 'quartieri'] },
          { lemma: 'salire', da: 'at gå op / stige op', forms: ['salire', 'salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono', 'salito', 'salita'] },
          { lemma: 'salutare', da: 'at hilse (på)', forms: ['salutare', 'saluto', 'saluti', 'saluta', 'salutiamo', 'salutano', 'salutato'] },
        ],
        glosses: {
          'danese': 'dansk', 'azienda': 'firma', 'borsa': 'taske', 'piena di gente': 'fuld af mennesker',
          'viaggio': 'rejse', 'tassista': 'taxachauffør', 'indirizzo': 'adresse', 'osterie': 'værtshuse, enkle restauranter',
          'davanti al': 'foran', 'portone': 'hoveddør (til opgangen)', 'proprietaria': 'ejer (kvinde)', 'anziana': 'ældre',
          'anziani': 'ældre mennesker', 'occhiali': 'briller', 'sorriso': 'smil', 'baci': 'kys', 'ecco': 'her er',
          'piano': 'etage / langsomt', 'ascensore': 'elevator', 'scale': 'trappen', 'si ferma': 'standser',
          'fino al': 'helt til', 'figurati': 'det var så lidt', 'forno': 'bageri', 'qui sotto': 'herunder',
          'cornetto': 'croissant', 'il migliore': 'den bedste', 'luminoso': 'lyst', 'balcone': 'altan', 'tetti': 'tage',
          'torri': 'tårne', 'si siede': 'sætter sig', 'passeggiata': 'gåtur', 'strette': 'smalle', 'portici': 'buegange',
          'ad alta voce': 'højt', 'negozio': 'butik', 'piano piano': 'langsomt',
        },
        questions: [
          { q: 'Hvor kommer Anna fra, og hvorfor er hun i Bologna?', a: 'Fra København. Hun skal arbejde i et designfirma.' },
          { q: 'Hvem hjælper hende med kufferten?', a: 'Marco, som bor i huset og har et bageri nedenunder.' },
          { q: 'Hvordan er lejligheden?', a: 'Lille, men lys, på fjerde sal uden elevator, med altan ud mod gaden.' },
        ],
        exercises: [
          { da: 'Har du allerede pakket kufferten?', task: 'Hai già fatto la ___?', answers: ['valigia'] },
          { da: 'Jeg kan ikke finde nøglerne til bilen.', task: 'Non trovo le ___ della macchina.', answers: ['chiavi'], explain: 'Le viser flertal. Ord på -e får -i i flertal: la chiave → le chiavi.' },
          { da: 'Efter arbejdet er vi altid trætte.', task: 'Dopo il lavoro siamo sempre ___.', answers: ['stanchi', 'stanche'], explain: 'Tillægsordet følger dem, der er trætte. «Vi» er flertal: stanchi, eller stanche hvis alle er kvinder. H’et holder k-lyden foran i og e.' },
          { da: 'Vi bor i et stille kvarter.', task: 'Abitiamo in un ___ tranquillo.', answers: ['quartiere'] },
          { da: 'Børnene går op ad trappen.', task: 'I bambini ___ le scale.', answers: ['salgono'], explain: 'Subjektet er børnene, altså «de» → salgono. Salire får et ekstra g i formerne for jeg og de: salgo, salgono.', conj: { tense: 'presente', person: 5, forms: 'salgo, sali, sale, saliamo, salite, salgono' } },
          { da: 'Hun hilser altid på naboerne.', task: '___ sempre i vicini.', answers: ['saluta'], explain: 'Verbet følger lei (hun), som er underforstået → saluta. Naboerne bliver hilst på, så dem følger verbet ikke. Salutare har ingen præposition: saluto i vicini.', conj: { tense: 'presente', person: 2, forms: 'saluto, saluti, saluta, salutiamo, salutate, salutano' } },
        ],
      },
      {
        id: 'a2-bologna-2',
        title: 'Il primo giorno di lavoro',
        photos: [{ key: 'cornetto', after: 2 }, { key: 'anna-skrivebord', after: 4 }],
        paragraphs: [
          'Lunedì mattina la sveglia suona alle sette. Anna si alza, fa la doccia e si veste. Ma non trova le chiavi! Le cerca in cucina, in camera, nella borsa… Alla fine le trova nella valigia, sotto un maglione. Sono già le otto e mezza. «Devo sbrigarmi», pensa, «o arrivo in ritardo il primo giorno!»',
          'Scende le scale di corsa. Davanti al forno c’è Marco. «Buongiorno! Vuoi un cornetto?» «Grazie, ma non ho tempo, sono in ritardo!» risponde Anna. Marco ride e le dà un cornetto in un sacchetto. «Lo mangi per strada. Sbrigati!»',
          'L’ufficio è in centro, a dieci minuti a piedi dal suo quartiere. Anna si sbriga sotto i portici e arriva alle nove e cinque. Alla reception c’è un uomo alto con la barba grigia. «Lei è Anna? Io sono Paolo Ferri, il capo del reparto design. Benvenuta!» Anna è un po’ timida e risponde a voce bassa: «Piacere. Scusi il ritardo.» «Non si preoccupi», dice il capo. «Qui a Bologna cinque minuti non sono un ritardo!»',
          'Paolo le mostra la sua scrivania, vicino alla finestra. Sulla scrivania ci sono un computer nuovo, un telefono e una pianta. «Alle dieci abbiamo una riunione con tutto il gruppo», dice il capo. «Così conosci i colleghi.»',
          'La riunione è in una sala grande. Ci sono otto persone. Anna saluta tutti, ma è timida e non parla molto. Una collega, Chiara, si siede vicino a lei e le sorride. «Anche io il primo giorno ero timidissima», le dice piano. «Dopo una settimana passa.»',
          'Durante la riunione il capo parla di un nuovo progetto: una lampada per un cliente di Milano. Anna ascolta e prende appunti. Capisce quasi tutto! Alla fine Paolo le chiede: «Anna, tu cosa ne pensi?» Lei diventa rossa, ma risponde con due idee. Il capo è contento.',
          'Alle sei Anna torna a casa. È stanca, ma felice. Sale le scale fino al quarto piano, apre la porta con la chiave piccola e si siede alla piccola scrivania in camera. Scrive un messaggio alla mamma in Danimarca: «Primo giorno: fatto! Domani non arrivo in ritardo.»',
        ],
        translations: [
          'Mandag morgen ringer vækkeuret klokken syv. Anna står op, går i bad og klæder sig på. Men hun kan ikke finde nøglerne! Hun leder efter dem i køkkenet, i soveværelset, i tasken … Til sidst finder hun dem i kufferten, under en sweater. Klokken er allerede halv ni. «Jeg må skynde mig», tænker hun, «ellers kommer jeg for sent den første dag!»',
          'Hun løber ned ad trappen. Foran bageriet står Marco. «Godmorgen! Vil du have en cornetto?» «Tak, men jeg har ikke tid, jeg er forsinket!» svarer Anna. Marco griner og giver hende en cornetto i en pose. «Spis den på vejen. Skynd dig!»',
          'Kontoret ligger i centrum, ti minutters gang fra hendes kvarter. Anna skynder sig under arkaderne og kommer frem klokken fem over ni. I receptionen står en høj mand med gråt skæg. «Er De Anna? Jeg er Paolo Ferri, chef for designafdelingen. Velkommen!» Anna er lidt genert og svarer lavt: «Goddag. Undskyld, at jeg kommer for sent.» «Det skal De ikke tænke på», siger chefen. «Her i Bologna er fem minutter ikke for sent!»',
          'Paolo viser hende hendes skrivebord ved vinduet. På skrivebordet står en ny computer, en telefon og en plante. «Klokken ti har vi møde med hele gruppen», siger chefen. «Så lærer du kollegerne at kende.»',
          'Mødet foregår i et stort lokale. Der er otte personer. Anna hilser på alle, men hun er genert og siger ikke ret meget. En kollega, Chiara, sætter sig ved siden af hende og smiler til hende. «Jeg var også vildt genert den første dag», siger hun stille. «Efter en uge går det over.»',
          'Under mødet fortæller chefen om et nyt projekt: en lampe til en kunde i Milano. Anna lytter og tager noter. Hun forstår næsten alt! Til sidst spørger Paolo hende: «Anna, hvad synes du?» Hun bliver rød i hovedet, men svarer med to idéer. Chefen er tilfreds.',
          'Klokken seks tager Anna hjem. Hun er træt, men glad. Hun går op ad trappen til fjerde sal, åbner døren med den lille nøgle og sætter sig ved det lille skrivebord i soveværelset. Hun skriver en besked til sin mor i Danmark: «Første dag: klaret! I morgen kommer jeg ikke for sent.»',
        ],
        keys: [
          { lemma: 'in ritardo', da: 'for sent / forsinket', forms: ['ritardo'] },
          { lemma: 'la riunione', da: 'mødet', forms: ['riunione', 'riunioni'] },
          { lemma: 'il capo', da: 'chefen', forms: ['capo', 'capi'] },
          { lemma: 'la scrivania', da: 'skrivebordet', forms: ['scrivania', 'scrivanie'] },
          { lemma: 'timido', da: 'genert', forms: ['timido', 'timida', 'timidi', 'timide', 'timidissima'] },
          { lemma: 'sbrigarsi', da: 'at skynde sig', forms: ['sbrigarsi', 'sbrigarmi', 'sbrigarti', 'sbrigarci', 'sbrigati', 'sbriga', 'sbrigo', 'sbrighiamo'] },
        ],
        glosses: {
          'sveglia': 'vækkeur', 'suona': 'ringer', 'si alza': 'står op', 'fa la doccia': 'går i bad', 'si veste': 'tager tøj på',
          'cerca': 'leder efter', 'alla fine': 'til sidst', 'sotto': 'under', 'maglione': 'sweater', 'scende': 'går ned',
          'di corsa': 'i løb', 'ride': 'griner', 'sacchetto': 'pose', 'per strada': 'på vejen', 'a piedi': 'til fods',
          'barba': 'skæg', 'grigia': 'grå', 'reparto': 'afdeling', 'a voce bassa': 'lavt', 'piacere': 'goddag (rart at møde dig)',
          'scusi': 'undskyld (De-form)', 'non si preoccupi': 'bare rolig (De-form)', 'mostra': 'viser', 'finestra': 'vindue',
          'pianta': 'plante', 'gruppo': 'gruppe', 'conosci': 'lærer at kende', 'sala': 'sal, mødelokale', 'sorride': 'smiler',
          'durante': 'under', 'lampada': 'lampe', 'cliente': 'kunde', 'prende appunti': 'tager noter', 'quasi': 'næsten',
          'cosa ne pensi': 'hvad synes du om det', 'diventa rossa': 'bliver rød', 'messaggio': 'besked', 'fatto': 'klaret',
        },
        questions: [
          { q: 'Hvor finder Anna nøglerne?', a: 'I kufferten, under en sweater.' },
          { q: 'Hvem er Paolo Ferri?', a: 'Chefen for designafdelingen.' },
          { q: 'Hvad handler mødet om?', a: 'Et nyt projekt: en lampe til en kunde i Milano.' },
        ],
        exercises: [
          { da: 'Toget er forsinket i dag.', task: 'Oggi il treno è in ___.', answers: ['ritardo'] },
          { da: 'Mødet begynder klokken ti.', task: 'La ___ comincia alle dieci.', answers: ['riunione'] },
          { da: 'Min chef er meget venlig.', task: 'Il mio ___ è molto gentile.', answers: ['capo'] },
          { da: 'Telefonen ligger på skrivebordet.', task: 'Il telefono è sulla ___.', answers: ['scrivania'] },
          { da: 'Min søn er genert over for fremmede.', task: 'Mio figlio è ___ con gli sconosciuti.', answers: ['timido'], explain: 'Ordet bøjes efter mio figlio, som er hankøn ental → timido. Om en datter: mia figlia è timida.' },
          { da: 'Vi må skynde os, filmen begynder nu.', task: 'Dobbiamo ___, il film comincia adesso.', answers: ['sbrigarci'], explain: 'Efter dobbiamo (vi må) står verbet i grundform. Det refleksive pronomen passer til «vi» → ci, og det hæftes på: sbrigare + ci → sbrigarci.', conj: { tense: 'presente', forms: 'mi sbrigo, ti sbrighi, si sbriga, ci sbrighiamo, vi sbrigate, si sbrigano' } },
        ],
      },
      {
        id: 'a2-bologna-3',
        title: 'La festa sul terrazzo',
        photos: [{ key: 'gave', after: 3 }, { key: 'fest-terrasse', after: 6 }],
        paragraphs: [
          'Venerdì Chiara arriva alla scrivania di Anna con un sorriso. «Sai che Marco, il ragazzo del forno, è mio cugino? Domani è il suo compleanno e vuole festeggiare sul terrazzo del vostro palazzo. Ti invita alla festa!»',
          'Anna è contenta, ma anche un po’ timida: non conosce quasi nessuno. «Cosa posso portare?» chiede. «Un piccolo regalo», risponde Chiara. «Io porto la torta. Marco fa il pane tutto il giorno, ma non sa fare le torte!»',
          'Sabato mattina Anna gira per il quartiere e cerca un regalo. In una libreria trova un libro di fotografie della Danimarca. «Perfetto», pensa. «Così Marco vede il mio paese.» La commessa fa un pacchetto con una carta rossa.',
          'La sera Anna sale sul terrazzo. Ci sono già venti persone: amici di Marco, vicini di casa e anche la signora Bruni, con un vestito elegante. Chiara arriva in ritardo, come sempre, con una grande torta al cioccolato. «Scusate! C’era traffico», dice ridendo.',
          'Marco saluta tutti e ringrazia gli amici per i regali. Quando apre il regalo di Anna, guarda le foto per molto tempo. «Che bello! Grazie, Anna. Un giorno voglio andare in Danimarca.» Anna è felice: lui la ringrazia due volte.',
          'Poi Chiara mette le candele sulla torta: trenta candele! La signora Bruni spegne la luce e tutti cantano «Tanti auguri a te». Marco chiude gli occhi, esprime un desiderio e spegne tutte le candele in un colpo solo. Tutti applaudono. «Buon compleanno!» grida la signora Bruni.',
          'Festeggiano fino a mezzanotte, con musica, vino e torta. Anna parla con molte persone e non è più timida. Alla fine è stanca, ma prima di scendere ringrazia Marco per la bella serata. «Grazie a te», dice lui. «Il prossimo compleanno lo festeggiamo in Danimarca!»',
        ],
        translations: [
          'Fredag kommer Chiara hen til Annas skrivebord med et smil. «Vidste du, at Marco, ham fra bageriet, er min fætter? I morgen har han fødselsdag, og han vil holde fest på tagterrassen i jeres hus. Han inviterer dig med til festen!»',
          'Anna er glad, men også lidt genert: hun kender næsten ingen. «Hvad kan jeg tage med?» spørger hun. «En lille gave», svarer Chiara. «Jeg tager kagen med. Marco bager brød hele dagen, men han kan ikke bage kager!»',
          'Lørdag formiddag går Anna rundt i kvarteret og leder efter en gave. I en boghandel finder hun en bog med fotografier fra Danmark. «Perfekt», tænker hun. «Så kan Marco se mit land.» Ekspedienten pakker den ind i rødt papir.',
          'Om aftenen går Anna op på tagterrassen. Der er allerede tyve mennesker: Marcos venner, naboer og også fru Bruni i en elegant kjole. Chiara kommer for sent, som altid, med en stor chokoladekage. «Undskyld! Der var trafik», siger hun og griner.',
          'Marco hilser på alle og takker vennerne for gaverne. Da han åbner Annas gave, ser han længe på billederne. «Hvor er den flot! Tak, Anna. En dag vil jeg til Danmark.» Anna er glad: han takker hende to gange.',
          'Så sætter Chiara lysene på kagen: tredive lys! Fru Bruni slukker lyset, og alle synger «Tanti auguri a te» (fødselsdagssangen). Marco lukker øjnene, ønsker sig noget og puster alle lysene ud i ét pust. Alle klapper. «Tillykke med fødselsdagen!» råber fru Bruni.',
          'De fester til midnat med musik, vin og kage. Anna taler med mange mennesker og er ikke længere genert. Til sidst er hun træt, men før hun går ned, takker hun Marco for den dejlige aften. «Selv tak», siger han. «Næste fødselsdag fejrer vi i Danmark!»',
        ],
        keys: [
          { lemma: 'il compleanno', da: 'fødselsdagen', forms: ['compleanno', 'compleanni'] },
          { lemma: 'la torta', da: 'kagen', forms: ['torta', 'torte'] },
          { lemma: 'il regalo', da: 'gaven', forms: ['regalo', 'regali'] },
          { lemma: 'festeggiare', da: 'at fejre', forms: ['festeggiare', 'festeggio', 'festeggia', 'festeggiamo', 'festeggiano', 'festeggiato'] },
          { lemma: 'ringraziare', da: 'at takke', forms: ['ringraziare', 'ringrazio', 'ringrazia', 'ringraziamo', 'ringraziano', 'ringraziato'] },
          { lemma: 'la candela', da: 'stearinlyset', forms: ['candela', 'candele'] },
        ],
        glosses: {
          'sorriso': 'smil', 'cugino': 'fætter', 'terrazzo': 'tagterrasse', 'palazzo': 'ejendom, boligblok', 'invita': 'inviterer',
          'quasi nessuno': 'næsten ingen', 'portare': 'tage med', 'pane': 'brød', 'gira': 'går rundt', 'cerca': 'leder efter',
          'libreria': 'boghandel', 'paese': 'land', 'commessa': 'ekspedient', 'pacchetto': 'pakke', 'carta': 'papir',
          'vicini di casa': 'naboer', 'vestito': 'kjole', 'come sempre': 'som altid', 'c’era traffico': 'der var trafik',
          'ridendo': 'grinende', 'che bello': 'hvor flot', 'due volte': 'to gange', 'spegne': 'slukker', 'cantano': 'synger',
          'tanti auguri a te': 'tillykke med dig (fødselsdagssang)', 'occhi': 'øjne', 'esprime un desiderio': 'ønsker sig noget',
          'in un colpo solo': 'i ét pust', 'applaudono': 'klapper', 'grida': 'råber', 'mezzanotte': 'midnat',
          'prima di scendere': 'før hun går ned', 'serata': 'aften',
        },
        questions: [
          { q: 'Hvorfor kender Chiara Marco?', a: 'Marco er Chiaras fætter.' },
          { q: 'Hvilken gave giver Anna ham?', a: 'En bog med fotografier fra Danmark.' },
          { q: 'Hvor gammel bliver Marco?', a: '30 år: der er tredive lys på kagen.' },
        ],
        exercises: [
          { da: 'Hvornår har du fødselsdag?', task: 'Quando è il tuo ___?', answers: ['compleanno'] },
          { da: 'Min mor bager en æblekage.', task: 'Mia madre fa una ___ di mele.', answers: ['torta'] },
          { da: 'Jeg har købt en gave til Luca.', task: 'Ho comprato un ___ per Luca.', answers: ['regalo'] },
          { da: 'Vi fejrer jul hos min bror.', task: '___ il Natale da mio fratello.', answers: ['festeggiamo'], explain: 'Verbet følger noi (vi), som er underforstået → festeggiamo. Stammen ender på i (festeggi-), så der kommer ikke et i mere foran -iamo.', conj: { tense: 'presente', person: 3, forms: 'festeggio, festeggi, festeggia, festeggiamo, festeggiate, festeggiano' } },
          { da: 'Jeg takker dig for hjælpen.', task: 'Ti ___ per l’aiuto.', answers: ['ringrazio'], explain: 'Verbet følger io, ikke ti. Subjektet er io (jeg), som er underforstået: (io) ti ringrazio. Ti er «dig» i akkusativ, altså den, der bliver takket. Ringrazi ville betyde, at «du» takker.', conj: { tense: 'presente', person: 0, forms: 'ringrazio, ringrazi, ringrazia, ringraziamo, ringraziate, ringraziano' } },
          { da: 'Der er ti lys på kagen.', task: 'Ci sono dieci ___ sulla torta.', answers: ['candele'], explain: 'Der er ti, altså flertal: la candela → le candele.' },
        ],
      },
    ],
  },
  {
    id: 'b1-villa',
    level: 'B1',
    title: 'Il segreto di Villa Rosa',
    intro: 'Journalisten Giulia får et mystisk brev om en forladt villa i Toscana.',
    chapters: [
      {
        id: 'b1-villa-1',
        title: 'La busta gialla',
        photos: [{ key: 'gul-konvolut', after: 2 }, { key: 'villa-rosa', after: 7 }],
        paragraphs: [
          'Giulia Neri faceva la giornalista per un piccolo giornale di Firenze da quasi dieci anni. Scriveva soprattutto di cultura e di cronaca locale, e di solito il suo lavoro era tranquillo. Ma un martedì di ottobre, quando è arrivata in redazione, ha trovato sulla scrivania una busta gialla, senza francobollo e senza mittente.',
          'Dentro la busta c’erano una vecchia fotografia in bianco e nero e un biglietto scritto a mano: «Villa Rosa non è vuota. Venga a vedere.» Nella foto si vedeva una grande casa di campagna con un cancello di ferro e, davanti al cancello, una bambina con un vestito chiaro. Sul retro qualcuno aveva scritto una data: 1962.',
          'Giulia ha chiesto ai colleghi, ma nessuno sapeva chi aveva portato la busta. «Sarà uno scherzo», ha detto Franco, il fotografo del giornale. «O forse un lettore sconosciuto che cerca un po’ di attenzione.» Giulia però non era convinta. Ha cercato «Villa Rosa» su internet e ha scoperto che si trovava vicino a San Vito, un piccolo paese tra le colline, a un’ora da Firenze. Secondo un vecchio articolo, il proprietario aveva lasciato la villa nel 1963, e da allora era abbandonata.',
          'Il sabato seguente Giulia ha preso la macchina ed è partita. La strada saliva tra vigne e olivi, e il paese, con le sue case di pietra, sembrava addormentato. All’improvviso il sole è sparito dietro le nuvole. Al bar della piazza Giulia ha ordinato un caffè e ha mostrato la foto al barista, un uomo anziano con i baffi bianchi.',
          '«Villa Rosa? Meglio non andarci», ha detto lui a bassa voce. «È abbandonata da tanti anni. Il proprietario era un medico ricco, il dottor Valli. Nel 1963 è partito all’improvviso con la famiglia e non è più tornato. Nessuno sa perché.» «E la bambina?» ha chiesto Giulia, indicando la foto. Il barista l’ha guardata a lungo, poi ha scosso la testa. «Non mi ricordo», ha risposto. Ma Giulia era sicura: il barista sapeva qualcosa.',
          'La villa era alla fine di una strada bianca, in mezzo agli alberi. Il cancello era chiuso con una catena arrugginita, ma accanto c’era un buco nel muro. Giulia è entrata nel giardino. L’erba era alta, le finestre erano rotte e sulla porta c’era ancora il nome del proprietario: Dott. Ernesto Valli. Tutto sembrava abbandonato da secoli.',
          'Giulia ha fatto alcune foto. All’improvviso ha sentito un rumore dentro la casa: una porta che si chiudeva. Si è fermata, con il cuore che batteva forte. «C’è qualcuno?» ha chiesto. Nessuna risposta. Poi, da una finestra del primo piano, ha visto una luce. Una luce piccola, come quella di una candela. Qualcuno viveva davvero a Villa Rosa: qualcuno sconosciuto a tutto il paese.',
          'Giulia è tornata di corsa alla macchina. Mentre accendeva il motore, ha notato una cosa sul parabrezza: un’altra busta gialla. Dentro c’era un solo biglietto: «Brava. Torni domenica alle dieci. Da sola.» Giulia si è guardata intorno, ma non c’era nessuno. Chi era questa persona sconosciuta, e che cosa voleva da lei?',
        ],
        translations: [
          'Giulia Neri havde arbejdet som journalist på en lille avis i Firenze i næsten ti år. Hun skrev mest om kultur og lokale nyheder, og som regel var hendes arbejde roligt. Men en tirsdag i oktober, da hun kom ind på redaktionen, fandt hun en gul kuvert på skrivebordet – uden frimærke og uden afsender.',
          'I kuverten lå et gammelt sort-hvidt fotografi og en håndskrevet seddel: «Villa Rosa er ikke tom. Kom og se.» På billedet kunne man se et stort landsted med en låge af jern og, foran lågen, en lille pige i en lys kjole. På bagsiden havde nogen skrevet en dato: 1962.',
          'Giulia spurgte sine kolleger, men ingen vidste, hvem der havde bragt kuverten. «Det er nok en spøg», sagde Franco, avisens fotograf. «Eller måske en ukendt læser, der vil have lidt opmærksomhed.» Men Giulia var ikke overbevist. Hun søgte efter «Villa Rosa» på internettet og fandt ud af, at den lå nær San Vito, en lille landsby mellem bakkerne, en time fra Firenze. Ifølge en gammel artikel havde ejeren forladt villaen i 1963, og siden da havde den stået tom.',
          'Lørdagen efter tog Giulia bilen og kørte af sted. Vejen gik op mellem vinmarker og oliventræer, og landsbyen med sine stenhuse virkede, som om den sov. Pludselig forsvandt solen bag skyerne. På baren på torvet bestilte Giulia en kaffe og viste billedet til bartenderen, en ældre mand med hvidt overskæg.',
          '«Villa Rosa? Det er bedst ikke at tage derop», sagde han lavt. «Den har stået tom i mange år. Ejeren var en rig læge, doktor Valli. I 1963 rejste han pludselig med familien og kom aldrig tilbage. Ingen ved hvorfor.» «Og pigen?» spurgte Giulia og pegede på billedet. Bartenderen så længe på det og rystede så på hovedet. «Det kan jeg ikke huske», svarede han. Men Giulia var sikker: bartenderen vidste noget.',
          'Villaen lå for enden af en grusvej, midt mellem træerne. Lågen var låst med en rusten kæde, men ved siden af var der et hul i muren. Giulia gik ind i haven. Græsset var højt, vinduerne var knuste, og på døren stod ejerens navn stadig: Dr. Ernesto Valli. Alt så ud, som om det havde været forladt i århundreder.',
          'Giulia tog nogle billeder. Pludselig hørte hun en lyd inde i huset: en dør, der blev lukket. Hun stod stille med hjertet hamrende. «Er der nogen?» spurgte hun. Intet svar. Så så hun et lys i et vindue på første sal. Et lille lys, som fra et stearinlys. Der boede virkelig nogen i Villa Rosa: en, som ingen i landsbyen kendte.',
          'Giulia løb tilbage til bilen. Mens hun startede motoren, lagde hun mærke til noget på forruden: endnu en gul kuvert. I den lå kun en seddel: «Godt gået. Kom igen søndag klokken ti. Alene.» Giulia så sig omkring, men der var ingen. Hvem var denne ukendte person, og hvad ville vedkommende hende?',
        ],
        keys: [
          { lemma: 'la busta', da: 'kuverten', forms: ['busta', 'buste'] },
          { lemma: 'abbandonato', da: 'forladt', forms: ['abbandonato', 'abbandonata', 'abbandonati', 'abbandonate'] },
          { lemma: 'sconosciuto', da: 'ukendt / en fremmed', forms: ['sconosciuto', 'sconosciuta', 'sconosciuti', 'sconosciute'] },
          { lemma: 'il proprietario', da: 'ejeren', forms: ['proprietario', 'proprietari', 'proprietaria'] },
          { lemma: 'all’improvviso', da: 'pludselig', forms: ['all’improvviso', "all'improvviso"] },
          { lemma: 'il cancello', da: 'lågen / porten', forms: ['cancello', 'cancelli'] },
        ],
        glosses: {
          'faceva la giornalista': 'arbejdede som journalist', 'cronaca locale': 'lokalnyheder', 'redazione': 'redaktion',
          'francobollo': 'frimærke', 'mittente': 'afsender', 'biglietto': 'seddel', 'scritto a mano': 'håndskrevet',
          'vuota': 'tom', 'venga': 'kom (De-form)', 'campagna': 'land (modsat by)', 'ferro': 'jern', 'chiaro': 'lys',
          'sul retro': 'på bagsiden', 'sarà uno scherzo': 'det er nok en spøg', 'lettore': 'læser', 'convinta': 'overbevist',
          'ha scoperto': 'fandt ud af', 'paese': 'landsby', 'colline': 'bakker', 'secondo': 'ifølge', 'da allora': 'siden da',
          'seguente': 'følgende', 'vigne': 'vinmarker', 'olivi': 'oliventræer', 'pietra': 'sten', 'addormentato': 'sovende',
          'è sparito': 'forsvandt', 'nuvole': 'skyer', 'baffi': 'overskæg', 'meglio non andarci': 'det er bedre ikke at tage derhen',
          'a bassa voce': 'lavt', 'indicando': 'mens hun pegede på', 'a lungo': 'længe', 'ha scosso la testa': 'rystede på hovedet',
          'strada bianca': 'grusvej', 'in mezzo agli alberi': 'midt mellem træerne', 'catena': 'kæde', 'arrugginita': 'rusten',
          'accanto': 'ved siden af', 'buco': 'hul', 'muro': 'mur', 'erba': 'græs', 'rotte': 'smadrede', 'secoli': 'århundreder',
          'rumore': 'lyd, larm', 'cuore': 'hjerte', 'batteva': 'bankede', 'davvero': 'virkelig', 'di corsa': 'i løb',
          'accendeva': 'startede', 'ha notato': 'lagde mærke til', 'parabrezza': 'forrude', 'da sola': 'alene',
          'si è guardata intorno': 'så sig omkring',
        },
        questions: [
          { q: 'Hvad var der i den første kuvert?', a: 'Et gammelt sort-hvidt foto af villaen med en lille pige foran lågen og en seddel: «Villa Rosa er ikke tom. Kom og se.»' },
          { q: 'Hvad fortæller bartenderen om ejeren?', a: 'At han var en rig læge, dottor Valli, som pludselig rejste med familien i 1963 og aldrig kom tilbage.' },
          { q: 'Hvad sker der, da Giulia er ved villaen?', a: 'Hun hører en dør lukke, ser et lille lys i et vindue og finder en ny kuvert på bilen.' },
        ],
        exercises: [
          { da: 'Han lagde pengene i en kuvert.', task: 'Ha messo i soldi in una ___.', answers: ['busta'] },
          { da: 'I bjergene er der mange forladte landsbyer.', task: 'In montagna ci sono molti paesi ___.', answers: ['abbandonati'], explain: 'Ordet bøjes efter paesi, som er hankøn flertal → abbandonati.' },
          { da: 'I går aftes ringede en fremmed mand på døren.', task: 'Ieri sera un uomo ___ ha suonato alla porta.', answers: ['sconosciuto'], explain: 'Ordet bøjes efter un uomo, som er hankøn ental → sconosciuto.' },
          { da: 'Ejeren af restauranten hedder Gino.', task: 'Il ___ del ristorante si chiama Gino.', answers: ['proprietario'] },
          { da: 'Pludselig begyndte det at regne.', task: '___ ha cominciato a piovere.', answers: ["all'improvviso", 'improvvisamente'] },
          { da: 'Husk at lukke lågen, når du går.', task: 'Ricordati di chiudere il ___ quando esci.', answers: ['cancello'] },
        ],
      },
      {
        id: 'b1-villa-2',
        title: 'Domenica alle dieci',
        photos: [{ key: 'villa-korridor', after: 2 }, { key: 'villa-loft', after: 7 }],
        paragraphs: [
          'Per tutta la settimana Giulia ha pensato alla villa. Ogni giorno controllava la posta, ma non c’erano altre buste. Di notte non riusciva a dormire. Doveva tornare o no? Franco le ripeteva: «Non andarci da sola. Non sai chi ha scritto quei biglietti. Non ti puoi fidare di uno sconosciuto.» Giulia aveva qualche dubbio, ma la curiosità era più forte. Alla fine hanno deciso così: lei sarebbe entrata da sola, e Franco l’avrebbe aspettata in macchina vicino al cancello.',
          'Domenica, alle dieci in punto, Giulia ha attraversato il giardino abbandonato. Questa volta la porta della villa era aperta. Dentro, l’aria era fredda e sapeva di polvere. «Sono qui», ha detto ad alta voce. Dopo qualche secondo una donna anziana si è avvicinata dal fondo del corridoio. Era piccola e magra, con i capelli bianchi raccolti e gli occhi molto chiari.',
          '«Grazie di essere venuta», ha detto la donna, e si è avvicinata per stringerle la mano. «Mi chiamo Rosa Valli. Sono la bambina della fotografia.» Giulia è rimasta senza parole. «Lei è la figlia del proprietario?» «Sì. Sono tornata qui un anno fa, dopo la morte di mio marito. Vivo in due stanze al primo piano. In paese nessuno lo sa. Ho preferito nascondermi.» «Perché?» «Perché per il paese mio padre è ancora un ladro.»',
          'Rosa le ha raccontato la storia. Nel 1963 dalla chiesa di San Vito era sparito un quadro antico, molto prezioso. Pochi giorni dopo, qualcuno aveva detto ai carabinieri di aver visto il dottor Valli uscire dalla chiesa di notte. Non c’erano prove, ma la gente non si fidava più di lui. Così la famiglia è partita all’improvviso per Torino. «Mio padre è morto senza poter dire la verità», ha detto Rosa. «Ma io ho un dubbio da sessant’anni: lui sapeva chi era il vero ladro.»',
          '«E io come posso aiutarla?» ha chiesto Giulia. Rosa ha sorriso. «Mio padre scriveva un diario, ogni sera. Quando siamo partiti, non l’ha portato con sé. Me l’ha detto lui, poco prima di morire: “Il diario è in soffitta, l’ho nascosto bene.” Ma io sono vecchia, e le scale della soffitta sono troppo ripide per me. Lei è giovane. E lei è una giornalista: se troviamo la verità, la può scrivere.»',
          'Giulia ha esitato un momento. Poteva fidarsi di questa donna? Aveva ancora qualche dubbio. Poi ha guardato i suoi occhi e ha deciso di sì. Ha mandato un messaggio a Franco: «Tutto bene. Resto un’ora.» Poi ha preso una torcia ed è salita in soffitta.',
          'La soffitta era bassa e buia, piena di bauli, sedie rotte e vecchi giornali. Giulia ha cercato dappertutto per quasi un’ora. Stava per rinunciare quando si è avvicinata a una trave vicino alla finestra e ha notato che una tavola del pavimento si muoveva. Sotto c’era una scatola di metallo. Dentro, avvolto in un panno, c’era un quaderno nero con la copertina consumata: il diario del dottor Valli.',
          'Giulia l’ha aperto all’ultima pagina scritta. La data era il 14 marzo 1963. Ha letto una riga e il cuore le si è fermato: «So chi ha nascosto il quadro, e so dove. Ma se lo dico, distruggo una famiglia intera.»',
        ],
        translations: [
          'Hele ugen tænkte Giulia på villaen. Hver dag tjekkede hun posten, men der kom ikke flere kuverter. Om natten kunne hun ikke sove. Skulle hun tage derop igen eller ej? Franco sagde igen og igen til hende: «Tag ikke derop alene. Du ved ikke, hvem der har skrevet de sedler. Du kan ikke stole på en fremmed.» Giulia var lidt i tvivl, men nysgerrigheden var stærkere. Til sidst besluttede de det sådan: hun skulle gå ind alene, og Franco skulle vente på hende i bilen ved lågen.',
          'Søndag, præcis klokken ti, gik Giulia gennem den forladte have. Denne gang stod villaens dør åben. Indenfor var luften kold og lugtede af støv. «Jeg er her», sagde hun højt. Efter nogle sekunder kom en gammel kvinde hen imod hende fra enden af gangen. Hun var lille og tynd, med hvidt opsat hår og meget lyse øjne.',
          '«Tak, fordi De kom», sagde kvinden og gik hen for at give hende hånden. «Jeg hedder Rosa Valli. Jeg er pigen på fotografiet.» Giulia blev målløs. «Er De ejerens datter?» «Ja. Jeg kom tilbage hertil for et år siden, efter at min mand døde. Jeg bor i to værelser på første sal. Ingen i landsbyen ved det. Jeg har foretrukket at holde mig skjult.» «Hvorfor?» «Fordi min far stadig er en tyv i landsbyens øjne.»',
          'Rosa fortalte hende historien. I 1963 var et gammelt, meget værdifuldt maleri forsvundet fra kirken i San Vito. Få dage senere havde nogen fortalt politiet (carabinieri), at de havde set doktor Valli gå ud af kirken om natten. Der var ingen beviser, men folk stolede ikke længere på ham. Så familien rejste pludselig til Torino. «Min far døde uden at kunne fortælle sandheden», sagde Rosa. «Men jeg har haft en mistanke i tres år: han vidste, hvem den rigtige tyv var.»',
          '«Og hvordan kan jeg hjælpe Dem?» spurgte Giulia. Rosa smilede. «Min far skrev dagbog hver aften. Da vi rejste, tog han den ikke med. Det fortalte han mig selv, kort før han døde: “Dagbogen er på loftet, jeg har gemt den godt.” Men jeg er gammel, og trappen op til loftet er for stejl for mig. De er ung. Og De er journalist: hvis vi finder sandheden, kan De skrive den.»',
          'Giulia tøvede et øjeblik. Kunne hun stole på denne kvinde? Hun var stadig lidt i tvivl. Så så hun hende i øjnene og besluttede sig for ja. Hun sendte en besked til Franco: «Alt i orden. Jeg bliver en time.» Så tog hun en lommelygte og gik op på loftet.',
          'Loftet var lavt og mørkt, fyldt med kister, ødelagte stole og gamle aviser. Giulia ledte overalt i næsten en time. Hun var lige ved at give op, da hun gik hen til en bjælke ved vinduet og opdagede, at et af gulvbrædderne kunne bevæge sig. Under det lå en metalæske. I den lå, pakket ind i et klæde, et sort hæfte med et slidt omslag: doktor Vallis dagbog.',
          'Giulia slog op på den sidste side, der var skrevet på. Datoen var den 14. marts 1963. Hun læste en linje, og hjertet gik i stå: «Jeg ved, hvem der har gemt maleriet, og hvor. Men hvis jeg siger det, ødelægger jeg en hel familie.»',
        ],
        keys: [
          { lemma: 'fidarsi (di)', da: 'at stole (på)', forms: ['fidare', 'fidarsi', 'fido', 'fidi', 'fida', 'fidava', 'fidavo', 'fidiamo'] },
          { lemma: 'nascondere', da: 'at skjule / gemme', forms: ['nascondere', 'nascondermi', 'nascondersi', 'nascosto', 'nascosta', 'nasconde', 'nascondo'] },
          { lemma: 'il diario', da: 'dagbogen', forms: ['diario', 'diari'] },
          { lemma: 'la soffitta', da: 'loftet', forms: ['soffitta'] },
          { lemma: 'avvicinarsi', da: 'at nærme sig / gå hen til', forms: ['avvicinata', 'avvicinato', 'avvicinarsi', 'avvicina', 'avvicinano'] },
          { lemma: 'il dubbio', da: 'tvivlen', forms: ['dubbio', 'dubbi'] },
        ],
        glosses: {
          'controllava': 'tjekkede', 'posta': 'post', 'non riusciva a dormire': 'kunne ikke sove', 'ripeteva': 'gentog',
          'curiosità': 'nysgerrighed', 'sarebbe entrata': 'ville gå ind', 'l’avrebbe aspettata': 'ville vente på hende',
          'in punto': 'præcis', 'ha attraversato': 'gik gennem', 'sapeva di polvere': 'lugtede af støv', 'fondo': 'bunden, enden',
          'corridoio': 'gang', 'magra': 'tynd', 'raccolti': 'sat op', 'stringerle la mano': 'give hende hånden',
          'è rimasta senza parole': 'blev målløs', 'morte': 'død', 'marito': 'mand (ægtemand)', 'stanze': 'værelser',
          'ladro': 'tyv', 'era sparito': 'var forsvundet', 'quadro': 'maleri', 'prezioso': 'værdifuldt',
          'carabinieri': 'politiet (carabinieri)', 'prove': 'beviser', 'verità': 'sandhed', 'sessant’anni': 'tres år',
          'ripide': 'stejle', 'ha esitato': 'tøvede', 'torcia': 'lommelygte', 'buia': 'mørk', 'bauli': 'kister',
          'dappertutto': 'overalt', 'stava per rinunciare': 'var ved at give op', 'trave': 'bjælke', 'tavola': 'bræt',
          'pavimento': 'gulv', 'si muoveva': 'bevægede sig', 'scatola': 'æske', 'avvolto': 'svøbt', 'panno': 'klud',
          'quaderno': 'hæfte', 'copertina': 'omslag', 'consumata': 'slidt', 'riga': 'linje',
          'il cuore le si è fermato': 'hendes hjerte stod stille', 'distruggo': 'ødelægger jeg',
        },
        questions: [
          { q: 'Hvem er den gamle kvinde?', a: 'Rosa Valli, pigen på billedet og datter af ejeren.' },
          { q: 'Hvad blev dottor Valli beskyldt for?', a: 'At have stjålet et gammelt, værdifuldt maleri fra kirken i 1963.' },
          { q: 'Hvor finder Giulia dagbogen?', a: 'På loftet, i en metalæske under et løst gulvbræt.' },
        ],
        exercises: [
          { da: 'Jeg stoler ikke på ham.', task: 'Non mi ___ di lui.', answers: ['fido'], explain: 'Verbet følger io (jeg), som er underforstået → fido, og det refleksive pronomen er mi: (io) non mi fido. Den, man stoler på, står med di.', conj: { tense: 'presente', person: 0, forms: 'mi fido, ti fidi, si fida, ci fidiamo, vi fidate, si fidano' } },
          { da: 'Hvor har du gemt nøglerne?', task: 'Dove hai ___ le chiavi?', answers: ['nascosto'], explain: 'Efter hai står participiet, og det er uregelmæssigt: nascondere → nascosto. Med avere bøjes det ikke efter le chiavi, når de står bagefter.', conj: { tense: 'passato', person: 1, forms: 'ho nascosto, hai nascosto, ha nascosto, abbiamo nascosto, avete nascosto, hanno nascosto' } },
          { da: 'Som barn skrev jeg dagbog hver aften.', task: 'Da piccola scrivevo il ___ ogni sera.', answers: ['diario'] },
          { da: 'De gamle møbler står på loftet.', task: 'I vecchi mobili sono in ___.', answers: ['soffitta'] },
          { da: 'Hunden kom langsomt hen til os.', task: 'Il cane si è ___ a noi piano piano.', answers: ['avvicinato'], explain: 'Refleksive verber tager essere, så participiet bøjes efter subjektet. Il cane er hankøn ental → avvicinato.', conj: { tense: 'passato', person: 2, forms: 'mi sono avvicinato/a, ti sei avvicinato/a, si è avvicinato/a, ci siamo avvicinati/e, vi siete avvicinati/e, si sono avvicinati/e' } },
          { da: 'Jeg er i tvivl: skal jeg tage toget eller bilen?', task: 'Ho un ___: prendo il treno o la macchina?', answers: ['dubbio'] },
        ],
      },
      {
        id: 'b1-villa-3',
        title: 'La verità',
        photos: [{ key: 'klokketaarn', after: 6 }, { key: 'landsbyfest', after: 8 }],
        paragraphs: [
          'Quella sera, nella cucina della villa, Giulia ha letto ad alta voce il diario trovato in soffitta. Rosa ascoltava in silenzio, con le mani strette. Nelle ultime pagine il dottor Valli raccontava tutto. Una notte di febbraio aveva visto un ragazzo uscire dalla chiesa con un pacco sotto il braccio: era Pietro Bellini, il figlio diciassettenne del sindaco. Pietro aveva debiti di gioco e voleva vendere il quadro a Firenze. Era la prova che Rosa aspettava da sessant’anni.',
          'Il giorno dopo il dottore aveva parlato con lui. «Il ragazzo piangeva», aveva scritto. «Mi ha confessato tutto. Ha nascosto il quadro nel campanile, dietro la vecchia campana. Gli ho detto di riportarlo entro una settimana. Non voglio rovinargli la vita: ha diciassette anni, e suo padre è gravemente malato. Non è tutta colpa sua.» Ma Pietro non aveva riportato il quadro. Anzi, per paura, aveva detto ai carabinieri di aver visto il dottore uscire dalla chiesa.',
          'Rosa si è coperta il viso con le mani. «Mio padre lo ha protetto, e lui ha dato la colpa a mio padre.» Giulia ha chiuso il diario. «Pietro Bellini… è ancora vivo?» Rosa ha alzato gli occhi. «Non lo sa? È il barista della piazza.»',
          'Il mattino dopo sono andate insieme al bar. Era presto e non c’erano clienti. Quando Pietro ha visto Rosa, è diventato pallido. Per un lungo momento nessuno ha parlato. Poi Giulia ha messo il diario sul bancone. «Non ci serve una confessione per scrivere l’articolo», ha detto con calma. «Il diario è una prova. Ma forse lei vuole dire qualcosa.»',
          'Pietro si è avvicinato e si è seduto lentamente. Le sue mani tremavano. «Ho aspettato questo giorno per sessant’anni», ha detto. «Avevo paura. Quando il dottore è partito, mi sono sentito sollevato. Ma il sollievo è durato poco. Ogni domenica, in chiesa, guardavo il posto vuoto del quadro.» Si è girato verso Rosa. «Confesso tutto. La colpa è solo mia. Suo padre era un uomo buono. Non le chiedo di perdonarmi.»',
          '«E il quadro?» ha chiesto Giulia. Aveva ancora un dubbio: e se non c’era più? «Non l’ho mai toccato», ha risposto Pietro. «Avevo troppa paura di tornare nel campanile.» Quel pomeriggio, con il parroco e due carabinieri, sono saliti sul campanile. Dietro la vecchia campana, sotto un telo pieno di polvere, c’era il quadro: una Madonna con il bambino, ancora intatta. Il parroco si è fatto il segno della croce. «È un miracolo», ha detto.',
          'Due settimane dopo l’articolo di Giulia è uscito sul giornale: «Il segreto di Villa Rosa: dopo sessant’anni la verità su un medico innocente». Tutta la Toscana ne parlava. Il giornale ha pubblicato anche le prove: le pagine del diario e la vecchia foto della bambina davanti al cancello. Il sindaco di San Vito ha chiesto scusa alla famiglia Valli, e il quadro è tornato al suo posto nella chiesa. Per Rosa è stato un enorme sollievo.',
          'Una domenica Giulia è tornata a San Vito per la festa del paese. Ha trovato Rosa e Pietro seduti allo stesso tavolo, davanti al bar. «L’ha perdonato?» ha chiesto piano Giulia. Rosa ha sorriso. «Mio padre l’aveva perdonato sessant’anni fa. Io ci ho messo un po’ di più.» Poi ha alzato il bicchiere. «Alla verità», ha detto. Sulla collina, Villa Rosa non era più una casa abbandonata: per la prima volta dopo tanti anni, le sue finestre erano aperte.',
        ],
        translations: [
          'Den aften, i villaens køkken, læste Giulia højt af dagbogen fra loftet. Rosa lyttede tavst med hænderne knuget sammen. På de sidste sider fortalte doktor Valli det hele. En nat i februar havde han set en ung fyr komme ud af kirken med en pakke under armen: det var Pietro Bellini, borgmesterens søn på sytten. Pietro havde spillegæld og ville sælge maleriet i Firenze. Det var det bevis, Rosa havde ventet på i tres år.',
          'Dagen efter havde doktoren talt med ham. «Drengen græd», havde han skrevet. «Han tilstod det hele for mig. Han har gemt maleriet i klokketårnet, bag den gamle klokke. Jeg har sagt til ham, at han skal bringe det tilbage inden for en uge. Jeg vil ikke ødelægge hans liv: han er sytten, og hans far er alvorligt syg. Det er ikke kun hans skyld.» Men Pietro havde ikke bragt maleriet tilbage. Tværtimod havde han af frygt fortalt politiet, at han havde set doktoren gå ud af kirken.',
          'Rosa skjulte ansigtet i hænderne. «Min far beskyttede ham, og han gav min far skylden.» Giulia lukkede dagbogen. «Pietro Bellini … lever han stadig?» Rosa så op. «Ved De det ikke? Det er bartenderen på torvet.»',
          'Næste morgen gik de sammen hen på baren. Det var tidligt, og der var ingen kunder. Da Pietro så Rosa, blev han bleg. I et langt øjeblik sagde ingen noget. Så lagde Giulia dagbogen på disken. «Vi har ikke brug for en tilståelse for at skrive artiklen», sagde hun roligt. «Dagbogen er et bevis. Men måske vil De gerne sige noget.»',
          'Pietro kom nærmere og satte sig langsomt. Hans hænder rystede. «Jeg har ventet på denne dag i tres år», sagde han. «Jeg var bange. Da doktoren rejste, følte jeg mig lettet. Men lettelsen varede ikke længe. Hver søndag i kirken så jeg på den tomme plads, hvor maleriet havde hængt.» Han vendte sig mod Rosa. «Jeg tilstår det hele. Det er kun min skyld. Deres far var en god mand. Jeg beder Dem ikke om at tilgive mig.»',
          '«Og maleriet?» spurgte Giulia. Hun var stadig i tvivl: hvad hvis det ikke var der længere? «Jeg har aldrig rørt det», svarede Pietro. «Jeg var for bange til at gå op i klokketårnet igen.» Samme eftermiddag gik de op i klokketårnet sammen med præsten og to carabinieri. Bag den gamle klokke, under et støvet klæde, stod maleriet: en Madonna med barnet, stadig uskadt. Præsten slog korsets tegn. «Det er et mirakel», sagde han.',
          'To uger senere kom Giulias artikel i avisen: «Villa Rosas hemmelighed: efter tres år sandheden om en uskyldig læge». Hele Toscana talte om den. Avisen offentliggjorde også beviserne: siderne fra dagbogen og det gamle foto af pigen foran lågen. Borgmesteren i San Vito bad familien Valli om undskyldning, og maleriet kom tilbage på sin plads i kirken. For Rosa var det en enorm lettelse.',
          'En søndag tog Giulia tilbage til San Vito til landsbyens fest. Hun fandt Rosa og Pietro siddende ved samme bord foran baren. «Har De tilgivet ham?» spurgte Giulia stille. Rosa smilede. «Min far tilgav ham for tres år siden. Jeg har været lidt længere om det.» Så løftede hun glasset. «Skål for sandheden», sagde hun. På bakken var Villa Rosa ikke længere et forladt hus: for første gang i mange år stod vinduerne åbne.',
        ],
        keys: [
          { lemma: 'confessare', da: 'at tilstå', forms: ['confessare', 'confesso', 'confessa', 'confessato', 'confessione'] },
          { lemma: 'la colpa', da: 'skylden', forms: ['colpa', 'colpe'] },
          { lemma: 'perdonare', da: 'at tilgive', forms: ['perdonare', 'perdonarmi', 'perdono', 'perdona', 'perdonato'] },
          { lemma: 'la prova', da: 'beviset', forms: ['prova', 'prove'] },
          { lemma: 'il quadro', da: 'maleriet', forms: ['quadro', 'quadri'] },
          { lemma: 'il sollievo', da: 'lettelsen', forms: ['sollievo', 'sollevato', 'sollevata'] },
        ],
        glosses: {
          'ad alta voce': 'højt', 'in silenzio': 'i stilhed', 'strette': 'knugede', 'pacco': 'pakke', 'braccio': 'arm',
          'diciassettenne': 'sytten år gammel', 'sindaco': 'borgmester', 'debiti di gioco': 'spillegæld', 'vendere': 'sælge',
          'piangeva': 'græd', 'campanile': 'klokketårn', 'campana': 'klokke', 'riportarlo': 'bringe det tilbage',
          'entro': 'inden for', 'rovinargli la vita': 'ødelægge hans liv', 'gravemente malato': 'alvorligt syg',
          'anzi': 'tværtimod', 'per paura': 'af frygt', 'si è coperta il viso': 'dækkede ansigtet', 'protetto': 'beskyttet',
          'vivo': 'i live', 'presto': 'tidligt', 'pallido': 'bleg', 'bancone': 'disk', 'non ci serve': 'vi har ikke brug for',
          'con calma': 'roligt', 'lentamente': 'langsomt', 'tremavano': 'rystede', 'è durato poco': 'varede ikke længe',
          'il posto vuoto': 'den tomme plads', 'si è girato verso': 'vendte sig mod', 'toccato': 'rørt', 'parroco': 'sognepræst',
          'telo': 'stykke stof', 'polvere': 'støv', 'intatta': 'uskadt', 'si è fatto il segno della croce': 'slog korsets tegn',
          'miracolo': 'mirakel', 'è uscito': 'udkom', 'innocente': 'uskyldig', 'ne parlava': 'talte om det',
          'ha chiesto scusa': 'bad om undskyldning', 'enorme': 'enorm', 'festa del paese': 'byfest', 'tavolo': 'bord',
          'ci ho messo un po’ di più': 'jeg brugte lidt længere tid', 'bicchiere': 'glas', 'collina': 'bakke',
        },
        questions: [
          { q: 'Hvem tog maleriet i 1963, og hvorfor?', a: 'Pietro Bellini, borgmesterens 17-årige søn, fordi han havde spillegæld.' },
          { q: 'Hvorfor sagde dottor Valli ingenting?', a: 'Han ville ikke ødelægge drengens liv: drengen var kun 17, og hans far var alvorligt syg.' },
          { q: 'Hvor var maleriet?', a: 'I klokketårnet, bag den gamle klokke.' },
        ],
        exercises: [
          { da: 'Tyven har tilstået alt.', task: 'Il ladro ha ___ tutto.', answers: ['confessato'], explain: 'Efter ha står participiet: confessare → confessato. Med avere ændrer det sig ikke efter subjektet.', conj: { tense: 'passato', person: 2, forms: 'ho confessato, hai confessato, ha confessato, abbiamo confessato, avete confessato, hanno confessato' } },
          { da: 'Det er ikke din skyld.', task: 'Non è ___ tua.', answers: ['colpa'] },
          { da: 'Kan du tilgive mig?', task: 'Mi puoi ___?', answers: ['perdonare'], explain: 'Efter puoi (kan du) står verbet i grundform: perdonare. Mi er «mig», den, der bliver tilgivet. Mi kan også hæftes på: puoi perdonarmi?', conj: { tense: 'presente', forms: 'perdono, perdoni, perdona, perdoniamo, perdonate, perdonano' } },
          { da: 'Politiet har ingen beviser.', task: 'La polizia non ha ___.', answers: ['prove'], explain: 'Den danske sætning siger «beviser», altså flertal: la prova → le prove.' },
          { da: 'Der hænger et gammelt maleri i stuen.', task: 'In salotto c’è un vecchio ___.', answers: ['quadro', 'dipinto'] },
          { da: 'Sikke en lettelse! Eksamen gik godt.', task: 'Che ___! L’esame è andato bene.', answers: ['sollievo'] },
        ],
      },
    ],
  },
  NOVELLA_A0,
  NOVELLA_A1,
  NOVELLA_B2,
  NOVELLA_C1,
]

export const CHAPTERS: (Chapter & { story: Story; index: number })[] = STORIES.flatMap((s) =>
  s.chapters.map((c, index) => ({ ...c, story: s, index })),
)

/** Seriens kapitler på det valgte niveau. I Palermo-serien står niveauet på det enkelte kapitel. */
export const chaptersAt = (story: Story, level: Level) => story.chapters.filter((c) => (c.level ?? story.level) === level)

export const chapterLevel = (c: Chapter & { story: Story }) => c.level ?? c.story.level

export const CHAPTER_BY_ID = new Map(CHAPTERS.map((c) => [c.id, c]))

export const readKey = (chapterId: string) => `read:${chapterId}`

export const READING_RULES = [
  'Læs et kapitel ad gangen, gerne ét om dagen. Læsning fordelt over flere dage huskes bedre.',
  'Tryk på et understreget ord for at se den danske betydning. Nøgleordene er fremhævet og kommer igen flere gange.',
  'Gæt gerne betydningen ud fra sammenhængen først, og tryk så for at se, om du havde ret.',
  'Forstår du ikke et helt afsnit, så tryk «Oversæt» efter det. Så ser du hele kapitlet med italiensk og dansk under hinanden. Læs afsnittet på italiensk igen bagefter.',
  'Tryk «Læs historien op» for at høre det hele, eller «Læs op» efter et afsnit. Trykker du på et ord, kan du høre ordet eller hele sætningen. «Langsomt» sætter farten ned. Kommer der ingen lyd på iPhone, så tjek, at den ikke er på lydløs.',
  'Svar på spørgsmålene for dig selv, før du trykker «Vis svar».',
  'Bagefter skriver du nøgleordene i nye sætninger. De kommer derefter med i den daglige repetition.',
  'Forskningen viser, at man kun husker en lille del af de nye ord ved at læse alene. Det er øvelserne og gentagelsen bagefter, der får ordene til at sidde fast.',
]
