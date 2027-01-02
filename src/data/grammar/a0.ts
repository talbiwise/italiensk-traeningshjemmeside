import { topics } from './types'

export const A0 = topics('A0', [
  {
    id: 'suoni', title: 'Udtale og stavning', sub: 'c, g, ch, gh, gn, gli og sc',
    short: 'Italiensk udtales næsten, som det skrives. Det eneste svære er c og g: lyden afhænger af bogstavet bagefter.',
    steps: [
      'Foran a, o og u er c og g hårde: som i «kat» og «gade».',
      'Foran e og i bliver de bløde: c som «tj», og g som «dj».',
      'Et h gør lyden hård igen: ch og gh står kun foran e og i.',
      'Et i gør lyden blød foran a, o og u. Selve i’et høres næsten ikke: ciao, giorno.',
    ],
    table: `Skrives|Lyder som|Eksempel
ca, co, cu|k|casa (hus)
ce, ci|tj|cena (aftensmad)
che, chi|k|chilo (kilo)
ga, go, gu|g|gatto (kat)
ge, gi|dj|gelato (is)
ghe, ghi|g|spaghetti
gn|nj|bagno (badeværelse)
gli|lj|figlio (søn)
sce, sci|sj|pesce (fisk)
sche, schi|sk|maschera (maske)`,
    examples: `Ciao, Chiara!|Hej, Chiara!
Il gelato è buono.|Isen er god.
La famiglia è in montagna.|Familien er i bjergene.`,
    more: [
      'H høres aldrig: ho (jeg har) lyder som o.',
      'Dobbelte konsonanter holdes længere. Det kan ændre betydningen: nono er «niende», nonno er «bedstefar».',
      'Trykket ligger som regel på næstsidste stavelse. Ligger det på den sidste, skrives der accent: città, caffè, perché.',
      'È med accent betyder «er». E uden accent betyder «og».',
    ],
    ex: `Kirken er stor. (k-lyd foran i)|La ___iesa è grande.|ch|Foran i skal der h til for at få k-lyden: ch. Uden h ville det lyde som «tjiesa».
Vi spiser spaghetti. (hårdt g foran e)|Mangiamo gli spa___etti.|gh|Foran e skal der h til for at holde g hårdt: gh. Uden h ville det lyde som «dj».
Badeværelset er lille. (nj-lyd)|Il ba___o è piccolo.|gn|Lyden «nj» skrives gn: bagno, montagna, signora.
Min søn er fem år. (lj-lyd)|Mio fi___o ha cinque anni.|gli|Lyden «lj» skrives gli: figlio, famiglia. I’et høres næsten ikke foran o.
Fisken er frisk. (sj-lyd foran e)|Il pe___e è fresco.|sc|Foran e og i udtales sc som «sj»: pesce. Foran a, o og u er det «sk»: scarpa.
Goddag! (dj-lyd foran o)|Buon___orno!|gi|Foran o skal der et i til for at gøre g blødt: gi. I’et høres næsten ikke.
Jeg vil gerne have en kaffe. (husk accenten)|Vorrei un ___.|caffè|Caffè har to f’er, og trykket ligger på den sidste stavelse. Derfor skrives der accent.
Byen er smuk. (husk accenten)|La ___ è bella.|città|Città har to t’er og tryk på sidste stavelse, så der skal accent på a’et.
Min bedstefar hedder Carlo. (enkelt eller dobbelt?)|Mio no___o si chiama Carlo.|nn|Nonno (bedstefar) har to n’er, der holdes længe: nn. Med ét n står der nono, og det betyder «niende».
Pizzaen er god. (er eller og?)|La pizza ___ buona.|è|«Er» hedder è med accent. Uden accent betyder e «og».
Vi spiser aftensmad klokken otte. (tj-lyd)|La ___na è alle otto.|ce|Foran e er c blødt: cena lyder «tjena», så der skrives kun ce uden h.
Hej Marco! (tj-lyd foran a)|___ao, Marco!|ci|Foran a skal der et i til for at gøre c blødt: ci. Uden i ville det lyde som «k».
Et kilo appelsiner. (k-lyd foran i)|Un ___lo di arance.|chi|Foran i skal der h til for at få k-lyden: chi.
Isen er god. (dj-lyd foran e)|Il ___lato è buono.|ge|Foran e er g blødt: gelato lyder «djelato», så der skrives kun ge uden h.
Katten sover. (hårdt g foran a)|Il ___tto dorme.|ga|Foran a er g hårdt af sig selv: ga. Der skal ikke noget h til.
Her er nøglen. (k-lyd foran i)|Ecco la ___ave.|chi|Foran i skal der h til for at få k-lyden: chi. Sådan begynder også chiesa.
Jeg køber sko. (sk-lyd foran a)|Compro le ___rpe.|sca|Foran a er sc hårdt: sca lyder «ska». Foran e og i ville det være «sj».
Familien er stor. (lj-lyd)|La fami___a è grande.|gli|Lyden «lj» skrives gli: famiglia.
Bjerget er højt. (nj-lyd)|La monta___a è alta.|gn|Lyden «nj» skrives gn: montagna.
Jeg går ned. (sj-lyd foran e)|___ndo.|sce|Foran e lyder sc som «sj»: scendo skrives med sce.
Masken er smuk. (sk-lyd foran e)|La ma___ra è bella.|sche|Foran e skal der h til for at holde sk-lyden: sche.`,
  },
  {
    id: 'essere', title: 'At være: essere', sub: 'sono, sei, è …',
    short: 'Essere er «at være». På dansk hedder det «er» til alle, men på italiensk har hver person sin egen form.',
    steps: ['Find ud af, hvem det handler om: jeg, du, han/hun, vi, I eller de.', 'Vælg formen i tabellen.', 'Lad «jeg», «du» og «vi» være underforstået. Formen viser dem selv: sono danese = jeg er dansk.'],
    table: `Hvem?|Form|Eksempel
io (jeg)|sono|Sono di Aarhus.
tu (du)|sei|Sei stanco?
lui, lei (han, hun)|è|È a casa.
noi (vi)|siamo|Siamo amici.
voi (I)|siete|Siete pronti?
loro (de)|sono|Sono in Italia.`,
    examples: `Sono danese.|Jeg er dansk.
Di dove sei?|Hvor er du fra?
Siamo a Palermo.|Vi er i Palermo.`,
    more: [
      'Jeg og de har samme form: sono. Resten af sætningen viser, hvem det er.',
      'Siger man De til én person, bruger man formen for hun: Lei è di Roma?',
      '«Det er» hedder bare è: è vero (det er sandt).',
      'Essere di betyder «at være fra»: sono di Odense.',
    ],
    ex: `Jeg er dansk.|___ danese.|sono|Jeg = io, og formen er sono. Io siges kun, når der er tryk på.
Du er meget venlig.|___ molto gentile.|sei|Du = tu, og formen er sei.
Maria er hjemme.|Maria ___ a casa.|è|Maria er «hun», så formen er è. Husk accenten.
Vi er fra København.|___ di Copenaghen.|siamo|Vi = noi, og formen er siamo. Essere di betyder «at være fra».
Er I klar?|___ pronti?|siete|I = voi, og formen er siete. Spørgsmålet har samme ordstilling som et udsagn.
Luca og Anna er i Italien.|Luca e Anna ___ in Italia.|sono|To personer er «de», altså loro: sono. Det er samme form som for jeg.
Kaffen er varm.|Il caffè ___ caldo.|è|Ting bruger samme form som han og hun: è.
Hvor er du fra?|Di dove ___?|sei|Man taler til én, man siger du til: sei. Di dove betyder «hvorfra».
Mine venner er trætte.|I miei amici ___ stanchi.|sono|Vennerne er flere, altså «de»: sono.
Det er sandt!|___ vero!|è|«Det er» hedder bare è. Der er ikke noget ord for «det».
I er meget venlige.|___ molto gentili.|siete|I = voi, og formen er siete.
Vi er i Palermo.|___ a Palermo.|siamo|Vi = noi, og formen er siamo.
Er De fru Bruni?|___ la signora Bruni?|è|Siger man De til én person, bruger man formen for hun: è.
Nøglerne er i tasken.|Le chiavi ___ nella borsa.|sono|Flere ting er «de»: sono.
Er du italiener?|___ italiano?|sei|Du = tu, og formen er sei.
Vi er ikke trætte.|Non ___ stanchi.|siamo|Vi = noi: siamo. Non står lige foran.
Jeg er træt i dag. (en kvinde taler)|Oggi ___ stanca.|sono|Jeg = io, og formen er sono.
Jeg er på stranden.|___ in spiaggia.|sono|Jeg = io, og formen er sono.
Hvor er I?|Dove ___?|siete|I = voi, og formen er siete.
Vennerne er på restaurant.|Gli amici ___ al ristorante.|sono|Vennerne er «de»: sono.`,
  },
  {
    id: 'genere', title: 'En, et: un, uno, una', sub: 'Hankøn og hunkøn',
    short: 'Alle navneord er hankøn eller hunkøn, også ting. Endelsen viser det som regel, og «en» og «et» retter sig efter kønnet.',
    steps: ['Ender ordet på -o, er det næsten altid hankøn: un libro.', 'Ender det på -a, er det næsten altid hunkøn: una casa.', 'Ender det på -e, kan det være begge dele. Lær ordet sammen med artiklen.', 'Se på ordets første bogstav: det afgør, om un bliver til uno, og una til un’.'],
    table: `Køn|Foran|Form|Eksempel
hankøn|de fleste ord, også vokal|un|un treno, un amico
hankøn|s + konsonant, z, ps, gn, y|uno|uno studente, uno zaino
hunkøn|konsonant|una|una strada
hunkøn|vokal|un’|un’amica`,
    examples: `Un treno e una macchina.|Et tog og en bil.
Ho uno zaino rosso.|Jeg har en rød rygsæk.
È un’idea buona.|Det er en god idé.`,
    more: [
      'Nogle få ord på -o er hunkøn: la mano (hånden), la radio, la foto, la moto.',
      'Nogle ord på -a er hankøn: il problema, il programma, il clima, il cinema.',
      'Ord på -zione er hunkøn: la stazione. Ord på -ore er hankøn: il dottore.',
      'Der er kun apostrof i hunkøn. Derfor un amico, men un’amica.',
    ],
    ex: `Jeg læser en bog.|Leggo ___ libro.|un|Libro ender på -o og er hankøn: un.
Vi har et hus.|Abbiamo ___ casa.|una|Casa ender på -a og er hunkøn: una.
Der kommer en student.|Arriva ___ studente.|uno|Studente er hankøn og begynder med s + konsonant. Så bliver un til uno.
Giulia er en veninde.|Giulia è ___amica.|un'|Amica er hunkøn og begynder med en vokal. Så bliver una til un' med apostrof.
Marco er en ven.|Marco è ___ amico.|un|Amico er hankøn. Foran vokal bruges stadig un, og uden apostrof.
Jeg køber en rygsæk.|Compro ___ zaino.|uno|Zaino er hankøn og begynder med z. Så skal der stå uno.
Der er et problem.|C’è ___ problema.|un|Problema ender på -a, men er hankøn: un. Det samme gælder programma og clima.
Jeg vil gerne have en øl.|Vorrei ___ birra.|una|Birra ender på -a og er hunkøn: una.
Det er en station.|È ___ stazione.|una|Ord på -zione er hunkøn: una.
Det er en god idé.|È ___idea buona.|un'|Idea er hunkøn og begynder med en vokal, så una bliver til un' med apostrof.
Vi har en onkel i Milano.|Abbiamo ___ zio a Milano.|uno|Zio er hankøn og begynder med z: uno.
Jeg spiser en appelsin.|Mangio ___arancia.|un'|Arancia er hunkøn og begynder med en vokal: un' med apostrof.
Der er et hotel.|C’è ___ albergo.|un|Albergo er hankøn. Foran vokal er det stadig un, uden apostrof.
Jeg har en nøgle.|Ho ___ chiave.|una|Chiave ender på -e og er hunkøn: una.
Et brød, tak.|___ pane, per favore.|un|Pane ender på -e og er hankøn: un.
Det er en by på Sicilien.|È ___ città in Sicilia.|una|Ord på -tà er hunkøn: una.`,
  },
  {
    id: 'articoli', title: 'Bogen, huset: il, lo, la, l’', sub: 'Den bestemte artikel i ental',
    short: 'Dansk sætter «-en» og «-et» bag på ordet. Italiensk sætter et lille ord foran: libro bliver til il libro.',
    steps: ['Er ordet hunkøn? Så er det la, eller l’ foran vokal.', 'Er det hankøn? Så er det som regel il.', 'Begynder hankønsordet med en vokal, er det l’.', 'Begynder det med s + konsonant, z, ps, gn eller y, er det lo.'],
    table: `Køn|Foran|Artikel|Eksempel
hankøn|de fleste konsonanter|il|il mare
hankøn|s + konsonant, z, ps, gn, y|lo|lo sport
hankøn|vokal|l’|l’albero
hunkøn|konsonant|la|la porta
hunkøn|vokal|l’|l’isola`,
    examples: `Il mare è calmo.|Havet er roligt.
Lo sport fa bene.|Sport er sundt.
L’isola è piccola.|Øen er lille.`,
    more: [
      'Lo og uno følges ad: uno studente, lo studente.',
      'Italiensk bruger artiklen oftere end dansk: mi piace la pizza (jeg kan lide pizza), studio l’italiano (jeg lærer italiensk).',
      'Foran h bruger man l’: l’hotel, for h høres ikke.',
      'Il signor Rossi, la signora Bruni: artiklen er med, når man taler om nogen, men ikke når man taler til dem.',
    ],
    ex: `Bogen er ny.|___ libro è nuovo.|il|Libro er hankøn og begynder med en almindelig konsonant: il.
Huset er stort.|___ casa è grande.|la|Casa er hunkøn og begynder med en konsonant: la.
Studenten er ung.|___ studente è giovane.|lo|Studente er hankøn og begynder med s + konsonant: lo.
Vennen hedder Paolo.|___amico si chiama Paolo.|l'|Amico begynder med en vokal. Så bliver artiklen til l' med apostrof.
Vandet er koldt.|___acqua è fredda.|l'|Acqua er hunkøn og begynder med en vokal, så la bliver til l'.
Rygsækken er tung.|___ zaino è pesante.|lo|Zaino er hankøn og begynder med z: lo.
Hunden sover.|___ cane dorme.|il|Cane ender på -e og er hankøn: il.
Nøglen er på bordet.|___ chiave è sul tavolo.|la|Chiave ender på -e og er hunkøn: la.
Hotellet er tæt på.|___hotel è vicino.|l'|H høres ikke, så ordet begynder med en vokallyd: l'.
Sukkeret er på bordet.|___ zucchero è sul tavolo.|lo|Zucchero er hankøn og begynder med z: lo.
Øen er lille.|___isola è piccola.|l'|Isola er hunkøn og begynder med en vokal: l'.
Træet er højt.|___albero è alto.|l'|Albero er hankøn og begynder med en vokal: l'.
Solen er varm.|___ sole è caldo.|il|Sole er hankøn, og s er fulgt af en vokal: il.
Onklen bor her.|___ zio abita qui.|lo|Zio er hankøn og begynder med z: lo.
Natten er varm.|___ notte è calda.|la|Notte ender på -e og er hunkøn: la.
Spejlet er stort. (specchio)|___ specchio è grande.|lo|Specchio er hankøn og begynder med s + konsonant: lo.`,
  },
  {
    id: 'avere', title: 'At have: avere', sub: 'ho, hai, ha … og «jeg er sulten»',
    short: 'Avere er «at have». Italienerne «har» også alder, sult, tørst og varme, hvor dansk siger «er».',
    steps: ['Find personen, og vælg formen i tabellen.', 'Handler det om alder? Så brug avere: ho trent’anni.', 'Er nogen sulten, tørstig, træt i betydningen søvnig, eller fryser de? Så brug også avere.'],
    table: `Hvem?|Form|Eksempel
io (jeg)|ho|Ho un fratello.
tu (du)|hai|Hai tempo?
lui, lei (han, hun)|ha|Ha due figli.
noi (vi)|abbiamo|Abbiamo una macchina.
voi (I)|avete|Avete i biglietti?
loro (de)|hanno|Hanno un cane.`,
    table2: `Med avere|Dansk
avere fame|være sulten
avere sete|være tørstig
avere sonno|være søvnig
avere freddo, caldo|fryse, have det varmt
avere paura|være bange
avere ragione|have ret
avere fretta|have travlt`,
    examples: `Ho fame.|Jeg er sulten.
Quanti anni hai?|Hvor gammel er du?
Hanno ragione.|De har ret.`,
    more: ['H’et høres ikke, men det skal skrives: ho (jeg har) er noget andet end o (eller).', 'Anno (år) skal med, når man siger sin alder: ho quarant’anni.', 'Om ting og vejr bruger man ikke avere: il caffè è caldo, fa freddo.'],
    ex: `Jeg har en bror.|___ un fratello.|ho|Jeg = io: ho. H’et høres ikke, men skal skrives.
Har du tid?|___ tempo?|hai|Du = tu: hai.
Carla har to børn.|Carla ___ due figli.|ha|Carla er «hun»: ha.
Vi har en lille bil.|___ una macchina piccola.|abbiamo|Vi = noi: abbiamo, med to b’er.
Har I billetterne?|___ i biglietti?|avete|I = voi: avete.
De har en hund.|___ un cane.|hanno|De = loro: hanno, med to n’er. Anno uden h betyder «år».
Jeg er sulten. (avere)|___ fame.|ho|På italiensk «har» man sult: ho fame.
Hvor gammel er du?|Quanti anni ___?|hai|Man «har» sine år på italiensk, og der spørges med du: hai.
Min far er tres år.|Mio padre ___ sessant’anni.|ha|Alder siges med avere, og min far er «han»: ha.
Børnene er tørstige.|I bambini ___ sete.|hanno|At være tørstig hedder avere sete, og børnene er «de»: hanno.
Jeg fryser. (avere)|___ freddo.|ho|Man «har» kulde på italiensk: ho freddo.
Er du søvnig? (avere)|___ sonno?|hai|Man «har» søvn: hai sonno?
Du har ret. (avere)|___ ragione.|hai|At have ret hedder avere ragione, og du-formen er hai.
Vi har travlt. (avere)|___ fretta.|abbiamo|At have travlt hedder avere fretta, og vi-formen er abbiamo.
Er I sultne? (avere)|___ fame?|avete|Man «har» sult, og I-formen er avete.
Katten er bange. (avere)|Il gatto ___ paura.|ha|At være bange hedder avere paura, og katten er «den»: ha.
Vi har to billetter.|___ due biglietti.|abbiamo|Vi = noi: abbiamo, med to b’er.
Har I børn?|___ figli?|avete|I = voi: avete.
Mine naboer har en kat.|I miei vicini ___ un gatto.|hanno|Naboerne er «de»: hanno, med h og to n’er.
Min søster har et stort hus.|Mia sorella ___ una casa grande.|ha|Min søster er «hun»: ha.`,
  },
  {
    id: 'domande', title: 'Spørg: hvem, hvad, hvor', sub: 'chi, che cosa, dove, quando …',
    short: 'Et spørgsmål har samme ordstilling som et udsagn. Det er tonen, der går op til sidst. Spørgeordet står først.',
    steps: ['Hvad vil du vide? En person, en ting, et sted, en tid, en måde, en grund eller et antal?', 'Sæt spørgeordet først, og lad verbet komme lige efter: Dove abiti?', 'Hører der en præposition til, står den forrest: Di dove sei?'],
    table: `Spørgeord|Dansk|Eksempel
chi|hvem|Chi è?
che cosa, cosa, che|hvad|Che cosa fai?
dove|hvor|Dove abiti?
quando|hvornår|Quando parti?
come|hvordan|Come stai?
perché|hvorfor|Perché ridi?
quanto, quanti|hvor meget, hvor mange|Quanto costa?
quale|hvilken|Quale vuoi?`,
    examples: `Come ti chiami?|Hvad hedder du?
Dove abita Lei?|Hvor bor De?
Quanto costa il biglietto?|Hvad koster billetten?`,
    more: ['Dove + è bliver til dov’è: Dov’è il bagno?', 'Come + è bliver til com’è, og quanto + è bliver til quant’è.', 'Perché betyder både «hvorfor» og «fordi».', 'Quanto retter sig efter det, man tæller: quanti libri, quante persone.'],
    ex: `Hvad hedder du?|___ ti chiami?|come|Italienerne spørger «hvordan kalder du dig?»: come.
Hvor bor du?|___ abiti?|dove|Et sted: dove.
Hvem er den mand?|___ è quell’uomo?|chi|En person: chi.
Hvad laver du i aften?|___ fai stasera?|che cosa / cosa / che|En ting eller en handling: che cosa. I daglig tale siger man også bare cosa eller che.
Hvornår rejser toget?|___ parte il treno?|quando / a che ora|Et tidspunkt: quando. Vil man have klokkeslættet, kan man også sige a che ora.
Hvordan har du det?|___ stai?|come|Hvordan = come. Om hvordan man har det, bruger man stare.
Hvorfor lærer du italiensk?|___ studi l’italiano?|perché|En grund: perché. Det betyder også «fordi».
Hvad koster en kaffe?|___ costa un caffè?|quanto|Dansk siger «hvad koster», men italiensk siger «hvor meget»: quanto.
Hvor er du fra?|Di ___ sei?|dove|«Hvorfra» er di dove. Præpositionen står forrest.
Hvor er toilettet?|___ il bagno?|dov'è / dove è|Dove + è trækkes sammen til dov'è.
Hvilken is vil du have?|___ gelato vuoi?|quale / che|Vælger man mellem flere: quale. Mange siger også che.
Hvor mange billetter vil du have?|___ biglietti vuoi?|quanti|Biglietti er hankøn flertal, og quanto retter sig efter det: quanti.
Hvor mange personer er I?|___ persone siete?|quante|Persone er hunkøn flertal: quante.
Hvor meget pasta vil du have?|___ pasta vuoi?|quanta|Pasta er hunkøn ental: quanta.
Hvem er du sammen med?|Con ___ sei?|chi|En person: chi. Præpositionen står forrest: con chi.
Hvad betyder «mare»?|___ significa «mare»?|che cosa / cosa / che|Hvad = che cosa, eller bare cosa.
Hvornår har du fødselsdag?|___ è il tuo compleanno?|quando|Et tidspunkt: quando.
Hvor er nøglerne?|___ sono le chiavi?|dove|Et sted: dove. Det bliver kun til dov’ foran è.`,
  },
  {
    id: 'non', title: 'Ja, nej og ikke', sub: 'non foran verbet',
    short: '«Ikke» hedder non, og det står altid lige foran verbet. «Nej» hedder no.',
    steps: ['Find verbet.', 'Sæt non lige foran: non capisco.', 'Skal du svare nej på et spørgsmål, begynder du med no: No, non fumo.'],
    table: `Dansk|Italiensk
ja|sì
nej|no
ikke|non
det tror jeg ikke|credo di no
mig også|anch’io
heller ikke mig|neanch’io`,
    examples: `Non capisco.|Jeg forstår det ikke.
No, non sono italiano.|Nej, jeg er ikke italiener.
Non è caro.|Det er ikke dyrt.`,
    more: ['Sì (ja) har accent. Si uden accent er et pronomen.', 'Anch’io betyder «det gør jeg også». Har den anden sagt noget med «ikke», svarer man neanch’io.', 'Et spørgsmål med «vel?» eller «ikke?» får vero? eller no? til sidst: Sei danese, vero?'],
    ex: `Jeg forstår det ikke.|___ capisco.|non|«Ikke» er non og står foran verbet. På dansk står det efter.
Nej, tak.|___, grazie.|no|Et svar for sig selv: no. Non bruges kun sammen med et verbum.
Ja, gerne!|___, volentieri!|sì|Ja = sì. Accenten skal med.
Vi er ikke trætte.|___ siamo stanchi.|non|Non står lige foran siamo.
Nej, jeg taler ikke tysk.|No, ___ parlo tedesco.|non|No svarer på spørgsmålet, og non gør verbet nægtende.
Det er ikke langt væk.|___ è lontano.|non|Non står foran è. De to ord trækkes ikke sammen.
– Jeg er dansk. – Det er jeg også!|– Sono danese. – ___!|anch'io / anche io|«Også» er anche, og foran io bliver det til anch'io.
Jeg har ikke tid i dag. (ikke har)|Oggi ___ tempo.|non ho|Non foran verbet, og jeg har = ho: non ho.
Du er dansk, ikke?|Sei danese, ___?|vero / no|Vero betyder «sandt» og spørger efter et ja, som dansk «ikke?». No? kan også bruges.
Jeg drikker ikke kaffe. – Det gør jeg heller ikke.|– Non bevo caffè. – ___.|neanch'io / nemmeno io / neanche io|Efter en sætning med non svarer man neanch'io. Anch'io ville betyde, at du gør det.`,
  },
])
