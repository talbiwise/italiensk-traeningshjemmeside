import { topics } from './types'

export const B1 = topics('B1', [
  {
    id: 'trapassato', title: 'Før fortiden: trapassato prossimo', sub: 'avevo mangiato, ero arrivato',
    short: 'Tiden svarer til dansk «havde spist» og «var kommet». Den bruges om det, der skete før noget andet i fortiden.',
    steps: ['Find de to begivenheder. Hvilken skete først?', 'Den første får imperfetto af avere eller essere + participium: avevo visto, ero uscito.', 'Vælg avere eller essere efter samme regel som i passato prossimo.', 'Med essere retter participiet sig efter den, der gør det: erano partite.'],
    table: `Person|mangiare|partire
io|avevo mangiato|ero partito/a
tu|avevi mangiato|eri partito/a
lui, lei|aveva mangiato|era partito/a
noi|avevamo mangiato|eravamo partiti/e
voi|avevate mangiato|eravate partiti/e
loro|avevano mangiato|erano partiti/e`,
    examples: `Quando sono arrivato, avevano già cenato.|Da jeg kom, havde de allerede spist.
Era partita prima di noi.|Hun var rejst før os.`,
    more: ['Già (allerede), non ancora (ikke endnu) og mai (aldrig) står mellem hjælpeverbum og participium.', 'Tiden står tit sammen med perché, når man forklarer, hvad der gik forud: ero stanco perché avevo lavorato.', 'I hverdagstale bruger dansk somme tider «har», hvor italiensk kræver «havde».'],
    ex: `Da vi kom til stationen, var toget kørt. (partire)|Quando siamo arrivati alla stazione, il treno ___.|era partito|Toget kørte først, og partire tager essere: era partito.
Jeg var mæt, fordi jeg havde spist for meget. (mangiare)|Ero sazio perché ___ troppo.|avevo mangiato|Spisningen kom først, og mangiare tager avere: avevo mangiato.
Hun havde aldrig set havet. (vedere)|Non ___ il mare.|aveva mai visto|Mai står mellem hjælpeverbum og participium: non aveva mai visto.
De havde allerede købt billetterne. (comprare)|___ i biglietti.|avevano già comprato / avevano comprato già|Comprare tager avere, og già står helst midt imellem: avevano già comprato.
Anna var gået ud, da jeg ringede. (uscire)|Anna ___ quando ho chiamato.|era uscita|Uscire tager essere, og Anna er hunkøn: era uscita.
Vi var trætte, fordi vi havde rejst hele natten. (viaggiare)|Eravamo stanchi perché ___ tutta la notte.|avevamo viaggiato|Viaggiare tager avere, selv om det er bevægelse: avevamo viaggiato.
Jeg fandt pungen, som jeg havde mistet. (perdere)|Ho trovato il portafoglio che ___.|avevo perso / avevo perduto|Jeg mistede den først: avevo perso. Perduto findes også.
Pigerne var allerede taget hjem. (tornare)|Le ragazze ___ a casa.|erano già tornate / erano tornate già|Tornare tager essere, og pigerne er hunkøn flertal: erano già tornate.
Havde du nogensinde været i Palermo før? (essere)|___ a Palermo prima?|eri mai stato / eri mai stata|Essere danner tiden med essere, og mai står midt imellem: eri mai stato, eller stata til en kvinde.
Han sagde, at han havde glemt nøglerne. (dimenticare)|Ha detto che ___ le chiavi.|aveva dimenticato|Han glemte dem, før han sagde det: aveva dimenticato.
Jeg havde allerede spist. (mangiare)|___ già mangiato.|avevo|Mangiare tager avere. Jeg havde = avevo.
Du havde sovet dårligt. (dormire)|___ male.|avevi dormito|Dormire tager avere: avevi dormito.
Ved midnat var filmen ikke begyndt endnu. (cominciare)|A mezzanotte il film non ___ ancora.|era cominciato|Når en film begynder af sig selv, tager cominciare essere: era cominciato.
Havde I allerede bestilt? (ordinare)|___ già ordinato?|avevate|Ordinare tager avere. I havde = avevate.
Vi var ankommet aftenen før. (arrivare)|___ la sera prima.|eravamo arrivati / eravamo arrivate|Arrivare tager essere: eravamo arrivati.
De havde ikke forstået noget. (capire)|Non ___ niente.|avevano capito|Capire tager avere: avevano capito.
Jeg var stået tidligt op. (alzarsi)|Mi ___ presto.|ero alzato / ero alzata|Refleksive verber tager essere: mi ero alzato.
I var kommet med bus. (venire)|___ in autobus.|eravate venuti / eravate venute|Venire tager essere: eravate venuti.`,
  },
  {
    id: 'cui', title: 'Som jeg taler med: cui', sub: 'con cui, di cui, a cui, in cui',
    short: 'Skal der en præposition til, kan che ikke bruges. Så hedder det cui, og præpositionen står altid foran: la persona con cui parlo.',
    steps: ['Sig den lille sætning for sig selv: parlo con una persona.', 'Hvilken præposition bruger verbet? Her con.', 'Sæt præpositionen foran cui: con cui.', 'Er der ingen præposition, er det che.'],
    table: `Verbum|Sammen med cui|Dansk
parlare di|il libro di cui parlo|bogen, jeg taler om
abitare in|la casa in cui abito|huset, jeg bor i
pensare a|la ragazza a cui penso|pigen, jeg tænker på
venire da|il paese da cui vengo|landet, jeg kommer fra
uscire con|gli amici con cui esco|vennerne, jeg går ud med`,
    examples: `La casa in cui abito è vecchia.|Huset, jeg bor i, er gammelt.
Ecco il libro di cui parlavo.|Her er bogen, jeg talte om.`,
    more: ['På dansk ender præpositionen tit sidst. Det kan den aldrig på italiensk.', 'Om et sted kan man også sige dove: la casa dove abito.', 'Il quale, la quale, i quali, le quali kan bruges i stedet for cui: la persona con la quale parlo. Det er lidt mere formelt.', 'A cui kan også stå som bare cui: la persona cui ho scritto (formelt).', '«Grunden til at» hedder il motivo per cui.'],
    ex: `Det er vennen, jeg rejste med.|È l’amico ___ ho viaggiato.|con cui / con il quale / col quale|Man rejser con qualcuno, så det bliver con cui.
Filmen, vi talte om, er fra 1988.|Il film ___ parlavamo è del 1988.|di cui / del quale|Man taler di qualcosa, så det bliver di cui.
Byen, jeg bor i, ligger ved havet.|La città ___ vivo è sul mare.|in cui / dove / nella quale|Man bor in en by med artikel, så det bliver in cui. Dove kan også bruges om steder.
Kvinden, jeg skrev til, har svaret.|La donna ___ ho scritto ha risposto.|a cui / alla quale / cui|Scrivere a qualcuno, altså dativ: a cui.
Bogen, jeg købte, er på italiensk.|Il libro ___ ho comprato è in italiano.|che|Comprare har ingen præposition. Så er det che, ikke cui.
Det er grunden til, at jeg ikke kom.|È il motivo ___ non sono venuto.|per cui|«Grunden til at» er il motivo per cui.
Lægen, jeg var hos, er meget flink.|Il medico ___ sono andato è molto gentile.|da cui / dal quale|Man går da en person, så det bliver da cui.
Det er en ting, jeg tit tænker på.|È una cosa ___ penso spesso.|a cui / alla quale / cui|Pensare a qualcosa: a cui.
Stolen, du sidder på, er fra min bedstemor.|La sedia ___ sei seduto è di mia nonna.|su cui / sulla quale|Man sidder su una sedia: su cui.
Vennerne, der kommer i aften, er fra Bologna.|Gli amici ___ vengono stasera sono di Bologna.|che|Vennerne er selv subjekt, og der er ingen præposition: che.
Det er huset, jeg blev født i.|È la casa ___ sono nato.|in cui / dove / nella quale|Man er født i et hus, altså in, og «som» efter en præposition er cui: in cui.
Kollegaen, jeg arbejder for, er syg.|Il collega ___ lavoro è malato.|per cui / per il quale|Arbejde for nogen er lavorare per, og efter en præposition står cui: per cui.
Det er pigen, jeg talte om.|È la ragazza ___ ti parlavo.|di cui / della quale|Tale om nogen: parlare di. Altså di cui.
Det er en ven, man kan stole på. (contare su)|È un amico ___ puoi contare.|su cui / sul quale|Contare su qualcuno. Altså su cui.`,
  },
  {
    id: 'congiuntivo-presente', title: 'Congiuntivo: formerne', sub: 'che io parli, prenda, sia',
    short: 'Congiuntivo er en særlig form, der bruges efter che, når noget er en mening, et ønske eller en tvivl. Her lærer du formerne.',
    steps: ['Jeg, du, han og hun har samme form.', 'Verber på -are får -i. Verber på -ere og -ire får -a.', 'Vi er som i presente (-iamo), I får -iate, og de får -ino eller -ano.', 'Er jeg-formen i presente uregelmæssig, tager du den som grundlag: vengo → venga.'],
    table: `Person|portare|credere|aprire|capire
io, tu, lui, lei|porti|creda|apra|capisca
noi|portiamo|crediamo|apriamo|capiamo
voi|portiate|crediate|apriate|capiate
loro|portino|credano|aprano|capiscano`,
    table2: `#Uregelmæssige
Verbum|io, tu, lui, lei|noi|loro
essere|sia|siamo|siano
avere|abbia|abbiamo|abbiano
andare|vada|andiamo|vadano
fare|faccia|facciamo|facciano
venire|venga|veniamo|vengano
potere|possa|possiamo|possano
dovere|debba|dobbiamo|debbano
volere|voglia|vogliamo|vogliano
stare|stia|stiamo|stiano
dare|dia|diamo|diano
sapere|sappia|sappiamo|sappiano`,
    examples: `Credo che Anna sia a casa.|Jeg tror, at Anna er hjemme.
Spero che tu stia bene.|Jeg håber, du har det godt.`,
    more: ['Da tre personer har samme form, siger man tit tu med for klarhedens skyld: penso che tu abbia ragione.', 'Verber på -care og -gare får h hele vejen: cerchi, paghi.', 'Den høflige bydeform (scusi, venga) er netop disse former.', 'Alle øvelserne her begynder med et udtryk, der kræver congiuntivo. Hvornår det er nødvendigt, øver du i næste emne.'],
    ex: `Jeg tror, at Marco er syg. (essere)|Credo che Marco ___ malato.|sia|Essere i congiuntivo: sia for jeg, du og han/hun.
Jeg håber, du har tid. (avere)|Spero che tu ___ tempo.|abbia|Avere i congiuntivo: abbia.
Jeg vil have, at du kommer med. (venire)|Voglio che tu ___ con me.|venga|Jeg-formen er vengo, så congiuntivo er venga.
Det er vigtigt, at de spiser sundt. (mangiare)|È importante che ___ bene.|mangino|Verber på -are: de får -ino, og mangiare har allerede et i: mangino.
Jeg tror ikke, hun forstår italiensk. (capire)|Non credo che ___ l’italiano.|capisca|Capire får -isc- som i presente: capisca.
Jeg håber, I kan komme. (potere)|Spero che ___ venire.|possiate|Potere bygger på poss-, og I får -iate: possiate.
Det er bedre, at du går. (andare)|È meglio che tu ___.|vada / te ne vada|Jeg-formen er vado, så congiuntivo er vada.
Jeg tror, at de bor i Rom. (abitare)|Penso che ___ a Roma.|abitino|Verber på -are får -ino i de-formen: abitino.
Lægen vil have, at jeg sover mere. (dormire)|Il medico vuole che io ___ di più.|dorma|Verber på -ire får -a: dorma.
Jeg håber, det er varmt i morgen. (fare)|Spero che domani ___ caldo.|faccia|Jeg-formen er faccio, så congiuntivo er faccia.
Jeg tror, at filmen begynder klokken ni. (cominciare)|Credo che il film ___ alle nove.|cominci|Verber på -are får -i, og cominciare har allerede et i: cominci.
Det er nødvendigt, at vi taler sammen. (parlare)|È necessario che ___.|parliamo / ci parliamo|Vi-formen er den samme som i presente: parliamo.
Jeg tror, du taler for hurtigt. (parlare)|Credo che tu ___ troppo veloce.|parli|Verber på -are får -i i alle tre entalsformer: parli. Derfor står tu med.
Jeg håber, hun skriver til mig. (scrivere)|Spero che mi ___.|scriva|Verber på -ere får -a i ental: scriva.
Jeg vil have, at du åbner vinduet. (aprire)|Voglio che tu ___ la finestra.|apra|Verber på -ire får -a i ental: apra.
Jeg tror ikke, I kender hinanden. (conoscersi)|Non credo che vi ___.|conosciate|I-formen ender altid på -iate: conosciate.
Jeg håber, I har det godt. (stare)|Spero che ___ bene.|stiate|Stare er uregelmæssigt: stiate.
Jeg håber, du har det bedre. (stare)|Spero che tu ___ meglio.|stia|Stare er uregelmæssigt: stia.
Hun vil have, at jeg giver hende nøglerne. (dare)|Vuole che le ___ le chiavi.|dia|Dare er uregelmæssigt: dia.
Jeg tror ikke, han ved det. (sapere)|Non credo che lo ___.|sappia|Sapere er uregelmæssigt: sappia.
Jeg tror, vi skal skynde os. (dovere)|Credo che ___ sbrigarci.|dobbiamo|Vi-formen er den samme som i presente: dobbiamo.
Jeg tror, hun skal arbejde i morgen. (dovere)|Credo che domani ___ lavorare.|debba|Dovere er uregelmæssigt: debba.
Jeg tror ikke, de vil sælge. (volere)|Non credo che ___ vendere.|vogliano|Volere er uregelmæssigt: vogliano.
Det er muligt, at han kan hjælpe os. (potere)|È possibile che ___ aiutarci.|possa|Potere er uregelmæssigt: possa.
Jeg er glad for, at I er her. (essere)|Sono contento che ___ qui.|siate|Essere er uregelmæssigt: siate.
Jeg tror, vi er for tidligt på den. (essere)|Credo che ___ in anticipo.|siamo|Vi-formen er den samme som i presente: siamo.
Jeg tror, de er tyskere. (essere)|Credo che ___ tedeschi.|siano|Essere er uregelmæssigt: siano.
Jeg håber, I har tid. (avere)|Spero che ___ tempo.|abbiate|Avere er uregelmæssigt: abbiate.
Det er mærkeligt, at de ikke har en bil. (avere)|È strano che non ___ una macchina.|abbiano|Avere er uregelmæssigt: abbiano.
Jeg vil have, at de går nu. (andare)|Voglio che ___ via adesso.|vadano|Andare er uregelmæssigt: vadano.
Jeg tror, de laver mad. (fare)|Credo che ___ da mangiare.|facciano|Fare er uregelmæssigt: facciano.
Jeg tror ikke, de forstår os. (capire)|Non credo che ci ___.|capiscano|Capire har -isc- i de-formen: capiscano.
Det er bedre, at de kommer senere. (venire)|È meglio che ___ più tardi.|vengano|Venire er uregelmæssigt: vengano.
Jeg vil have, at du siger sandheden. (dire)|Voglio che tu ___ la verità.|dica|Dire danner formen af dico: dica.
Jeg tror, hun går ud i aften. (uscire)|Credo che stasera ___.|esca|Uscire danner formen af esco: esca.
Det er vigtigt, at du bliver her. (rimanere)|È importante che tu ___ qui.|rimanga|Rimanere danner formen af rimango: rimanga.`,
  },
  {
    id: 'congiuntivo-uso', title: 'Congiuntivo eller ej?', sub: 'So che è, credo che sia',
    short: 'Siger du noget som en kendsgerning, bruger du den almindelige form. Er det en mening, et ønske, en følelse eller en tvivl, bruger du congiuntivo.',
    steps: ['Se på ordene før che.', 'So, vedo, è vero, sono sicuro: kendsgerning, altså almindelig form.', 'Penso, credo, spero, voglio, è possibile, mi dispiace: congiuntivo.', 'Er det den samme person i begge led, bruger du di + grundform: spero di venire.'],
    table: `Almindelig form|Congiuntivo
so che|credo che, penso che
è vero che|è possibile che
sono sicuro che|non sono sicuro che
vedo che|mi sembra che
dico che|voglio che, spero che
secondo me|ho paura che, mi dispiace che`,
    examples: `So che è tardi.|Jeg ved, at det er sent.
Credo che sia tardi.|Jeg tror, at det er sent.
Spero di tornare.|Jeg håber, at jeg kommer igen.`,
    more: ['Secondo me (efter min mening) og forse (måske) tager den almindelige form: secondo me è giusto.', 'Upersonlige udtryk med è + tillægsord + che tager congiuntivo: è strano che non risponda.', 'I talesprog hører man tit den almindelige form efter credo og penso, men i skrift er congiuntivo det rigtige.', 'Volere + grundform ved samme person, uden di: voglio partire.'],
    ex: `Jeg ved, at han er fra Napoli. (essere)|So che ___ di Napoli.|è|At vide noget er en kendsgerning: almindelig form, è.
Jeg tror, at han er fra Napoli. (essere)|Penso che ___ di Napoli.|sia|Pensare udtrykker en mening: congiuntivo, sia.
Det er sandt, at livet er dyrt. (essere)|È vero che la vita ___ cara.|è|È vero slår noget fast: almindelig form, è.
Det er muligt, at hun kommer i morgen. (venire)|È possibile che ___ domani.|venga|Muligt er ikke sikkert: congiuntivo, venga.
Efter min mening har du ret. (avere)|Secondo me ___ ragione.|hai|Secondo me tager den almindelige form, selv om det er en mening: hai.
Jeg er ked af, at I skal rejse. (dovere)|Mi dispiace che ___ partire.|dobbiate|En følelse over for noget tager congiuntivo: dobbiate.
Jeg håber at se dig snart. (samme person, vedere)|Spero ___ presto.|di vederti|Det er mig, der håber, og mig, der ser. Så er det di + grundform: di vederti.
Jeg er sikker på, at du klarer det. (farcela)|Sono sicuro che ce la ___.|farai / fai|Sicuro er en kendsgerning for den, der taler: almindelig form, ofte futuro: farai.
Vi vil gerne blive her. (samme person, restare)|Vogliamo ___ qui.|restare / rimanere|Samme person: volere + grundform, uden che og uden di: restare.
Jeg synes, det er for sent. (essere)|Mi sembra che ___ troppo tardi.|sia|Mi sembra che er et indtryk: congiuntivo, sia.
Hun er bange for, at hunden bider. (mordere)|Ha paura che il cane ___.|morda|Frygt tager congiuntivo: morda.
Måske kommer de i aften. (venire)|Forse ___ stasera.|vengono / verranno|Forse tager den almindelige form: vengono.
Jeg tvivler på, at de kommer. (venire)|Dubito che ___.|vengano|Tvivl kræver congiuntivo: vengano.
Jeg er glad for, at du er her. (essere)|Sono contento che tu ___ qui.|sia|En følelse om en anden person kræver congiuntivo: sia.
Ifølge Anna er filmen god. (essere)|Secondo Anna il film ___ bello.|è|Efter secondo kommer den almindelige form: è.
Det er indlysende, at han ikke har forstået. (avere)|È chiaro che non ___ capito.|ha|Det, der er sikkert, tager den almindelige form: ha.
Jeg har brug for, at nogen hjælper mig. (aiutare)|Ho bisogno che qualcuno mi ___.|aiuti|Et ønske eller behov om en anden person kræver congiuntivo: aiuti.`,
  },
  {
    id: 'ipotetico-1', title: 'Hvis det regner: se + presente', sub: 'Den virkelige betingelse',
    short: 'Når noget meget vel kan ske, er det enkelt: brug de almindelige tider i begge led. Se betyder «hvis».',
    steps: ['Se + presente om noget i almindelighed: se piove, resto a casa.', 'Om fremtiden kan begge led stå i futuro: se pioverà, resterò a casa.', 'Det andet led kan også være en bydeform: se hai fame, mangia!', 'Brug aldrig condizionale lige efter se.'],
    table: `Se-led|Hovedled|Eksempel
presente|presente|Se ho tempo, vengo.
futuro|futuro|Se avrò tempo, verrò.
presente|futuro|Se ho tempo, verrò.
presente|bydeform|Se hai tempo, vieni!`,
    examples: `Se fa bello, andiamo al mare.|Hvis det er godt vejr, tager vi til stranden.
Se hai sete, bevi.|Hvis du er tørstig, så drik.`,
    more: ['Dansk «så» efter kommaet oversættes normalt ikke.', 'Quando betyder «når» og er sikkert. Se er usikkert: quando arrivo (når jeg kommer), se arrivo (hvis jeg kommer).', 'Se kan også betyde «om»: non so se viene. Her kan futuro og condizionale godt følge efter.', '«Medmindre» og «forudsat at» kræver congiuntivo og kommer på B2.'],
    ex: `Hvis det regner, tager vi bussen. (prendere)|Se piove, ___ l’autobus.|prendiamo / prenderemo|Noget, der godt kan ske: presente i begge led, prendiamo.
Hvis du har tid, så kom! (venire)|Se hai tempo, ___!|vieni|En opfordring til en ven: bydeform, vieni.
Hvis jeg får fri tidligt, ringer jeg til dig. (finire)|Se ___ presto, ti chiamo.|finisco|Hvis-leddet står i presente, ikke i condizionale: finisco.
Hvis de kommer, bliver jeg glad. (venire, futuro)|Se ___, sarò contento.|verranno / vengono|Hovedleddet er i futuro, og så er futuro også naturligt i se-leddet: verranno.
Når jeg kommer hjem, skriver jeg til dig.|___ arrivo a casa, ti scrivo.|quando / appena|Det er sikkert, at jeg kommer hjem. Så er det quando, ikke se.
Hvis I vil, kan I blive her. (volere)|Se ___, potete restare.|volete|Presente i begge led: volete.
Jeg ved ikke, om han kommer.|Non so ___ viene.|se|«Om» er også se, når man ikke ved noget.
Hvis du ikke skynder dig, misser du toget. (perdere)|Se non ti sbrighi, ___ il treno.|perdi / perderai|Følgen af noget virkeligt: perdi eller perderai.
Hvis der er plads, sætter vi os udenfor. (esserci)|Se ___ posto, ci sediamo fuori.|c'è|Der er = c'è, i presente efter se.
Hvis du ser Anna, så hils hende. (vedere)|Se ___ Anna, salutala.|vedi|Presente efter se: vedi. Hovedleddet er en bydeform.
Hvis du er træt, så hvil dig! (essere)|Se ___ stanco, riposati!|sei|Efter se står presente, når det er muligt: sei.
Hvis vi tager af sted nu, når vi det. (partire)|Se ___ adesso, arriviamo in tempo.|partiamo|Presente i begge dele: partiamo.
Hvis hun ringer, så sig, at jeg er ude. (chiamare)|Se ___, dille che sono fuori.|chiama / telefona|Presente efter se: chiama.
Hvis det er for dyrt, køber jeg det ikke. (comprare)|Se è troppo caro, non lo ___.|compro / comprerò|Følgen kan stå i presente eller futuro: compro eller comprerò.`,
  },
  {
    id: 'si-impersonale', title: 'Man siger, man spiser: si', sub: 'si mangia, si vendono',
    short: 'Dansk «man» er tit si på italiensk: qui si mangia bene. Nævnes der en ting i flertal, retter verbet sig efter den: si vendono libri.',
    steps: ['Ingen ting nævnt: si + ental: si lavora molto.', 'Én ting: si + ental: si beve il vino.', 'Flere ting: si + flertal: si bevono i vini locali.', 'Er verbet refleksivt, hedder det ci si: ci si alza presto.'],
    table: `Dansk|Italiensk|Hvorfor
man arbejder meget|si lavora molto|ingen ting
man taler dansk|si parla danese|én ting
man køber billetter|si comprano i biglietti|flere ting
man vænner sig til det|ci si abitua|refleksivt verbum
man er træt|si è stanchi|tillægsord i flertal`,
    examples: `Qui si mangia bene.|Her spiser man godt.
Si parlano molte lingue.|Der tales mange sprog.
Come si dice?|Hvordan siger man det?`,
    more: ['Skiltet «affittasi» betyder «til leje», og «vendesi» betyder «til salg».', 'Tillægsord efter si è står i flertal: quando si è giovani.', 'I passato prossimo bruges altid essere: si è mangiato bene.', 'Man kan også sige uno, la gente eller bare tu: uno non sa mai.', '«Det kan man ikke» er non si può.'],
    ex: `Hvordan siger man «tak» på italiensk? (dire)|Come ___ «tak» in italiano?|si dice|Man siger = si dice. Der er kun ét ord, så verbet står i ental.
Her må man ikke ryge. (potere)|Qui non ___ fumare.|si può|Man kan eller må = si può.
I Palermo spiser man sent. (mangiare)|A Palermo ___ tardi.|si mangia|Ingen ting er nævnt, så verbet står i ental: si mangia.
Her sælger man friske fisk. (vendere, flertal)|Qui ___ pesci freschi.|si vendono|Pesci er flertal, og verbet retter sig efter dem: si vendono.
Hvor køber man billetterne? (comprare)|Dove ___ i biglietti?|si comprano|I biglietti er flertal: si comprano.
Om sommeren står man tidligt op. (alzarsi)|D’estate ___ presto.|ci si alza|Alzarsi er refleksivt. Si si bliver til ci si: ci si alza.
Når man er ung, sover man godt. (essere)|Quando ___ giovani, si dorme bene.|si è|Man er = si è, og tillægsordet står i flertal: giovani.
Herfra ser man havet. (vedere)|Da qui ___ il mare.|si vede|Il mare er ental: si vede.
Man skal stemple billetten. (dovere)|___ convalidare il biglietto.|si deve / bisogna|Man skal = si deve. Bisogna betyder det samme.
Om søndagen hører man klokkerne. (sentire)|La domenica ___ le campane.|si sentono|Le campane er flertal: si sentono.
I Italien drikker man kaffe stående. (bere)|In Italia ___ il caffè in piedi.|si beve|Caffè er ental: si beve.
Her taler man dansk. (parlare)|Qui ___ danese.|si parla|Én ting i ental: si parla.
I august lukker man butikkerne. (chiudere)|Ad agosto ___ i negozi.|si chiudono|Negozi er flertal: si chiudono.
Man ved aldrig. (sapere)|Non ___ mai.|si sa|Man = si + ental: si sa.
Man morer sig meget her. (divertirsi)|Qui ___ molto.|ci si diverte|To si efter hinanden bliver til ci si: ci si diverte.`,
  },
  {
    id: 'passivo', title: 'Passiv: bogen er skrevet af', sub: 'è scritto da, viene aperto da',
    short: 'I passiv handler sætningen om det, der bliver gjort noget ved. Du danner den med essere eller venire + participium.',
    steps: ['Sæt det, det handler om, først: la chiesa.', 'Bøj essere i den rigtige tid: è, fu, è stata, sarà.', 'Lad participiet rette sig efter subjektet: è stata costruita.', 'Den, der gør det, kommer til sidst med da: dai Normanni.'],
    table: `Tid|Aktiv|Passiv
presente|Luca apre la porta|la porta è aperta da Luca
passato prossimo|Luca ha aperto la porta|la porta è stata aperta da Luca
imperfetto|Luca apriva la porta|la porta era aperta da Luca
futuro|Luca aprirà la porta|la porta sarà aperta da Luca`,
    examples: `Il libro è stato scritto da una donna.|Bogen er skrevet af en kvinde.
La cena viene servita alle otto.|Aftensmaden bliver serveret klokken otte.`,
    more: ['Venire viser, at noget sker: la porta viene chiusa (døren bliver lukket). Essere kan også beskrive en tilstand: la porta è chiusa (døren er lukket).', 'Venire bruges kun i de enkle tider, ikke i passato prossimo.', 'Italiensk bruger passiv mindre end dansk. Tit siger man det med si: si vendono libri.', 'Kun verber med akkusativ kan stå i passiv. «Jeg blev spurgt» hedder mi hanno chiesto.'],
    ex: `Kirken blev bygget af normannerne. (costruire)|La chiesa è stata ___ dai Normanni.|costruita|Participiet retter sig efter la chiesa, hunkøn ental: costruita.
Bogen er skrevet af en journalist.|Il libro è stato scritto ___ una giornalista.|da|Den, der gør noget i passiv, står med da.
Husene blev solgt i fjor. (vendere, passato prossimo)|Le case ___ l’anno scorso.|sono state vendute|Le case er hunkøn flertal, så både stato og venduto retter sig: sono state vendute.
Morgenmaden serveres klokken syv. (venire, servire)|La colazione ___ servita alle sette.|viene / è|Noget, der sker hver dag, hedder tit viene servita.
Maleriet blev stjålet i 1969. (rubare)|Il quadro è stato ___ nel 1969.|rubato|Il quadro er hankøn ental: rubato.
Festen organiseres af kommunen.|La festa è organizzata ___ Comune.|dal|Agens står med da, og da + il bliver til dal.
Brevene vil blive sendt i morgen. (spedire, futuro)|Le lettere ___ domani.|saranno spedite / verranno spedite|Futuro af essere + participium i hunkøn flertal: saranno spedite.
Billetterne bliver kontrolleret i toget. (controllare)|I biglietti vengono ___ in treno.|controllati|I biglietti er hankøn flertal: controllati.
Vi blev inviteret til middag. (invitare)|Siamo stati ___ a cena.|invitati|Subjektet er vi, hankøn flertal: invitati.
Pakken er blevet hentet. (ritirare)|Il pacco ___ ritirato.|è stato|Passato prossimo i passiv: è stato + participium.
Huset blev bygget i 1950. (costruire)|La casa è ___ costruita nel 1950.|stata|Casa er hunkøn, så begge participier retter sig: stata costruita.
Bøgerne bliver læst af mange. (leggere, venire)|I libri ___ letti da molti.|vengono / sono|Libri er flertal: vengono letti.
Maleriet er malet af Caravaggio.|Il quadro è stato dipinto ___ Caravaggio.|da|Den, der gør det, står med da i passiv.
Filmen vil blive vist i morgen. (proiettare, futuro)|Il film ___ proiettato domani.|sarà / verrà|Futuro af essere eller venire + participium: sarà proiettato.
Brødet blev altid lavet hjemme. (fare, imperfetto)|Il pane ___ fatto in casa.|veniva / era|En vane i fortiden: imperfetto, veniva fatto.`,
  },
  {
    id: 'gerundio', title: 'Gerundio: mens, fordi, ved at', sub: 'camminando, essendo, leggendo',
    short: 'En gerundio kan erstatte en hel sætning: camminando ho visto Anna (mens jeg gik, så jeg Anna). Det gør sproget kortere.',
    steps: ['Lav formen: -are → -ando, -ere og -ire → -endo.', 'Tjek, at det er den samme person i begge led.', 'Oversæt efter sammenhængen: «mens», «fordi», «ved at» eller «hvis».', 'Pronomenet hænges bagpå: vedendolo.'],
    table: `Betydning|Eksempel|Dansk
mens|Tornando a casa, ho perso le chiavi.|Da jeg gik hjem, mistede jeg nøglerne.
fordi|Essendo malato, resto a letto.|Da jeg er syg, bliver jeg i sengen.
ved at|Sbagliando s’impara.|Man lærer ved at lave fejl.
hvis|Prendendo il treno, arrivi prima.|Hvis du tager toget, når du frem før.`,
    examples: `Essendo stanco, è andato a letto.|Da han var træt, gik han i seng.
Ho imparato ascoltando la radio.|Jeg har lært det ved at høre radio.`,
    more: ['Formen ændrer sig aldrig efter person, køn eller tal.', 'Dansk «-ende» er sjældent gerundio: en syngende pige er una ragazza che canta.', 'Efter en præposition bruger italiensk grundform, ikke gerundio: senza parlare (uden at tale), prima di uscire.', 'Pur + gerundio betyder «selv om»: pur essendo stanco, è uscito.'],
    ex: `Mens jeg gik i parken, mødte jeg Luca. (camminare)|___ nel parco, ho incontrato Luca.|camminando / passeggiando|Samme person i begge led: camminando betyder «mens jeg gik».
Man lærer ved at lave fejl. (sbagliare)|___ si impara.|sbagliando|«Ved at» er gerundio: sbagliando.
Da jeg var syg, blev jeg hjemme. (essere)|___ malato, sono rimasto a casa.|essendo|Grunden: essendo af essere.
Hun kom grædende hjem. (piangere)|È tornata a casa ___.|piangendo|Det fortæller, hvordan hun kom hjem, og det er samme person: piangendo.
Jeg har lært italiensk ved at læse. (leggere)|Ho imparato l’italiano ___.|leggendo|Verber på -ere får -endo: leggendo.
Selv om han er rig, lever han enkelt. (essere)|Pur ___ ricco, vive semplicemente.|essendo|Pur + gerundio betyder «selv om»: pur essendo.
Han gik uden at sige farvel. (salutare)|È andato via senza ___.|salutare|Efter senza står grundform, ikke gerundio: salutare.
Hvis du tager bussen, sparer du tid. (prendere)|___ l’autobus, risparmi tempo.|prendendo|Her betyder gerundio «hvis»: prendendo.
Da jeg så ham, forstod jeg alt. (vedere + ham)|___, ho capito tutto.|vedendolo|Pronomenet hænges bagpå: vedendo + lo = vedendolo.
Drengen, der synger, er min søn. (cantare)|Il ragazzo che ___ è mio figlio.|canta|Her beskriver verbet drengen. Det gør en gerundio ikke, så det hedder che canta.
Jeg lytter til musik, mens jeg laver mad. (cucinare)|Ascolto la musica ___.|cucinando|Samme person gør begge dele: cucinando.
Ved at spare lidt hver måned har vi købt en bil. (risparmiare)|___ un po’ ogni mese, abbiamo comprato una macchina.|risparmiando|Måden, det skete på: risparmiando.
Hun faldt, da hun løb. (correre)|È caduta ___.|correndo|Verber på -ere får -endo: correndo.
Da jeg ikke vidste det, spurgte jeg. (sapere)|Non ___, ho chiesto.|sapendolo / sapendo|Grunden: sapendo. Pronomenet hænges bagpå: sapendolo.
Da jeg gik ud, mødte jeg naboen. (uscire)|___ di casa, ho incontrato il vicino.|uscendo|Uscire er regelmæssigt her: uscendo.`,
  },
  {
    id: 'futuro-ipotesi', title: 'Han er nok hjemme: futuro som gæt', sub: 'sarà, avrà, saranno',
    short: 'Futuro handler ikke kun om fremtiden. Det kan også være et gæt om nu: sarà a casa (han er nok hjemme).',
    steps: ['Er du sikker? Så brug presente: è a casa.', 'Gætter du om nu? Så brug futuro: sarà a casa.', 'Gætter du om fortiden? Så brug futuro af avere eller essere + participium: avrà perso il treno.', 'Samme form bruges om noget, der er færdigt før noget andet i fremtiden: quando avrò finito.'],
    table: `Dansk|Italiensk
klokken er vel otte|saranno le otto
han er nok tredive|avrà trent’anni
hun er nok på arbejde|sarà al lavoro
de er nok gået|saranno andati via
når jeg har spist, …|quando avrò mangiato, …`,
    examples: `Chi sarà?|Hvem mon det er?
Avrà quarant’anni.|Han er nok fyrre.
Sarà uscita.|Hun er nok gået ud.`,
    more: ['«Mon» er tit futuro i et spørgsmål: dove sarà Marco? (mon hvor Marco er?)', 'Dovere kan også vise et gæt: deve essere stanco (han må være træt).', 'Dansk bruger presente om planer. Det gør italiensk også i tale: domani parto.', 'Efter quando og appena om fremtiden bruger italiensk futuro, hvor dansk har nutidsform: quando arriverò, ti chiamerò.'],
    ex: `Hvem mon det er, så sent? (essere)|Chi ___ a quest’ora?|sarà|«Mon» om nu er futuro: sarà.
Klokken er vel elleve. (essere)|___ le undici.|saranno|Et gæt om klokken, der er flertal: saranno le undici.
Hun er nok tredive år. (avere)|___ trent’anni.|avrà|Alder siges med avere, og et gæt står i futuro: avrà.
De er nok kørt forkert. (sbagliare strada)|___ strada.|avranno sbagliato|Et gæt om noget, der er sket: futuro af avere + participium: avranno sbagliato.
Når jeg har spist, ringer jeg til dig. (mangiare)|Quando ___, ti chiamerò.|avrò mangiato|Det er færdigt før noget andet i fremtiden: avrò mangiato.
Marco svarer ikke. Han sover nok. (dormire)|Marco non risponde. ___.|dormirà / starà dormendo|Et gæt om nu: dormirà, eller starà dormendo.
Anna er nok allerede taget af sted. (partire)|Anna ___.|sarà già partita / sarà partita già|Et gæt om fortiden. Partire tager essere, og Anna er hunkøn: sarà già partita.
Jeg ved, at han er hjemme. (essere)|So che ___ a casa.|è|Her er du sikker, så det er almindelig presente: è.
Når vi kommer til Palermo, spiser vi en is. (arrivare, futuro)|Quando ___ a Palermo, mangeremo un gelato.|arriveremo|Om fremtiden får også quando-leddet futuro: arriveremo.
Hvor mon nøglerne er? (essere)|Dove ___ le chiavi?|saranno|«Mon» i flertal: saranno.
Hvor mange mennesker mon der er? (esserci)|Quante persone ci ___?|saranno|Et gæt om nu: futuro. Persone er flertal: saranno.
Du er nok træt efter rejsen. (essere)|___ stanco dopo il viaggio.|sarai|Et gæt om nu: sarai.
Det koster nok mindst hundrede euro. (costare)|___ almeno cento euro.|costerà|Et gæt om prisen: costerà.
Hvor har jeg mon lagt pungen? (mettere)|Dove ___ il portafoglio?|avrò messo|Et gæt om noget, der er sket, er futuro af avere + participium: avrò messo.`,
  },
  {
    id: 'discorso-indiretto', title: 'Hun siger, at … : gengiv andres ord', sub: 'dice che, chiede se, dice di',
    short: 'Når du fortæller, hvad andre siger, skifter personen, ligesom på dansk: «Jeg er træt» bliver til dice che è stanca.',
    steps: ['Et udsagn: dice che + sætning.', 'Et ja/nej-spørgsmål: chiede se + sætning.', 'Et spørgsmål med spørgeord: behold ordet: chiede dove abito.', 'En opfordring: dice di + grundform: mi dice di aspettare.'],
    table: `Nogen siger|Du fortæller
«Sono stanca.»|Dice che è stanca.
«Hai fame?»|Mi chiede se ho fame.
«Dove abiti?»|Mi chiede dove abito.
«Aspetta!»|Mi dice di aspettare.
«Il mio cane dorme.»|Dice che il suo cane dorme.`,
    examples: `Anna dice che arriva tardi.|Anna siger, at hun kommer sent.
Mi chiede se ho tempo.|Han spørger, om jeg har tid.`,
    more: ['Skift også mio til suo, qui til lì, og venire til andare, når det giver mening.', 'Den, man siger det til, står i dativ: gli dico, le chiedo.', 'Chiedere di + grundform er at bede nogen om noget: mi chiede di aiutarla.', 'Står det første verbum i fortiden, skifter tiderne også. Det kommer på B2.'],
    ex: `Luca: «Jeg er træt.» Luca siger, at han er træt.|Luca dice ___ stanco.|che è / di essere|«At» er che, og «jeg» bliver til «han»: che è. Da det er samme person, kan man også sige di essere.
Hun spørger, om jeg er dansk.|Mi chiede ___ sono danese.|se|Et ja/nej-spørgsmål bliver til se: «om».
Han spørger, hvor jeg bor. (abitare)|Mi chiede dove ___.|abito|«Hvor bor du?» bliver til «hvor jeg bor»: personen skifter til abito.
Lægen siger, at jeg skal hvile mig. (riposarsi)|Il medico mi dice ___.|di riposarmi|En opfordring bliver til di + grundform, og pronomenet passer til mig: di riposarmi.
Maria: «Min bil virker ikke.» Maria siger, at hendes bil ikke virker.|Maria dice che la ___ macchina non funziona.|sua|«Min» bliver til «hendes»: la sua macchina.
De siger, at de kommer i morgen. (venire)|Dicono che ___ domani.|vengono / verranno|«Vi kommer» bliver til «de kommer»: vengono.
Han beder mig om at vente.|Mi chiede ___ aspettare.|di|Chiedere di + grundform er at bede om noget.
Hun vil vide, hvad klokken er.|Vuole sapere ___ ore sono.|che|Spørgeordet beholdes: che ore sono.
Jeg siger til hende, at hun skal ringe. (chiamare)|Le dico ___ chiamare.|di|En opfordring: dire di + grundform. Le er dativ.
Paolo og Anna: «Vi er sultne.» De siger, at de er sultne. (avere)|Dicono che ___ fame.|hanno|«Vi» bliver til «de»: hanno.
Anna: «Jeg har ikke tid.» Anna siger, at hun ikke har tid. (avere)|Anna dice che non ___ tempo.|ha|Jeg bliver til hun: ha.
Luca og Marta: «Vi bor her.» De siger, at de bor her. (abitare)|Dicono che ___ qui.|abitano|Vi bliver til de: abitano.
Han siger til mig: «Kom!» Han siger, at jeg skal komme. (venire)|Mi dice ___ venire.|di|En opfordring bliver til di + grundform.
Jeg spørger hende, hvad hun laver.|Le chiedo che cosa ___.|fa / sta facendo|Spørgeordet bliver stående, og verbet står i den almindelige form: fa.
Mor spørger, om vi er sultne. (avere)|La mamma chiede se ___ fame.|abbiamo|«Om» er se, og verbet følger vi: abbiamo.`,
  },
  {
    id: 'verbi-particelle', title: 'Ci vuole, me ne vado, ce la faccio', sub: 'Verber med ci, ne og la',
    short: 'Nogle verber får en helt ny betydning med ci, ne eller la: andare er «gå», men andarsene er «gå sin vej».',
    steps: ['Lær udtrykket som en helhed.', 'Ved andarsene skifter første del efter personen: me ne vado, te ne vai.', 'Volerci retter sig efter det, der er brug for: ci vuole un’ora, ci vogliono due ore.', 'Metterci retter sig efter den, der bruger tiden: ci metto un’ora.'],
    table: `Udtryk|Dansk|Eksempel
volerci|være brug for, tage (tid)|Ci vuole pazienza.
metterci|bruge (tid)|Ci metto dieci minuti.
andarsene|gå sin vej|Me ne vado.
farcela|klare det|Ce la fai?
avercela con|være sur på|Ce l’hai con me?
servire a|have brug for|Mi serve una penna.
mancare a|savne, mangle|Mi manchi.`,
    examples: `Ci vogliono tre ore.|Det tager tre timer.
Quanto ci metti?|Hvor lang tid bruger du?
Mi mancano i miei amici.|Jeg savner mine venner.`,
    more: ['Ved mancare og servire er det omvendt af dansk, ligesom ved piacere: tingen er subjekt, og personen står i dativ.', 'Andarsene i passato prossimo: se n’è andata.', 'Ci metto og ci vuole kan begge handle om tid. Det første er personligt, det andet er generelt.', 'Entrarci: non c’entra (det har ikke noget med sagen at gøre).'],
    ex: `Det tager to timer at komme til Trapani.|Per arrivare a Trapani ___ due ore.|ci vogliono|Det er, hvad der er brug for i almindelighed. Due ore er flertal: ci vogliono.
Jeg bruger ti minutter på at komme på arbejde. (metterci)|___ dieci minuti per andare al lavoro.|ci metto|Her er det mig, der bruger tiden: ci metto.
Der skal tålmodighed til.|___ pazienza.|ci vuole|Pazienza er ental: ci vuole.
Jeg går nu! (andarsene)|___!|me ne vado|Gå sin vej er andarsene, og jeg = me ne vado.
Hun gik uden at sige noget. (andarsene, passato)|___ senza dire niente.|se n'è andata / se ne è andata|Andarsene tager essere, og hun = andata: se n'è andata.
Kan du klare det alene?|___ da solo?|ce la fai|At klare det er farcela, og du = ce la fai.
Jeg savner dig.|Mi ___.|manchi|Omvendt af dansk: «du mangler for mig». Verbet følger tu: manchi.
Jeg har brug for en paraply.|Mi ___ un ombrello.|serve|Omvendt af dansk: paraplyen «tjener» mig. Ét ombrello: serve.
Han savner sine børn.|Gli ___ i suoi figli.|mancano|Børnene er subjekt og flertal: mancano. Den, der savner, står i dativ: gli.
Hvorfor er du sur på mig?|Perché ce ___ con me?|l'hai|At være sur på nogen er avercela con, og du = ce l'hai.
Det tager en time. (volerci)|___ un’ora.|ci vuole|Un’ora er ental: ci vuole.
Hvor lang tid bruger I? (metterci)|Quanto tempo ___?|ci mettete|Personen bruger tiden: voi = ci mettete.
Vi går nu. (andarsene)|___ adesso.|ce ne andiamo|Vi = ce ne andiamo.
Jeg kan ikke mere! (farcela)|Non ___ più!|ce la faccio|Jeg = ce la faccio.
De klarede det. (farcela, passato prossimo)|___.|ce l'hanno fatta|La bliver til l' foran hanno, og participiet retter sig efter la: ce l'hanno fatta.
Savner du mig? (mancare)|Ti ___?|manco|Den, der savnes, er subjekt: io manco a te.
Jeg har ikke brug for de ting. (servire)|Queste cose non mi ___.|servono|Tingene er subjekt og flertal: servono.`,
  },
  {
    id: 'modali-passato', title: 'Skulle, kunne og ville i fortiden', sub: 'dovevo eller ho dovuto?',
    short: 'Dovevo siger, hvad planen eller pligten var. Ho dovuto siger, at det også blev gjort. Det samme gælder potere og volere.',
    steps: ['Blev det faktisk gjort? Så brug passato prossimo: ho dovuto pagare (jeg måtte betale, og jeg betalte).', 'Er det uvist, eller blev det ikke til noget? Så brug imperfetto: dovevo pagare (jeg skulle betale).', 'Hjælpeverbet følger som regel verbet bagefter: ho dovuto lavorare, men sono dovuto partire.', 'Med essere retter participiet sig efter personen: Anna è dovuta partire.'],
    table: `Italiensk|Dansk
dovevo studiare|jeg skulle læse (planen)
ho dovuto studiare|jeg måtte læse, og jeg gjorde det
potevo uscire|jeg kunne (måtte gerne) gå ud
sono potuto uscire|jeg kunne gå ud, og jeg gjorde det
volevo restare|jeg ville gerne blive
sono voluto restare|jeg ville blive, og jeg blev`,
    table2: `Verbet bagefter tager|Hjælpeverbum|Eksempel
avere (lavorare)|avere|Ho dovuto lavorare.
essere (andare)|essere|Sono dovuta andare.
refleksivt, pronomen bagpå|avere|Ho dovuto alzarmi.
refleksivt, pronomen foran|essere|Mi sono dovuto alzare.`,
    examples: `Dovevo chiamarti, ma ho dimenticato.|Jeg skulle have ringet til dig, men jeg glemte det.
Abbiamo dovuto prendere un taxi.|Vi måtte tage en taxa.
Non sono potuti venire.|De kunne ikke komme.`,
    more: ['I tale bruger mange avere hele tiden: ho dovuto partire. Det er også godtaget.', 'Sapere og conoscere skifter også betydning: sapevo (jeg vidste), ho saputo (jeg fik at vide); conoscevo (jeg kendte), ho conosciuto (jeg lærte at kende).', 'Står der essere efter modalverbet, bruger man avere: ho dovuto essere paziente.'],
    ex: `Jeg måtte arbejde i søndags, og det gjorde jeg. (dovere)|Domenica ___ lavorare.|ho dovuto|Det blev gjort: passato prossimo. Lavorare tager avere: ho dovuto.
Jeg skulle arbejde i søndags, men jeg var syg. (dovere)|Domenica ___ lavorare, ma ero malato.|dovevo|Kun planen, den blev ikke til noget: dovevo.
Anna måtte rejse hjem med det samme. (dovere)|Anna ___ tornare subito a casa.|è dovuta / ha dovuto|Tornare tager essere, og Anna er hunkøn: è dovuta. I tale også ha dovuto.
Vi kunne ikke finde en parkeringsplads. (potere, det skete ikke)|Non ___ trovare un parcheggio.|abbiamo potuto|Trovare tager avere: abbiamo potuto.
Som barn måtte jeg ikke gå alene ud. (potere, altid)|Da bambino non ___ uscire da solo.|potevo|En regel, der gjaldt hele tiden: imperfetto, potevo.
De ville ikke betale, og de gjorde det ikke. (volere)|Non ___ pagare.|hanno voluto|De sagde nej, og det skete: hanno voluto.
Jeg ville ringe til dig, men batteriet var fladt. (volere)|___ chiamarti, ma la batteria era scarica.|volevo|Ønsket blev ikke til noget: volevo.
Brødrene kunne ikke komme til festen. (potere)|I fratelli non ___ venire alla festa.|sono potuti / hanno potuto|Venire tager essere: sono potuti. I tale også hanno potuto.
Jeg fik det at vide i går. (sapere)|L’___ ieri.|ho saputo|At få noget at vide er passato prossimo af sapere: ho saputo.
Jeg vidste det allerede. (sapere)|Lo ___ già.|sapevo|At vide noget over længere tid: imperfetto, sapevo.
Hvor lærte du din mand at kende? (conoscere)|Dove ___ tuo marito?|hai conosciuto|At lære nogen at kende er passato prossimo: hai conosciuto.
Dengang kendte vi ingen. (conoscere)|Allora non ___ nessuno.|conoscevamo|En tilstand: imperfetto, conoscevamo.
Jeg måtte stå op klokken fem. (dovere, pronomenet foran)|Mi ___ alzare alle cinque.|sono dovuto / sono dovuta|Står mi foran, bruger man essere: mi sono dovuto alzare.
I skulle være her klokken otte! (dovere)|___ essere qui alle otto!|dovevate|Aftalen var sådan, men det skete ikke: dovevate.`,
  },
  {
    id: 'due-ausiliari', title: 'Ho finito, è finito', sub: 'Verber med både avere og essere',
    short: 'Nogle verber kan tage begge hjælpeverber. Gør nogen noget ved en ting, er det avere. Sker det af sig selv, er det essere.',
    steps: ['Er der en ting i akkusativ (svaret på «hvad?»)? Brug avere: ho finito il libro.', 'Er der ingen? Brug essere: il film è finito.', 'Husk, at participiet retter sig efter subjektet ved essere: la lezione è finita.'],
    table: `Verbum|Med avere|Med essere
finire|Ho finito i compiti.|La festa è finita.
cominciare|Ho cominciato il corso.|Il corso è cominciato.
cambiare|Ho cambiato casa.|La città è cambiata.
salire|Ho salito le scale.|Sono salito sul treno.
scendere|Ho sceso le scale.|Sono sceso dal treno.
passare|Ho passato una bella giornata.|È passata un’ora.`,
    examples: `Ho finito di lavorare.|Jeg er færdig med at arbejde.
La settimana è finita.|Ugen er slut.
Sei cambiata molto!|Du har forandret dig meget!`,
    more: ['Foran a eller di + grundform bruger man avere: ho cominciato a studiare, ho finito di mangiare.', 'Vivere kan tage begge: ho vissuto a Roma og sono vissuto a Roma.', 'Correre: ho corso un’ora (jeg har løbet en time), men sono corso a casa (jeg løb hjem).', 'Aumentare og diminuire: hanno aumentato i prezzi, men i prezzi sono aumentati.'],
    ex: `Jeg er færdig med bogen. (finire)|___ il libro.|ho finito|Bogen er det, jeg gør noget ved, så det er avere: ho finito.
Koncerten er slut. (finire)|Il concerto ___.|è finito|Det sker af sig selv, så det er essere, og concerto er hankøn: è finito.
Ferien er slut. (finire)|Le vacanze ___.|sono finite|Vacanze er hunkøn flertal: sono finite.
Vi er begyndt at lære italiensk. (cominciare)|___ a studiare l’italiano.|abbiamo cominciato / abbiamo iniziato|Foran a + grundform bruger man avere: abbiamo cominciato.
Timen er begyndt. (cominciare)|La lezione ___.|è cominciata / è iniziata|Det sker af sig selv, så det er essere, og lezione er hunkøn: è cominciata.
Jeg har skiftet arbejde. (cambiare)|___ lavoro.|ho cambiato|Arbejdet er det, jeg skifter, så det er avere: ho cambiato.
Kvarteret har forandret sig. (cambiare)|Il quartiere ___.|è cambiato|Det er sket af sig selv, så det er essere: è cambiato.
Anna er stået på bussen. (salire)|Anna ___ sull’autobus.|è salita|Der er ingen ting i akkusativ, så det er essere, og Anna er hunkøn: è salita.
Vi gik op ad trappen til fods. (salire)|___ le scale a piedi.|abbiamo salito|Le scale står i akkusativ, så det er avere: abbiamo salito.
Vi har haft en dejlig aften. (passare)|___ una bella serata.|abbiamo passato / abbiamo trascorso|Aftenen er det, vi har tilbragt, så det er avere: abbiamo passato.
Der er gået to år. (passare)|___ due anni.|sono passati|Tiden går af sig selv, så det er essere, og anni er flertal: sono passati.
Priserne er steget. (aumentare)|I prezzi ___.|sono aumentati|De er steget af sig selv, så det er essere: sono aumentati.
Udlejeren har sat huslejen op. (aumentare)|Il padrone di casa ___ l’affitto.|ha aumentato|Huslejen er det, han gør noget ved, så det er avere: ha aumentato.`,
  },
  {
    id: 'pronomi-doppi', title: 'Giv mig den: me lo, glielo', sub: 'Dativ og akkusativ sammen',
    short: 'Når to pronominer mødes, står dativ først og akkusativ bagefter: me lo dai (du giver mig den). Mi, ti, ci og vi bliver til me, te, ce og ve.',
    steps: ['Find dativ: hvem får noget? mi, ti, gli, le, ci, vi.', 'Find akkusativ: hvad bliver givet? lo, la, li, le eller ne.', 'Sæt dativ først, og skift i til e: mi + lo = me lo.', 'Til ham, til hende og til dem bliver altid glie-, og det skrives sammen: glielo, gliela.'],
    table: `Dativ|+ lo|+ la|+ li|+ le
mi|me lo|me la|me li|me le
ti|te lo|te la|te li|te le
gli, le|glielo|gliela|glieli|gliele
ci|ce lo|ce la|ce li|ce le
vi|ve lo|ve la|ve li|ve le`,
    table2: `#Med ne
Dativ|+ ne|Eksempel
mi|me ne|Me ne dai due?
ti|te ne|Te ne parlo dopo.
gli, le|gliene|Gliene compro uno.
ci|ce ne|Ce ne serve un altro.
vi|ve ne|Ve ne porto tre.`,
    examples: `Me lo dici domani?|Siger du det til mig i morgen?
Gliel’ho già dato.|Jeg har allerede givet ham den.
Ve le porto io.|Jeg kommer med dem til jer.`,
    more: ['Ved bydeform og grundform hænges begge bagpå: dammelo!, voglio dirtelo.', 'I passato prossimo retter participiet sig efter akkusativ: le chiavi? Te le ho date.', 'Høfligt Le bliver også til glie-: glielo porto subito, signora.'],
    ex: `Nøglen? Jeg giver dig den i morgen.|La chiave? ___ do domani.|te la|Til dig er ti, og det bliver te. La chiave er hunkøn ental, altså la: te la.
Bogen? Marco låner mig den.|Il libro? Marco ___ presta.|me lo|Til mig er mi, og det bliver me. Il libro giver lo: me lo.
Billederne? Jeg viser jer dem senere. (le foto)|Le foto? ___ mostro dopo.|ve le|Til jer er vi, og det bliver ve. Le foto giver le: ve le.
Til Anna: brevet har jeg sendt hende.|La lettera? ___ ho spedita.|gliel'|Til hende bliver glie-, og la bliver til l' foran ho: gliel'ho spedita.
Regningen? Tjeneren bringer os den.|Il conto? Il cameriere ___ porta.|ce lo|Til os er ci, og det bliver ce. Il conto giver lo: ce lo.
Skoene? Jeg køber dem til ham.|Le scarpe? ___ compro io.|gliele|Til ham bliver glie-, og le scarpe giver le: gliele.
Giver du mig to (af dem)?|___ dai due?|me ne|Et antal er ne: mi + ne = me ne.
Sig det til mig! (til en ven)|___!|dimmelo|Di' + me + lo skrives sammen, og m fordobles: dimmelo.
Jeg vil gerne give dig dem. (i fiori)|I fiori? Vorrei ___.|darteli|Efter grundformen hænges begge bagpå: dare + te + li = darteli.
Nyheden? De har fortalt os den.|La notizia? ___ hanno raccontata.|ce l'|Til os er ci, og det bliver ce. La bliver til l' foran hanno: ce l'.
Vinen? Jeg kommer straks med den til Dem, hr. Rossi.|Il vino? ___ porto subito, signor Rossi.|glielo|Høfligt Le bliver til glie-: glielo.
Cyklerne? Dem har jeg lånt ud til drengene. (dativ + akkusativ)|Le biciclette? ___ ho prestate.|gliele|«Til drengene» er dativ og bliver glie-, og cyklerne er le: gliele. Siger man ai ragazzi, er dativ allerede nævnt, og så står der kun le: le ho prestate ai ragazzi.`,
  },
])
