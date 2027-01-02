import { topics } from './types'

export const C1 = topics('C1', [
  {
    id: 'participio-assoluto', title: 'Da arbejdet var færdigt: finito il lavoro', sub: 'Korte sætninger med participium og gerundio',
    short: 'Et participium alene kan erstatte «da … var» eller «efter at … havde»: finita la cena, siamo usciti (da maden var spist, gik vi ud).',
    steps: ['Sæt participiet først, uden hjælpeverbum: arrivati a casa.', 'Ved verber med akkusativ retter det sig efter tingen: chiusa la porta.', 'Ved verber med essere retter det sig efter personen: arrivata a Roma, Anna …', 'Er årsagen vigtig, kan du bruge avendo eller essendo + participium: avendo perso il treno.'],
    table: `Kort form|Lang form|Dansk
Finita la cena, …|Quando la cena era finita, …|da maden var spist
Arrivati a casa, …|Quando siamo arrivati, …|da vi kom hjem
Una volta aperto, …|Dopo che è stato aperto, …|når det først er åbnet
Avendo perso il treno, …|Poiché avevo perso il treno, …|da jeg havde mistet toget
Essendo nata qui, …|Poiché è nata qui, …|da hun er født her`,
    examples: `Chiusa la porta, si sedette.|Da døren var lukket, satte hun sig.
Essendo arrivati tardi, non trovammo posto.|Da vi kom for sent, fandt vi ikke plads.`,
    more: ['Pronomener hænges bagpå: vistolo, scappò (da han så ham, løb han).', 'Una volta foran gør tidspunktet tydeligt: una volta letto il libro.', 'Ved participium + subjekt kan personen være en anden end i hovedsætningen: partito Marco, la casa era vuota.', 'Dato, visto og considerato bruges som faste indledninger: visti i risultati (i betragtning af resultaterne).'],
    ex: `Da maden var spist, gik vi en tur. (finire la cena)|___ la cena, abbiamo fatto una passeggiata.|finita / terminata|Participiet retter sig efter la cena: finita.
Da de var ankommet til Palermo, ledte de efter et hotel. (arrivare)|___ a Palermo, cercarono un albergo.|arrivati / arrivate / giunti|Ved essere-verber retter det sig efter personerne: arrivati.
Da han havde læst brevet, brændte han det. (leggere)|___ la lettera, la bruciò.|letta|La lettera er hunkøn ental: letta.
Da jeg havde mistet toget, tog jeg bussen. (perdere)|___ il treno, ho preso l’autobus.|avendo perso / perso|Årsagen udtrykkes med avendo + participium: avendo perso. Perso alene er også rigtigt.
Da hun er født i Palermo, kender hun byen godt. (nascere)|___ a Palermo, conosce bene la città.|essendo nata / nata|Nascere tager essere, og hun er hunkøn: essendo nata.
Når flasken først er åbnet, skal den opbevares i køleskab. (aprire)|Una volta ___, la bottiglia va conservata in frigo.|aperta|Una volta + participium, der retter sig efter la bottiglia: aperta.
Da de havde hilst på gæsterne, satte de sig. (salutare)|___ gli ospiti, si sedettero.|salutati|Gli ospiti er hankøn flertal: salutati.
I betragtning af resultaterne fortsætter vi. (vedere)|___ i risultati, andiamo avanti.|visti / considerati|Visto retter sig efter i risultati: visti.
Da Marco var rejst, blev huset stille. (partire)|___ Marco, la casa diventò silenziosa.|partito|Participiet har sit eget subjekt, Marco: partito.
Da jeg ikke havde forstået det, spurgte jeg igen. (capire)|Non ___, ho chiesto di nuovo.|avendo capito|Non står foran, og årsagen får avendo: non avendo capito.
Da vinduerne var lukket, gik de ud. (chiudere)|___ le finestre, uscirono.|chiuse|Participiet retter sig efter le finestre, hunkøn flertal: chiuse.
Når først kontrakten er underskrevet, kan man ikke fortryde. (firmare)|Una volta ___ il contratto, non si torna indietro.|firmato|Participiet retter sig efter il contratto: firmato.
I betragtning af situationen er det bedre at vente. (considerare)|___ la situazione, è meglio aspettare.|considerata / vista / data|Participiet retter sig efter la situazione: considerata.
Da hun havde sat sig, begyndte hun at tale. (sedersi)|___, cominciò a parlare.|sedutasi / essendosi seduta|Si hænges bagpå participiet: sedutasi. Man ser det mest på skrift.`,
  },
  {
    id: 'infinito', title: 'Efter at have, det at: grundformens brug', sub: 'dopo aver visto, il leggere, nel dire',
    short: 'Grundformen kan stå efter en præposition, have en fortid (aver visto) og bruges som et navneord (il leggere).',
    steps: ['Efter at have gjort noget: dopo + aver eller esser + participium.', 'Mens eller idet man gør noget: nel + grundform: nel leggere.', 'Som navneord: il + grundform, altid hankøn ental: il viaggiare.', 'I skiltesprog er grundformen en ordre: spingere, non toccare.'],
    table: `Italiensk|Dansk
dopo aver cenato|efter at have spist aftensmad
dopo essere usciti|efter at være gået ud
nel chiudere la porta|idet jeg lukkede døren
a pensarci bene|når man tænker over det
per aver mentito|for at have løjet
tra il dire e il fare|mellem ord og handling`,
    examples: `Dopo aver letto il libro, ho visto il film.|Efter at have læst bogen så jeg filmen.
Nel salire, è caduto.|Idet han gik op, faldt han.`,
    more: ['Dopo kan ikke stå direkte foran den enkle grundform: man siger dopo aver mangiato, aldrig dopo mangiare som sætningsled (men il dopocena er et navneord).', 'Prima di tager derimod den enkle form: prima di mangiare.', 'Aver(e) og esser(e) mister tit det sidste e.', 'A + grundform kan betyde «hvis»: a dire la verità (når sandheden skal siges).'],
    ex: `Efter at have spist gik vi ud. (mangiare)|Dopo ___, siamo usciti.|aver mangiato / avere mangiato|Dopo kræver fortid i grundformen: aver mangiato.
Efter at være kommet hjem gik hun i seng. (tornare)|Dopo ___ a casa, è andata a letto.|essere tornata / esser tornata|Tornare tager essere, og hun er hunkøn: essere tornata.
Før vi spiser, skal vi vaske hænder. (mangiare)|Prima di ___, dobbiamo lavarci le mani.|mangiare|Prima di tager den enkle grundform: mangiare.
Idet han åbnede kufferten, fandt han et brev. (aprire)|___ la valigia, trovò una lettera.|nell'aprire / aprendo|Idet = nel + grundform, og foran vokal nell': nell'aprire.
Undskyld, at jeg kommer for sent. (arrivare, det er sket)|Mi scusi per ___ in ritardo.|essere arrivato / essere arrivata / esser arrivato|Det er sket, og arrivare tager essere: essere arrivato.
At rejse koster penge. (viaggiare, som navneord)|___ costa.|viaggiare / il viaggiare|En grundform kan være subjekt: viaggiare, med eller uden il.
Når sandheden skal siges, kan jeg ikke lide det. (dire)|___ la verità, non mi piace.|a dire / per dire|Det faste udtryk er a dire la verità.
Hun fik en bøde for at have parkeret forkert. (parcheggiare)|Ha preso una multa per ___ male.|aver parcheggiato / avere parcheggiato|Årsagen ligger før bøden: per + aver parcheggiato.
Rør ikke! (skilt, toccare)|Non ___!|toccare|På skilte bruges grundformen som ordre: toccare.
Jeg husker, at jeg har set ham før. (vedere)|Ricordo ___ già visto.|di averlo / d'averlo|Samme person: di + avere + participium, med pronomenet hæftet på: di averlo.
Efter at have set huset købte de det. (vedere)|Dopo ___ la casa, la comprarono.|aver visto / avere visto / aver veduto|Dopo kræver grundformen af avere + participium: aver visto.
Efter at have hvilet mig går jeg ud. (riposarsi)|Dopo ___, esco.|essermi riposato / essermi riposata|Refleksivt: essere + mi + participium: essermi riposato.
Han blev fyret for at være kommet for sent. (arrivare)|È stato licenziato per ___ tardi.|essere arrivato / esser arrivato|Arrivare tager essere: essere arrivato.
Det at læse højt hjælper med udtalen. (leggere)|Il ___ ad alta voce aiuta la pronuncia.|leggere|Grundformen kan bruges som et navneord i hankøn: il leggere.`,
  },
  {
    id: 'ordine', title: 'Det er ham, der … : fremhæv det vigtige', sub: 'È lui che, il pane lo compro io',
    short: 'Italiensk kan flytte rundt på leddene for at vise, hvad der er vigtigt. Det, man taler om, rykker frem og gentages med et pronomen: il pane lo compro io.',
    steps: ['Vil du fremhæve, hvem der gør det? Sæt personen sidst: lo faccio io.', 'Vil du begynde med tingen? Flyt den frem, og gentag den med lo, la, li, le, ne eller ci.', 'Vil du udelukke andre? Brug è … che: è Anna che ha ragione.', 'Lad essere rette sig efter personen: sono io che, siamo noi che.'],
    table: `Neutralt|Fremhævet|Dansk
Io pago il conto.|Il conto lo pago io.|Regningen betaler jeg.
Ho letto i giornali.|I giornali li ho letti.|Aviserne har jeg læst.
Parlo di politica.|Di politica non ne parlo.|Politik taler jeg ikke om.
Luca ha telefonato.|È stato Luca a telefonare.|Det var Luca, der ringede.`,
    examples: `Le chiavi le ha Marco.|Nøglerne har Marco.
Sono io che ti ringrazio.|Det er mig, der takker dig.`,
    more: ['È stato lui a + grundform er det almindelige, når det handler om, hvem der gjorde noget.', 'Gentagelsen med pronomen hører til i tale og i levende skrift, men undgås i meget formelle tekster.', 'Man kan også sætte leddet bagefter: lo sai che è tardi? L’hai preso, il pane?', 'Tonen ligger på det, der er nyt, og det står tit sidst på italiensk.'],
    ex: `Brødet køber jeg. (jeg, ikke du)|Il pane ___ compro io.|lo|Tingen er flyttet frem og gentages med pronomenet lo.
Det er mig, der har ret.|___ io che ho ragione.|sono|Essere retter sig efter personen: sono io.
Det var Anna, der ringede.|È stata Anna ___ telefonare.|a|Det var … der: è stata Anna a + grundform.
Brevene har jeg allerede sendt. (spedire)|Le lettere ___ già spedite.|le ho|Tingen gentages med le, og participiet retter sig efter den: le ho.
Det betaler vi! (fremhæv «vi»)|Paghiamo ___!|noi|Den, der fremhæves, står sidst: paghiamo noi.
Om politik taler jeg ikke.|Di politica non ___ parlo.|ne|Di politica gentages med ne.
Til Rom tager jeg hver måned.|A Roma ___ vado ogni mese.|ci|Et sted med a gentages med ci.
Det er jer, der tager fejl. (essere)|___ voi che avete torto.|siete|Essere retter sig efter voi: siete voi.
Har du købt mælken? (mælken sidst)|___ comprato, il latte?|l'hai|Tingen nævnes til sidst og er allerede sat ind som pronomen: l'hai.
Den her film har jeg set to gange. (vedere)|Questo film ___ due volte.|l'ho visto|Film gentages med lo, der bliver til l': l'ho visto.
Pengene har jeg givet til Marco. (dare)|I soldi ___ a Marco.|li ho dati|Står akkusativ først, gentages den med et pronomen: li ho dati.
Det er dig, jeg leder efter. (essere)|___ te che cerco.|è|Det, man fremhæver, står efter è: è te che cerco.
Den kjole køber jeg ikke!|Quel vestito non ___ compro!|lo|Il vestito står først og gentages med lo.
Min søster skriver jeg til hver dag.|A mia sorella ___ scrivo ogni giorno.|le / ci|Dativ står først og gentages med le.`,
  },
  {
    id: 'congiuntivo-avanzato', title: 'Congiuntivo uden for de faste mønstre', sub: 'Che entri! Cerco qualcuno che sappia …',
    short: 'Congiuntivo kan stå alene som et ønske eller en ordre til en tredje person, og den kan vise, at noget søges eller kun er tænkt.',
    steps: ['Ordre eller ønske om en anden: che + congiuntivo: che entri!', 'Søger du noget, du ikke ved, om findes? Congiuntivo: cerco un libro che parli di Palermo.', 'Findes det, og kender du det? Almindelig form: ho un libro che parla di Palermo.', 'Efter l’unico, il solo, il primo og den højeste grad: congiuntivo.'],
    table: `Mønster|Eksempel|Dansk
ønske om nu|Magari fosse qui!|Gid hun var her!
ordre til andre|Che aspettino!|Lad dem vente!
undren|Che sia già partito?|Mon han allerede er rejst?
søgt egenskab|Cerco chi mi aiuti.|Jeg søger en, der kan hjælpe mig.
eneste|È l’unico che mi capisca.|Han er den eneste, der forstår mig.
hvad som helst|Qualunque cosa tu dica …|Hvad du end siger …`,
    examples: `Che Dio ci aiuti!|Gud hjælpe os!
Non c’è nessuno che lo sappia.|Der er ingen, der ved det.`,
    more: ['Et led med che først i sætningen tager congiuntivo, også ved en kendsgerning: che fosse tardi, lo sapevo.', 'Non perché + congiuntivo afviser en grund: non perché sia difficile, ma perché è lungo.', 'Comunque, dovunque, chiunque og qualunque tager congiuntivo.', 'Forskellen mellem che parla og che parli er, om du taler om en bestemt eller en tænkt ting.'],
    ex: `Lad ham komme ind! (entrare)|Che ___!|entri|En ordre om en tredje person: che entri.
Jeg søger en, der taler arabisk. (ukendt, parlare)|Cerco qualcuno che ___ l’arabo.|parli|Personen er kun tænkt, så det er congiuntivo: parli.
Jeg kender en, der taler arabisk. (parlare)|Conosco uno che ___ l’arabo.|parla|Personen findes og er bestemt: almindelig form, parla.
Hun er den eneste, der har forstået det. (capire)|È l’unica che l’___.|abbia capito / ha capito|Efter l’unica står helst congiuntivo: abbia capito. Ha capito høres i tale.
Hvad du end siger, tror jeg dig ikke. (dire)|Qualunque cosa tu ___, non ti credo.|dica|Qualunque tager congiuntivo: dica.
Mon de har glemt det? (dimenticare)|Che l’___?|abbiano dimenticato|Undren om noget, der er sket: che + abbiano dimenticato.
Ikke fordi det er svært, men fordi det er kedeligt. (essere)|Non perché ___ difficile, ma perché è noioso.|sia|En afvist grund får congiuntivo: sia.
Hvor du end tager hen, følger jeg dig. (andare)|Dovunque tu ___, ti seguirò.|vada|Dovunque tager congiuntivo: vada.
Der er ingen, der kan hjælpe os. (potere)|Non c’è nessuno che ___ aiutarci.|possa|Efter en nægtelse findes personen ikke: possa.
At han var rig, vidste alle. (essere)|Che ___ ricco, lo sapevano tutti.|fosse|Et led med che forrest tager congiuntivo: fosse.
Jeg søger et hus, der ligger ved havet. (ukendt, essere)|Cerco una casa che ___ vicino al mare.|sia|Huset er ikke fundet endnu: congiuntivo, sia.
Uanset hvem der spørger, så sig nej. (chiedere)|Chiunque lo ___, di’ di no.|chieda|Chiunque kræver congiuntivo: chieda.
Det er det smukkeste sted, der findes. (esistere)|È il posto più bello che ___.|esista / ci sia|Efter «det mest …» står congiuntivo: esista.
Hvor svært det end er, prøver jeg. (essere)|Per quanto ___ difficile, ci provo.|sia|Per quanto kræver congiuntivo: sia.
Måtte de være lykkelige! (essere)|Che ___ felici!|siano|Et ønske med che tager congiuntivo: siano.
Det var på tide, at du kom! (arrivare)|Era ora che tu ___!|arrivassi|Era ora che kræver congiuntivo imperfetto: arrivassi.`,
  },
  {
    id: 'tempi-narrativi', title: 'Når man fortæller: tidernes finesser', sub: 'presente storico, trapassato remoto, imperfetto',
    short: 'I litteratur og aviser bruges tiderne friere. Presente gør fortiden levende, og imperfetto kan også fortælle en begivenhed: nel 1860 Garibaldi sbarcava a Marsala.',
    steps: ['Presente om fortiden gør fortællingen levende: nel 1492 Colombo parte.', 'Imperfetto om én begivenhed hører til i aviser og biografier: due anni dopo moriva a Parigi.', 'Trapassato remoto (ebbe finito, fu partito) står kun efter appena, quando og dopo che, sammen med passato remoto.', 'Hold den samme hovedtid gennem hele fortællingen.'],
    table: `Tid|Brug|Eksempel
presente storico|levende fortælling|Nel 1943 gli Alleati sbarcano.
imperfetto narrativo|højtidelig afslutning|Nel 1957 moriva a Roma.
passato remoto|rækken af begivenheder|Si alzò, prese il cappello e uscì.
trapassato remoto|lige inden en af dem|Appena ebbe cenato, uscì.
imperfetto|baggrund|Pioveva e faceva freddo.`,
    examples: `Appena fu arrivato, chiese di lei.|Så snart han var kommet, spurgte han efter hende.
Nel 1957 moriva a Roma Tomasi di Lampedusa.|I 1957 døde Tomasi di Lampedusa i Rom.`,
    more: ['Trapassato remoto er sjælden uden for litteratur. I tale bruger man trapassato prossimo eller dopo aver.', 'Futuro kan fortælle om noget, der lå senere i fortiden: nel 1958 uscirà il romanzo (i 1958 skulle romanen udkomme).', 'Imperfetto kan også gøre en bøn høflig: volevo chiederLe una cosa.'],
    ex: `Så snart han havde spist, gik han ud. (mangiare, litterært)|Appena ___, uscì.|ebbe mangiato|Efter appena og sammen med passato remoto: ebbe mangiato.
Da de var gået, lukkede hun døren. (uscire, litterært)|Quando ___, chiuse la porta.|furono usciti / furono uscite|Uscire tager essere, og de = furono usciti.
Han rejste sig, tog hatten og gik. (prendere)|Si alzò, ___ il cappello e uscì.|prese|Rækken af begivenheder holdes i passato remoto: prese.
Det regnede, da hun åbnede døren. (piovere)|___ quando aprì la porta.|pioveva|Baggrunden står i imperfetto: pioveva.
I 1943 går de allierede i land på Sicilien. (sbarcare, presente)|Nel 1943 gli Alleati ___ in Sicilia.|sbarcano|Presente om fortiden gør fortællingen levende: sbarcano.
To år senere døde han i Paris. (morire, højtideligt)|Due anni dopo ___ a Parigi.|moriva / morì|Imperfetto om én begivenhed er typisk i biografier: moriva. Morì er den neutrale form.
Jeg ville spørge Dem om noget. (høfligt, volere)|___ chiederLe una cosa.|volevo / vorrei|Imperfetto gør bønnen mindre direkte: volevo.
Romanen skulle udkomme først året efter. (uscire, futuro)|Il romanzo ___ solo l’anno dopo.|uscirà / sarebbe uscito|I biografier fortæller futuro om det, der kom senere: uscirà.
Efter at han havde læst brevet, græd han. (leggere, litterært)|Dopo che ___ la lettera, pianse.|ebbe letto|Dopo che + passato remoto kræver ebbe letto.
I går købte jeg en bog. (i tale, comprare)|Ieri ___ un libro.|ho comprato / comprai|I almindelig tale er det passato prossimo: ho comprato. På Sicilien hører man også comprai.
Da jeg havde lukket døren, hørte jeg en lyd. (chiudere, litterært)|Dopo che ___ la porta, sentii un rumore.|ebbi chiuso|Trapassato remoto af avere: ebbi chiuso.
Mens han sov, kom tyvene ind. (entrare)|Mentre dormiva, i ladri ___.|entrarono|Begivenheden står i passato remoto: entrarono.
Hver aften fortalte bedstefar en historie. (raccontare)|Ogni sera il nonno ___ una storia.|raccontava|En vane står i imperfetto: raccontava.`,
  },
  {
    id: 'condizionale-cronaca', title: 'Angiveligt: avisernes condizionale', sub: 'sarebbe fuggito, avrebbe detto',
    short: 'I nyheder betyder condizionale, at noget ikke er bekræftet: il ladro sarebbe fuggito (tyven skulle være flygtet).',
    steps: ['Er det bekræftet? Almindelig tid: il ladro è fuggito.', 'Er det et rygte eller en påstand? Condizionale.', 'Om nu: den enkle form: sarebbe a Roma.', 'Om noget, der er sket: sarebbe eller avrebbe + participium.'],
    table: `Bekræftet|Ubekræftet|Dansk
è in Francia|sarebbe in Francia|han skulle være i Frankrig
ha confessato|avrebbe confessato|han skulle have tilstået
sono stati arrestati|sarebbero stati arrestati|de skulle være anholdt
costa due milioni|costerebbe due milioni|det skulle koste to millioner`,
    examples: `Il quadro sarebbe in Svizzera.|Maleriet skulle være i Schweiz.
Secondo i giornali avrebbe mentito.|Ifølge aviserne har han løjet.`,
    more: ['Dansk siger «skulle» eller «angiveligt».', 'Tit står kilden med: secondo la polizia, stando ai testimoni.', 'A quanto pare (efter alt at dømme) og pare che + congiuntivo har samme virkning i tale.', 'I et spørgsmål kan condizionale vise tvivl eller forargelse: e io avrei detto una cosa simile?'],
    ex: `Ifølge politiet skulle tyven være flygtet til Frankrig. (fuggire)|Secondo la polizia, il ladro ___ in Francia.|sarebbe fuggito|Ubekræftet, og fuggire tager essere: sarebbe fuggito.
Ministeren skulle have sagt nej. (dire)|Il ministro ___ di no.|avrebbe detto|Ubekræftet om noget, der er sket: avrebbe detto.
Maleriet skulle være i Schweiz nu. (essere)|Il quadro ___ ora in Svizzera.|sarebbe|Ubekræftet om nu: den enkle form, sarebbe.
Det er bekræftet: tyven er anholdt. (arrestare, passiv)|È confermato: il ladro ___.|è stato arrestato|Nu er det en kendsgerning: almindelig passiv, è stato arrestato.
To personer skulle være såret. (rimanere ferito)|Due persone ___ ferite.|sarebbero rimaste / sarebbero state|Rimanere tager essere, og persone er hunkøn flertal: sarebbero rimaste.
Projektet skulle koste tre millioner. (costare)|Il progetto ___ tre milioni.|costerebbe|Ubekræftet om nu: costerebbe.
Ifølge vidnerne skulle de have set en rød bil. (vedere)|Stando ai testimoni, ___ un’auto rossa.|avrebbero visto|Avrebbero visto: de = avrebbero, og vedere har participiet visto.
Efter alt at dømme er de blevet skilt. (faste ord)|A quanto ___, si sono separati.|pare / sembra|Det faste udtryk er a quanto pare, og det tager almindelig form.
Det lader til, at virksomheden lukker. (chiudere)|Pare che l’azienda ___.|chiuda / chiuderà|Pare che tager congiuntivo: chiuda.
Skibet skulle være sunket om natten. (affondare)|La nave ___ durante la notte.|sarebbe affondata|Et rygte om noget, der er sket: condizionale passato, og nave er hunkøn: sarebbe affondata.
Angiveligt bor skuespilleren i Palermo nu. (vivere)|L’attore ora ___ a Palermo.|vivrebbe / abiterebbe|Et rygte om nu: condizionale, vivrebbe.
De skulle have betalt en million. (pagare)|___ un milione.|avrebbero pagato|Et rygte om noget, der er sket: avrebbero pagato.`,
  },
  {
    id: 'alterati', title: 'Lille, stor og grim: -ino, -one, -accio', sub: 'librino, librone, libraccio',
    short: 'En endelse kan gøre et ord lille, stort, kært eller grimt, hvor dansk bruger et tillægsord: una casetta (et lille hus), un ragazzaccio (en slem dreng).',
    steps: ['Tag den sidste vokal af ordet.', 'Lille eller sødt: -ino, -etto, -ello. Stort: -one. Grimt eller dårligt: -accio.', 'Ord på -one er som regel hankøn, også når grundordet er hunkøn: la porta → il portone.', 'Tjek i en ordbog: nogle af ordene har fået deres egen betydning.'],
    table: `Endelse|Betydning|Eksempel
-ino, -ina|lille, kær|gattino (killing)
-etto, -etta|lille, pæn|casetta (lille hus)
-ello, -ella|lille|alberello (lille træ)
-one|stor|librone (stor, tyk bog)
-accio, -accia|grim, dårlig|tempaccio (møgvejr)
-uccio, -uccia|lille, ynkelig eller kær|boccuccia (lille mund)`,
    examples: `Che tempaccio!|Sikke et møgvejr!
Un attimino, per favore.|Et lille øjeblik.`,
    more: ['Egne betydninger: il rossetto (læbestift), il telefonino (mobil), il cavalletto (staffeli), la stazioncina er derimod bare en lille station.', 'Falske venner: il mattone er en mursten, ikke en stor mattina, og il tacchino er en kalkun, ikke en lille tacco.', 'Tillægsord og adverbier kan også få dem: bellino, benino, benone.', 'Parolaccia er et bandeord, og figuraccia er en pinlig situation.'],
    ex: `Sikke et møgvejr! (tempo)|Che ___!|tempaccio|-accio gør ordet grimt: tempaccio.
En lille kat, en killing. (gatto)|Un ___.|gattino / gattina|-ino gør ordet lille og kært: gattino.
En stor, tyk bog. (libro)|Un ___.|librone|-one gør ordet stort: librone.
De bor i et lille, pænt hus. (casa)|Abitano in una ___.|casetta / casina|-etta betyder lille og pæn: casetta.
Sig ikke bandeord! (parola)|Non dire ___!|parolacce|Parolaccia er et grimt ord. I flertal: parolacce.
Hoveddøren til opgangen er åben. (porta)|Il ___ è aperto.|portone|Portone er en stor dør og har fået sin egen betydning. Det er hankøn.
Jeg har lavet en pinlig fejl foran alle. (figura)|Ho fatto una ___ davanti a tutti.|figuraccia|Fare una brutta figura eller una figuraccia er at gøre sig selv til grin.
Et lille træ foran huset. (albero)|Un ___ davanti alla casa.|alberello / alberino|Albero får -ello: alberello.
Et lille bord i baren. (tavolo)|Un ___ al bar.|tavolino|Tavolino er det normale ord for et cafébord.
Hun købte en læbestift. (rosso)|Ha comprato un ___.|rossetto|Rossetto har fået sin egen betydning: «læbestift».
Et stort hus. (casa)|Una ___.|casona|-one gør ordet større, og i hunkøn er det -ona: casona.
En lille smule. (poco)|Aspetta un ___!|pochino / attimino|-ino gør ordet mindre: pochino.
Et stort kys. (bacio)|Un ___ a tutti!|bacione|-one gør ordet større: bacione. Bruges sidst i beskeder.
En slem dreng. (ragazzo)|È un ___.|ragazzaccio|-accio gør ordet negativt: ragazzaccio.
De bor i en lille bjerglandsby. (paese)|Vivono in un ___ di montagna.|paesino / paesello|-ino gør ordet mindre: paesino.`,
  },
  {
    id: 'connettivi-formali', title: 'Bindeord i gode tekster', sub: 'pertanto, tuttavia, qualora, bensì …',
    short: 'I skrift bruger italiensk andre bindeord end i tale: «men» bliver til tuttavia, og «derfor» til pertanto. De gør en tekst klar og formel.',
    steps: ['Find ud af, hvad der binder: følge, modsætning, tilføjelse, betingelse eller præcisering.', 'Vælg ordet, der passer til teksten. I en sms siger man ma og quindi.', 'Tjek, om det kræver congiuntivo: qualora og purché gør, tuttavia gør ikke.'],
    table: `Hverdag|Formelt|Dansk
ma, però|tuttavia, eppure|dog, alligevel
quindi|pertanto, di conseguenza|derfor, følgelig
e anche|inoltre, nonché|desuden, samt
se|qualora (+ congiuntivo)|hvis, såfremt
non … ma|non … bensì|ikke … men derimod
cioè|ovvero, vale a dire|det vil sige
perché|poiché, in quanto|eftersom, idet
mentre|laddove, mentre|hvorimod`,
    examples: `Il testo è breve; tuttavia è chiaro.|Teksten er kort, men alligevel klar.
Qualora servisse aiuto, chiamateci.|Skulle I få brug for hjælp, så ring til os.`,
    more: ['Ovvero betyder «det vil sige» i fagsprog, men kan i jura også betyde «eller».', 'Eppure (og dog) viser overraskelse og bruges også i tale.', 'Bensì kommer kun efter en nægtelse.', 'Anzi retter det, man lige har sagt: non è brutto, anzi!'],
    ex: `Det er sent. Alligevel fortsætter vi. (formelt)|È tardi; ___ proseguiamo.|tuttavia / ciononostante / nondimeno / eppure|Modsætning i formel stil: tuttavia.
Fristen er udløbet. Derfor kan vi ikke tage imod ansøgningen. (formelt)|Il termine è scaduto; ___ non possiamo accettare la domanda.|pertanto / di conseguenza / dunque / perciò|Følge i formel stil: pertanto.
Det er ikke en roman, men derimod et digt.|Non è un romanzo, ___ una poesia.|bensì / ma|Efter en nægtelse: bensì, «men derimod».
Såfremt De ikke kan komme, bedes De give besked. (potere)|Qualora non ___ venire, La preghiamo di avvisarci.|potesse / possa|Qualora kræver congiuntivo: potesse, eller possa.
Desuden vil vi gerne takke alle. (formelt)|___ desideriamo ringraziare tutti.|inoltre|En tilføjelse: inoltre.
Det er ikke grimt, tværtimod!|Non è brutto, ___!|anzi / al contrario|Anzi retter og forstærker det, man lige har sagt.
Hun sagde ja. Og dog virkede hun i tvivl.|Ha detto di sì, ___ sembrava in dubbio.|eppure|Overraskende modsætning: eppure.
Eftersom loven er ændret, skal De søge igen. (formelt)|___ la legge è cambiata, deve ripresentare la domanda.|poiché / giacché / siccome / dato che|En grund først i sætningen i formel stil: poiché.
Forfatteren samt oversætteren var til stede. (formelt)|Era presente l’autore, ___ il traduttore.|nonché|«Samt» er nonché.
Det sker i weekenden, det vil sige lørdag og søndag.|Avviene nel fine settimana, ___ sabato e domenica.|cioè / ovvero / vale a dire / ossia|En præcisering: cioè, eller mere formelt ovvero.
Skønt resultaterne er gode, er der stadig tvivl.|___ i risultati siano buoni, restano dei dubbi.|benché / sebbene / nonostante / malgrado|Siano er congiuntivo, så det er et ord som benché.
Hvad angår prisen, er vi enige.|Per ___ riguarda il prezzo, siamo d’accordo.|quanto / quel che|«Hvad angår» er per quanto riguarda.
Med andre ord: vi må begynde forfra.|In altre ___, dobbiamo ricominciare.|parole|«Med andre ord» er in altre parole.
På den ene side er det dyrt, på den anden side er det godt.|Da un ___ è caro, dall’altro è buono.|lato / canto|«På den ene side» er da un lato, og «på den anden» er dall’altro.`,
  },
  {
    id: 'nominalizzazione', title: 'Fra verbum til navneord', sub: 'arrivare → l’arrivo, decidere → la decisione',
    short: 'Skriftsprog pakker tit en handling i et navneord: «de besluttede» bliver til la decisione. Endelsen siger, hvilket køn ordet har.',
    steps: ['Find verbets navneord. Lær de to sammen.', '-zione, -sione og -tura er hunkøn. -mento og -aggio er hankøn.', 'Det, der før var subjekt eller akkusativ, kommer til at stå med di: l’apertura del museo.', 'Brug et let verbum til: prendere una decisione, fare una scelta.'],
    table: `Verbum|Navneord|Dansk
aprire|l’apertura|åbningen
chiudere|la chiusura|lukningen
cambiare|il cambiamento|forandringen
partire|la partenza|afgangen
scegliere|la scelta|valget
crescere|la crescita|væksten
perdere|la perdita|tabet
scoprire|la scoperta|opdagelsen`,
    examples: `La chiusura della scuola ha sorpreso tutti.|Lukningen af skolen overraskede alle.
Dopo la partenza di Anna …|Efter Annas afrejse …`,
    more: ['Tillægsord bliver også til navneord: bello → la bellezza, libero → la libertà, triste → la tristezza.', 'For mange navneord gør en tekst tung. I en mail til en ven siger man det med verber.', 'Faste par: prendere una decisione, avere intenzione di, mettere a disposizione, dare inizio a.'],
    ex: `Museet åbnede i maj. → Museets åbning var i maj. (aprire)|L’___ del museo è avvenuta a maggio.|apertura|Aprire → l’apertura, hunkøn.
Vi har taget en beslutning. (decidere)|Abbiamo preso una ___.|decisione|Decidere → la decisione. Man «tager» den med prendere.
Toget ankommer kl. 8. → Togets ankomst er kl. 8. (arrivare)|L’___ del treno è alle otto.|arrivo|Arrivare → l’arrivo, hankøn.
Det er et svært valg. (scegliere)|È una ___ difficile.|scelta|Scegliere → la scelta.
Byen har ændret sig. Forandringen er tydelig. (cambiare)|Il ___ è evidente.|cambiamento|-mento giver hankøn: il cambiamento.
Byens skønhed overrasker alle. (bello)|La ___ della città sorprende tutti.|bellezza|Tillægsordet bello → la bellezza.
Opdagelsen af Amerika. (scoprire)|La ___ dell’America.|scoperta|Scoprire → la scoperta.
Væksten er langsom i år. (crescere)|Quest’anno la ___ è lenta.|crescita|Crescere → la crescita.
Jeg har ikke til hensigt at give op. (intendere)|Non ho ___ di arrendermi.|intenzione|Intendere → l’intenzione, og udtrykket er avere intenzione di.
Ytringsfriheden er vigtig. (libero)|La ___ di espressione è importante.|libertà|Libero → la libertà, med accent.
De afgik klokken syv. → Afgangen er klokken syv. (partire)|La ___ è alle sette.|partenza|Partire giver la partenza.
Han blev født i maj. → Fødslen var i maj. (nascere)|La ___ avvenne a maggio.|nascita|Nascere giver la nascita.
Tabet af jobbet var hårdt. (perdere)|La ___ del lavoro è stata dura.|perdita|Perdere giver la perdita.
Læsningen af romanen tog en uge. (leggere)|La ___ del romanzo è durata una settimana.|lettura|Leggere giver la lettura.
Hjemkomsten var svær. (tornare)|Il ___ è stato difficile.|ritorno|Tornare giver il ritorno.
Bygningen af broen (arbejdet) er stoppet. (costruire)|La ___ del ponte è ferma.|costruzione|Costruire giver la costruzione.`,
  },
  {
    id: 'verbi-idiomatici', title: 'Prendersela, cavarsela, smetterla', sub: 'Verber, hvor la ikke betyder noget',
    short: 'I mange udtryk henviser la ikke til noget bestemt. Hele udtrykket har sin egen betydning: non prendertela! (tag det ikke så tungt).',
    steps: ['Lær betydningen af hele udtrykket.', 'Bøj den første del efter personen: me la prendo, te la prendi.', 'La ændrer sig aldrig.', 'I passato prossimo ender participiet på -a: me la sono presa, ce l’ho fatta.'],
    table: `Udtryk|Dansk
prendersela (con)|blive fornærmet (på)
cavarsela|klare sig
smetterla|holde op
farla finita|gøre en ende på det
tirarsela|føre sig frem, være vigtig
sentirsela di|have mod på, føle sig i stand til
passarsela bene|have det godt
fregarsene|være ligeglad (groft)
godersela|nyde det`,
    examples: `Non te la prendere!|Tag det ikke så tungt!
Me la cavo.|Jeg klarer mig.
Smettila!|Hold op!`,
    more: ['Fregarsene er temmelig groft. Den pæne udgave er non importa eller non mi interessa.', 'Me la sono cavata: participiet retter sig efter la.', 'Bydeformen: smettila!, goditela!, non prendertela!', 'Sentirsela bruges mest med non: non me la sento (det har jeg ikke mod på).'],
    ex: `Hold op! (til en ven, smetterla)|___!|smettila|Bydeformen smetti + la = smettila.
Jeg klarer mig på italiensk. (cavarsela)|___ in italiano.|me la cavo|Første del følger personen: me la cavo.
Tag det ikke så tungt! (til en ven, prendersela)|Non ___!|prendertela / te la prendere|Non + grundform til én: non prendertela. Non te la prendere er lige så godt.
Hun blev fornærmet på mig. (prendersela)|___ con me.|se l'è presa|Essere bruges, og participiet ender på -a: se l'è presa.
Jeg har ikke mod på at køre i Palermo. (sentirsela)|Non ___ di guidare a Palermo.|me la sento|Sentirsela di, og jeg = me la sento.
Hvordan går det med dig? (passarsela)|Come ___?|te la passi|Passarsela er «have det», og du = te la passi.
Han fører sig frem. (tirarsela)|___ troppo.|se la tira|Tirarsela, og han = se la tira.
Vi klarede os godt. (cavarsela)|___ bene.|ce la siamo cavata|Ce la siamo cavata: vi = ce la siamo, og participiet følger la: cavata.
Nyd ferien! (til en ven, godersi)|___ le vacanze!|goditi|Her nævnes det, man nyder, så der er intet la: goditi le vacanze.
De lader det altid gå ud over mig. (prendersela)|___ sempre con me.|se la prendono|De = se la prendono. Prendersela con qualcuno er at lade det gå ud over nogen.
I klarer jer fint! (cavarsela)|___ benissimo!|ve la cavate|I = ve la cavate.
Hun har ikke mod på at løbe en risiko. (sentirsela)|Non ___ di rischiare.|se la sente|Hun = se la sente.
Jeg kan ikke klare det længere! (farcela)|Non ___ più!|ce la faccio|Jeg = ce la faccio.
De holder op med at klage. (smetterla)|___ di lamentarsi.|la smettono|Her er la fast og står foran verbet: la smettono.
Hun har noget imod mig. (avercela)|___ con me.|ce l'ha|Avercela con qualcuno er at være sur på nogen: ce l'ha con me.`,
  },
  {
    id: 'segnali-discorsivi', title: 'De små ord, der gør det italiensk', sub: 'insomma, magari, mica, anzi, pure',
    short: 'Ord som magari, mica og insomma betyder ikke så meget i sig selv, men de viser holdning. Det er dem, der får dig til at lyde som en italiener.',
    steps: ['Lyt efter, hvad de gør i samtalen: tøver, retter, runder af eller dæmper.', 'Lær dem i hele sætninger.', 'Brug dem i tale og i beskeder, men kun sjældent i formelle tekster.'],
    table: `Ord|Hvad det gør|Eksempel
insomma|runder af, eller «så som så»|Insomma, non viene.
magari|måske, eller «gid det var så vel»|Magari domani.
mica|forstærker «ikke»|Non sono mica matto!
anzi|retter: «eller rettere»|Vengo lunedì, anzi martedì.
pure|«bare», giver lov|Entri pure!
appunto|«netop»|Appunto, te l’avevo detto.
figurati|«det var så lidt», «tænk engang»|– Disturbo? – Figurati!
tanto|«alligevel»|Lascia, tanto è tardi.
cioè|«det vil sige», fyldord|Cioè, non proprio.`,
    examples: `Entri pure!|Kom bare indenfor!
– Sei ricco? – Magari!|– Er du rig? – Gid jeg var!`,
    more: ['Come va? – Insomma … betyder «tja, så som så».', 'Dai kan være opmuntring (kom nu!), vantro (næ, det mener du ikke!) og irritation (hold nu op!).', 'Boh! betyder «aner det ikke» og er meget uformelt.', 'Mica kan også stå alene først: mica male! (slet ikke dårligt).'],
    ex: `– Er du millionær? – Gid jeg var!|– Sei milionario? – ___!|magari|Magari som svar betyder «gid det var så vel».
Kom bare indenfor! (til en, man siger De til)|Entri ___!|pure|Pure efter en bydeform giver lov: «bare».
Jeg er altså ikke skør! (forstærk «ikke»)|Non sono ___ matto!|mica|Mica forstærker nægtelsen.
Vi ses på mandag, eller rettere på tirsdag.|Ci vediamo lunedì, ___ martedì.|anzi|Anzi retter det, man lige har sagt.
– Hvordan går det? – Tja, så som så.|– Come va? – ___.|insomma / così così|Insomma alene er et lunkent svar.
– Tak for hjælpen! – Det var så lidt!|– Grazie dell’aiuto! – ___!|figurati / si figuri / di niente / prego|Figurati er et venligt «det var så lidt».
– Han er forsinket. – Netop, det sagde jeg jo!|– È in ritardo. – ___, te l’avevo detto!|appunto|Appunto bekræfter: «netop».
Lad være med at løbe, toget er alligevel kørt.|Non correre, ___ il treno è già partito.|tanto|Tanto viser, at det ikke gør nogen forskel: «alligevel».
Slet ikke dårligt!|___ male!|mica / niente|Mica male er en underdrevet ros.
Kom nu, vi kommer for sent! (til en ven)|___, siamo in ritardo!|dai / forza|Dai opmuntrer og skynder på.`,
  },
  {
    id: 'reggenze', title: 'Verber og tillægsord med fast præposition', sub: 'accorgersi di, tenere a, contare su',
    short: 'Mange verber og tillægsord har deres egen præposition, og den passer sjældent med den danske. De skal læres sammen med ordet.',
    steps: ['Lær ordet med præposition: dipendere da.', 'Træk den sammen med artiklen: dal tempo.', 'Kommer der et helt led bagefter, bruger du ne ved di og ci ved a, su og in: me ne accorgo, ci tengo.'],
    table: `Udtryk|Dansk
accorgersi di|lægge mærke til
fidarsi di|stole på
vergognarsi di|skamme sig over
rinunciare a|give afkald på
tenere a|lægge vægt på, holde af
abituarsi a|vænne sig til
contare su|regne med
insistere su|insistere på
consistere in|bestå i
dipendere da|afhænge af
fiero di, capace di|stolt af, i stand til
adatto a, contrario a|egnet til, imod`,
    examples: `Mi fido di te.|Jeg stoler på dig.
Ci tengo molto.|Det betyder meget for mig.`,
    more: ['Pensare a er at tænke på, og pensare di er at mene om eller have planer om.', 'Partecipare a (deltage i), assistere a (overvære), appartenere a (tilhøre).', 'Nogle danske præpositioner forsvinder: ascoltare la musica (lytte til), aspettare l’autobus (vente på), cercare casa (lede efter).', 'Tra og fra kommer sjældent efter den slags verber, fx scegliere tra (vælge mellem) og distinguere tra (skelne mellem).'],
    ex: `Jeg stoler på dig.|Mi fido ___ te.|di|Fidarsi tager di. Dansk siger «på».
Jeg har vænnet mig til varmen.|Mi sono abituato ___ caldo.|al|Abituarsi a, og a + il = al.
Vi regner med jeres hjælp.|Contiamo ___ vostro aiuto.|sul|Contare su, og su + il = sul.
Det afhænger af prisen.|Dipende ___ prezzo.|dal|Dipendere da, og da + il = dal.
Jeg har ikke lagt mærke til noget.|Non mi sono accorto ___ niente.|di|Accorgersi tager di.
Hun er stolt af sine børn.|È fiera ___ suoi figli.|dei|Fiero di, og di + i = dei.
Problemet består i manglen på penge.|Il problema consiste ___ mancanza di soldi.|nella|Consistere in, og in + la = nella.
Det betyder meget for mig. (tenere a)|___ tengo molto.|ci|Tenere a: det, der følger a, bliver til ci.
Jeg måtte give afkald på rejsen.|Ho dovuto rinunciare ___ viaggio.|al|Rinunciare a, og a + il = al.
Lad os lytte til musikken. (ascoltare)|Ascoltiamo ___ musica.|la|Ascoltare har ingen præposition, selv om dansk siger «til»: la musica.
Hvad synes du om filmen?|Che cosa pensi ___ film?|del|At mene om er pensare di, og di + il = del. Pensare a er at have i tankerne.
Festivalen tiltrækker mange, og mange deltager i den. (partecipare)|Molti ___ partecipano.|vi / ci|Partecipare a: a-leddet bliver til ci, eller vi i formel stil.
Hun er god til at synge.|È brava ___ cantare.|a|Bravo a + grundform: brava a cantare.
Jeg er vant til larmen. (il rumore)|Sono abituato ___ rumore.|al|Abituato a: a + il = al.
Det hænger sammen med vejret. (il tempo)|È legato ___ tempo.|al|Legato a: a + il = al.
De klager over maden. (il cibo)|Si lamentano ___ cibo.|del|Lamentarsi di: di + il = del.
Vi er rige på idéer.|Siamo ricchi ___ idee.|di|Ricco di: rig på.
Jeg forbereder mig på eksamen. (l’esame)|Mi preparo ___ esame.|all' / per l'|Prepararsi a: a + l’ = all'.
Hun giftede sig med en italiener.|Si è sposata ___ un italiano.|con|Sposarsi con: gifte sig med.
Han har forelsket sig i byen. (la città)|Si è innamorato ___ città.|della|Innamorarsi di: di + la = della.
Det ligner ikke dig. (somigliare)|Non somiglia ___ te.|a|Somigliare a: ligne nogen, dativ.
Jeg tvivler på hans ord. (le sue parole)|Dubito ___ sue parole.|delle|Dubitare di: di + le = delle.`,
  },
  {
    id: 'registro', title: 'Det rigtige tonefald: fra snak til skrift', sub: 'roba, cosa, questione',
    short: 'Samme ting kan siges afslappet, neutralt eller formelt. Til en ven siger du «non ho capito un tubo» (jeg fattede ikke en brik), i en mail «non mi è chiaro» (det står mig ikke klart).',
    steps: ['Hvem taler du til? Ven, fremmed eller myndighed?', 'Vælg ét niveau, og hold det hele vejen igennem.', 'På skrift: undgå fare, dire, cosa og roba. Find et mere præcist ord.', 'Til folk, du er De’s med: brug Lei, condizionale og per cortesia.'],
    table: `I tale|Neutralt|Formelt
i soldi|il denaro|la somma
fare casa|costruire|edificare
dire di sì|accettare|acconsentire
chiedere|domandare|richiedere
dopo|in seguito|successivamente
anche|inoltre|altresì`,
    examples: `Mi dispiace, non posso.|Jeg er ked af det, jeg kan ikke. (neutralt)
Sono spiacente di non poter partecipare.|Jeg beklager, at jeg ikke kan deltage. (formelt)`,
    more: ['Roba er «sager, ting» i daglig tale: che roba è? Skriv det ikke i en formel mail.', 'Korte verber bliver tit til mere præcise: fare una foto → scattare una foto, fare un errore → commettere un errore.', 'For meget kontorsprog gør teksten tung. Klart sprog er også godt sprog.'],
    ex: `Jeg har begået en fejl. (i stedet for fare)|Ho ___ un errore.|commesso|«Fare un errore» bliver mere præcist til commettere: commesso.
Hun har taget et billede. (i stedet for fare)|Ha ___ una foto.|scattato|«Fare una foto» bliver mere præcist til scattare: scattato.
Professoren har holdt en tale. (i stedet for fatto)|Il professore ha ___ un discorso.|tenuto / pronunciato|«Fare un discorso» bliver mere præcist til tenere: tenuto.
Vi beklager ulejligheden. (formelt)|Siamo ___ per il disagio.|spiacenti|Den formelle udgave af «mi dispiace» er sono spiacente, i flertal spiacenti.
Jeg ville være Dem taknemmelig for et svar. (formelt)|Le ___ grato per una risposta.|sarei|Condizionale gør det høfligt: Le sarei grato.
Vær så venlig at sætte Dem. (formelt)|Prego, si ___.|accomodi|Høflig bydeform: si accomodi.
Hun har skrevet romanen færdig på et år. (i stedet for finire, «afslutte»)|Ha ___ il romanzo in un anno.|terminato / concluso / ultimato|En mere formel udgave af finire er terminare: terminato.
Pengene slår ikke til. (neutralt i stedet for i soldi)|Il ___ non basta.|denaro|«I soldi» hører til i tale. Neutralt: il denaro.
Mødet blev holdt derefter. (formelt i stedet for dopo)|La riunione si è svolta ___.|successivamente / in seguito|«Dopo» bliver formelt til successivamente.
Skolen spiller en vigtig rolle. (i stedet for fare)|La scuola ___ un ruolo importante.|svolge / ricopre / riveste / gioca|Det faste udtryk er svolgere un ruolo: svolge.`,
  },
  {
    id: 'siciliano-regionale', title: 'Italiensk på Sicilien', sub: 'Det, du hører i Palermo',
    short: 'De fleste på Sicilien taler italiensk med egne vendinger. Du behøver ikke selv bruge dem, men det er rart at kende dem, når du hører dem.',
    steps: ['Forvent passato remoto om noget, der lige er sket: lo vidi stamattina.', 'Verbet står tit sidst: siciliano sono (jeg er sicilianer).', 'Nogle verber får en genstand: scendi la spesa, sali la valigia.', 'Brug selv almindeligt italiensk. Alle forstår det.'],
    table: `På Sicilien|Almindeligt italiensk|Dansk
Lo vidi stamattina.|L’ho visto stamattina.|Jeg så ham i morges.
Scendi la valigia!|Porta giù la valigia!|Tag kufferten ned!
Siciliano sono.|Sono siciliano.|Jeg er sicilianer.
Che fa, usciamo?|Allora, usciamo?|Nå, skal vi gå ud?`,
    examples: `Lo mangiai ora ora.|Jeg har lige spist det. (på Sicilien)
L’ho appena mangiato.|Jeg har lige spist det. (almindeligt)`,
    more: ['Siciliansk er et sprog for sig med egen ordskat. Mange ord har rødder i arabisk, græsk, spansk og fransk.', 'Vendinger som «scendi la valigia» regnes for forkerte på skrift.', 'Der er forskel fra by til by. Det, du hører i Palermo, er ikke altid det samme i Catania.'],
    ex: `Sig det på almindeligt italiensk: «Lo vidi stamattina.» (vedere)|___ stamattina.|l'ho visto|Om noget, der skete i dag, er det almindelige passato prossimo: l'ho visto.
Sig det på almindeligt italiensk: «Mangiai troppo oggi.» (mangiare)|Oggi ___ troppo.|ho mangiato|Om i dag er det almindelige passato prossimo: ho mangiato.
Sig det på almindeligt italiensk: «Scendi la valigia!» (portare giù)|___ giù la valigia!|porta|Scendere tager ikke akkusativ om en ting. Brug portare giù: porta.
Sig det på almindeligt italiensk: «Stanco sono.» (essere)|___ stanco.|sono|I almindeligt italiensk står verbet før tillægsordet: sono stanco.
Sig det på almindeligt italiensk: «Arrivò ora il treno.» (arrivare)|Il treno ___ adesso.|è arrivato|Om lige nu er det almindelige passato prossimo: è arrivato.
Sig det på almindeligt italiensk: «Sali la spesa!» (portare su)|___ su la spesa!|porta|Salire tager ikke akkusativ om en ting, man bærer. Brug portare su: porta.
Sig det på almindeligt italiensk: «Bella è questa città.» (essere)|Questa città ___ bella.|è|I almindeligt italiensk står subjektet først, derefter verbet: è.
Sig det på almindeligt italiensk: «Ti telefonai un’ora fa.» (telefonare)|___ un’ora fa.|ti ho telefonato|For en time siden er i dag, så det almindelige er passato prossimo: ti ho telefonato.`,
  },
  {
    id: 'paragoni-ipotetici', title: 'Jo mere, desto bedre', sub: 'più … più, tanto … quanto, come se',
    short: 'Her er de store sammenligninger: più leggo, più capisco (jo mere jeg læser, desto mere forstår jeg).',
    steps: ['Jo … desto: più … più eller meno … meno, uden «desto».', 'Lige så … som: tanto … quanto eller così … come.', 'Som om: come se + congiuntivo imperfetto eller trapassato.', 'Mere end man tror: più di quanto + congiuntivo.'],
    table: `Dansk|Italiensk
jo mere … desto mere|più … più
jo mindre … desto bedre|meno … meglio
lige så … som|tanto … quanto
som om|come se + congiuntivo
mere … end man tror|più … di quanto si pensi
hellere … end|piuttosto che`,
    examples: `Più studio, più mi piace.|Jo mere jeg læser, desto bedre kan jeg lide det.
È più difficile di quanto pensassi.|Det er sværere, end jeg troede.`,
    more: ['Tanto quanto bøjes, når det handler om antal: tanti libri quanti film.', 'Piuttosto che betyder «hellere end». Mange bruger det som «eller», men det regnes for forkert.', 'Sempre più er «mere og mere»: sempre più caro.'],
    ex: `Jo mere jeg øver mig, desto bedre taler jeg.|___ mi esercito, meglio parlo.|più|Jo … desto er più … meglio, uden et ord for «desto»: più.
Jo mindre man sover, desto mere spiser man.|___ si dorme, più si mangia.|meno|«Jo mindre» er meno.
Huset er lige så gammelt som smukt.|La casa è tanto antica ___ bella.|quanto|Tanto hører sammen med quanto.
Det er sværere, end jeg troede. (pensare)|È più difficile di quanto ___.|pensassi / credessi / pensavo|Di quanto tager helst congiuntivo: pensassi.
Han taler, som om han var chefen. (essere)|Parla come se ___ il capo.|fosse|Come se kræver congiuntivo imperfetto: fosse.
Hun så på mig, som om hun ikke havde forstået. (capire)|Mi guardò come se non ___.|avesse capito|Det skete før, så det er congiuntivo trapassato: avesse capito.
Livet bliver dyrere og dyrere.|La vita è ___ più cara.|sempre|«Dyrere og dyrere» er sempre più cara: sempre.
Hellere end at vente går jeg til fods.|___ che aspettare, vado a piedi.|piuttosto|«Hellere end» er piuttosto che: piuttosto.
Der er lige så mange kvinder som mænd.|Ci sono tante donne ___ uomini.|quanti|Quanto retter sig efter uomini, hankøn flertal: quanti.
Det er mindre dyrt, end man tror. (pensare)|È meno caro di quanto si ___.|pensi / creda|Di quanto tager congiuntivo: pensi.`,
  },
])
