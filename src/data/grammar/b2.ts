import { topics } from './types'

export const B2 = topics('B2', [
  {
    id: 'congiuntivo-passato', title: 'Jeg tror, han er gået: congiuntivo passato', sub: 'che sia andato, che abbia detto',
    short: 'Når du nu har en mening om noget, der allerede er sket, bruger du congiuntivo passato: credo che sia partita (jeg tror, hun er rejst).',
    steps: ['Kræver det første udtryk congiuntivo? Credo, spero, mi dispiace …', 'Er det andet sket før? Så sæt abbia eller sia foran participiet.', 'Vælg avere eller essere som i passato prossimo.', 'Med essere retter participiet sig: che siano arrivate.'],
    table: `Person|capire|arrivare
io|abbia capito|sia arrivato/a
tu|abbia capito|sia arrivato/a
lui, lei|abbia capito|sia arrivato/a
noi|abbiamo capito|siamo arrivati/e
voi|abbiate capito|siate arrivati/e
loro|abbiano capito|siano arrivati/e`,
    examples: `Credo che abbia capito.|Jeg tror, hun har forstået det.
Mi dispiace che siate già partiti.|Jeg er ked af, at I allerede er taget af sted.`,
    more: ['Sker de to ting samtidig, bruger du congiuntivo presente: credo che capisca.', 'Ved samme person bruger man di + avere eller essere: credo di aver capito.', 'Den bruges også efter è strano che, è possibile che, sono contento che.', 'Den bruges efter den højeste grad: è il film più bello che io abbia visto.'],
    ex: `Jeg tror, Anna er rejst. (partire)|Credo che Anna ___.|sia partita|Det er sket, og partire tager essere. Anna er hunkøn: sia partita.
Jeg er glad for, at du har ringet. (chiamare)|Sono contento che tu ___.|abbia chiamato / mi abbia chiamato|En følelse over for noget, der er sket: abbia chiamato.
Det er mærkeligt, at de ikke har svaret. (rispondere)|È strano che non ___.|abbiano risposto|Abbiano risposto: de = abbiano, og rispondere har participiet risposto.
Jeg håber, I har sovet godt. (dormire)|Spero che ___ bene.|abbiate dormito|Abbiate dormito: I = abbiate, og dormire tager avere.
Jeg tror ikke, at han har forstået spørgsmålet. (capire)|Non credo che ___ la domanda.|abbia capito|Tvivl om noget, der er sket: abbia capito.
Det er muligt, at toget allerede er kørt. (partire)|È possibile che il treno ___.|sia già partito / sia partito già|Il treno er hankøn, og partire tager essere: sia già partito.
Jeg tror, at jeg har glemt nøglerne. (samme person, dimenticare)|Credo ___ le chiavi.|di aver dimenticato / di avere dimenticato|Det er mig i begge led. Så er det di + grundform: di aver dimenticato.
Det er den bedste roman, jeg har læst. (leggere)|È il romanzo più bello che io ___.|abbia letto / abbia mai letto|Efter den højeste grad står congiuntivo: abbia letto.
Det er ærgerligt, at I ikke kunne komme. (potere, med essere)|Peccato che non ___ venire.|siate potuti / abbiate potuto / siate potute|Venire tager essere, så potere gør det også i omhyggeligt sprog: siate potuti. Abbiate potuto høres også.
Jeg er ked af, at du er blevet syg. (ammalarsi)|Mi dispiace che tu ti ___.|sia ammalato / sia ammalata|Refleksive verber tager essere: ti sia ammalato, eller ammalata til en kvinde.
Jeg er glad for, at du er kommet. (venire)|Sono contento che tu ___.|sia venuto / sia venuta|Venire tager essere: sia venuto.
Det er muligt, at I har taget fejl. (sbagliarsi)|È possibile che vi ___.|siate sbagliati / siate sbagliate|Refleksive verber tager essere: siate sbagliati.
Hun tror, at vi er gået. (andare via)|Crede che ___ via.|siamo andati / siamo andate|Andare tager essere: siamo andati.
Jeg tror, de er faret vild. (perdersi)|Credo che si ___.|siano persi / siano perduti / siano perse|Refleksive verber tager essere: siano persi.
Læreren tror, at jeg ikke har læst. (studiare)|Il professore pensa che io non ___.|abbia studiato|Io har samme form som tu og lui: abbia studiato.
Hun er ked af, at vi ikke har ringet. (chiamare)|Le dispiace che non ___.|abbiamo chiamato / l'abbiamo chiamata|Vi-formen er den samme som i passato prossimo: abbiamo chiamato.`,
  },
  {
    id: 'congiuntivo-imperfetto', title: 'Congiuntivo i fortiden: formerne', sub: 'che io parlassi, fosse, avessero',
    short: 'Den bruges efter et udtryk i fortiden (pensavo che …) og efter «hvis» om noget tænkt. Formerne er regelmæssige: næsten alle har -ss-.',
    steps: ['Tag grundformen uden -re: parla-, vede-, apri-.', 'Sæt endelserne på: -ssi, -ssi, -sse, -ssimo, -ste, -ssero.', 'Jeg og du har samme form.', 'Lær de få uregelmæssige: fossi, dessi, stessi, facessi, dicessi, bevessi.'],
    table: `Person|cantare|potere|uscire|essere
io|cantassi|potessi|uscissi|fossi
tu|cantassi|potessi|uscissi|fossi
lui, lei|cantasse|potesse|uscisse|fosse
noi|cantassimo|potessimo|uscissimo|fossimo
voi|cantaste|poteste|usciste|foste
loro|cantassero|potessero|uscissero|fossero`,
    table2: `#Uregelmæssige
Verbum|io, tu|lui, lei
dare|dessi|desse
stare|stessi|stesse
fare|facessi|facesse
dire|dicessi|dicesse
bere|bevessi|bevesse`,
    examples: `Pensavo che fosse tardi.|Jeg troede, det var sent.
Volevo che tu venissi.|Jeg ville have, at du kom.`,
    more: ['Efter vorrei che bruger man også denne tid, selv om det handler om nu: vorrei che tu fossi qui.', 'Magari + denne form er et ønske: magari fosse vero!', 'Come se (som om) kræver den altid: parla come se sapesse tutto.', 'Trykket ligger på vokalen før -ss-: parlAssi, parlAssimo.'],
    ex: `Jeg troede, du var hjemme. (essere)|Credevo che tu ___ a casa.|fossi|Credevo står i fortiden, og du = fossi.
Jeg ville have, at hun kom med. (venire)|Volevo che ___ con me.|venisse|Hun-formen af venire: veni- + sse = venisse.
Jeg håbede, de havde tid. (avere)|Speravo che ___ tempo.|avessero|De-formen af avere: avessero.
Jeg ville ønske, du var her. (essere)|Vorrei che tu ___ qui.|fossi|Efter vorrei che bruges denne tid, også om nu: fossi.
Han taler, som om han vidste alt. (sapere)|Parla come se ___ tutto.|sapesse|Come se kræver altid congiuntivo i fortiden: sapesse.
Det var vigtigt, at vi talte sammen. (parlare)|Era importante che ___.|parlassimo / ci parlassimo|Vi-formen: parla- + ssimo = parlassimo.
Jeg troede, du drak kaffen sød. (bere)|Pensavo che tu ___ il caffè dolce.|bevessi|Bere bygger på beve-: bevessi.
Lægen ville have, at jeg holdt op med at ryge. (smettere)|Il medico voleva che io ___ di fumare.|smettessi|Jeg-formen: smette- + ssi = smettessi.
De troede, at vi spiste morgenmad på hotellet. (fare)|Pensavano che ___ colazione in albergo.|facessimo|Fare bygger på face-, og vi = facessimo.
Gid det var sandt! (essere)|Magari ___ vero!|fosse|Magari + congiuntivo i fortiden er et ønske: fosse.
Hun håbede, at I sagde ja. (dire)|Sperava che voi ___ di sì.|diceste|Dire bygger på dice-: I = diceste.
Det var umuligt, at de kunne se os. (potere)|Era impossibile che ___ vederci.|potessero|De-formen: pote- + ssero = potessero.
Hun troede, at jeg talte spansk. (parlare)|Credeva che io ___ spagnolo.|parlassi|Io og tu har samme form, så pronomenet bliver stående: parlassi.
Jeg ville have, at du skrev til hende. (scrivere)|Volevo che tu le ___.|scrivessi|Verber på -ere: -essi. Altså scrivessi.
Jeg troede, at I boede i Milano. (abitare)|Pensavo che ___ a Milano.|abitaste|I-formen ender på -ste: abitaste.
De ville have, at jeg blev. (restare)|Volevano che io ___.|restassi / rimanessi|Verber på -are: -assi. Altså restassi.
Hun talte, som om hun havde ret. (avere)|Parlava come se ___ ragione.|avesse|Efter come se står congiuntivo imperfetto eller trapassato: avesse.
Det var bedre, at du gav ham pengene. (dare)|Era meglio che tu gli ___ i soldi.|dessi|Dare er uregelmæssigt: dessi.
Jeg håbede, at du havde det bedre. (stare)|Speravo che tu ___ meglio.|stessi|Stare er uregelmæssigt: stessi.
Jeg troede ikke, at de kom så tidligt. (venire)|Non credevo che ___ così presto.|venissero|De-formen ender på -ssero: venissero.
Min mor ville have, at vi sov. (dormire)|Mia madre voleva che ___.|dormissimo|Vi-formen ender på -ssimo: dormissimo.
Gid jeg talte italiensk som dig! (parlare)|Magari ___ l’italiano come te!|parlassi|Magari + congiuntivo imperfetto er et ønske: parlassi.`,
  },
  {
    id: 'congiuntivo-trapassato', title: 'At noget havde været: congiuntivo trapassato', sub: 'che fosse partito, che avesse visto',
    short: 'Når noget var sket endnu tidligere, sætter du fossi eller avessi foran participiet: pensavo che fosse partito (jeg troede, han var rejst).',
    steps: ['Står det første led i fortiden? Pensavo, credevo, speravo …', 'Skete det andet før det? Så brug avessi eller fossi + participium.', 'Skete det samtidig? Så er det den enkle form: pensavo che fosse a casa.'],
    table: `Person|finire|tornare
io, tu|avessi finito|fossi tornato/a
lui, lei|avesse finito|fosse tornato/a
noi|avessimo finito|fossimo tornati/e
voi|aveste finito|foste tornati/e
loro|avessero finito|fossero tornati/e`,
    examples: `Pensavo che avessi già mangiato.|Jeg troede, du allerede havde spist.
Era strano che non fosse venuta.|Det var mærkeligt, at hun ikke var kommet.`,
    more: ['Den bruges også i «hvis jeg havde vidst det»: se l’avessi saputo. Det øver du i et senere emne.', 'Magari avessi studiato di più! er en fortrydelse: gid jeg havde læst mere.', 'Come se + denne tid: som om noget var sket: era pallido come se avesse visto un fantasma.'],
    ex: `Jeg troede, at du var rejst. (partire)|Pensavo che tu ___.|fossi partito / fossi partita|Rejsen lå før tanken, og partire tager essere: fossi partito, eller partita til en kvinde.
Vi troede, I havde spist. (mangiare)|Credevamo che ___.|aveste mangiato / aveste già mangiato|Aveste mangiato: I = aveste, og mangiare tager avere.
Det var mærkeligt, at ingen havde set ham. (vedere)|Era strano che nessuno lo ___.|avesse visto|Nessuno er ental: avesse visto.
Jeg håbede, at de havde fundet hotellet. (trovare)|Speravo che ___ l’albergo.|avessero trovato|Avessero trovato: de = avessero, og trovare tager avere.
Hun så ud, som om hun havde grædt. (piangere)|Sembrava che ___.|avesse pianto|Piangere har participiet pianto: avesse pianto.
Jeg vidste ikke, om hun var hjemme. Jeg troede, hun var på arbejde. (samtidig, essere)|Credevo che ___ al lavoro.|fosse|Det skete samtidig, så her er den enkle form: fosse.
Gid jeg havde vidst det! (sapere)|Magari l’___!|avessi saputo|Et ønske om noget, der er forbi: avessi saputo.
Han var bleg, som om han havde set et spøgelse. (vedere)|Era pallido come se ___ un fantasma.|avesse visto|Come se + noget, der var sket før: avesse visto.
Vi var bange for, at pigerne var gået vild. (perdersi)|Avevamo paura che le ragazze si ___.|fossero perse / fossero perdute|Refleksivt verbum tager essere, og pigerne er hunkøn flertal: fossero perse.
Jeg troede ikke, det var blevet så sent. (diventare)|Non pensavo che ___ così tardi.|fosse diventato / si fosse fatto|Diventare tager essere: fosse diventato. Man siger også si fosse fatto tardi.
Hun troede, at jeg havde glemt det. (dimenticare)|Credeva che io l’___.|avessi dimenticato|Dimenticare tager avere: avessi dimenticato.
Jeg troede, at du havde læst brevet. (leggere)|Pensavo che tu ___ la lettera.|avessi letto|Tu har samme form som io: avessi letto.
De troede, at vi var gået. (uscire)|Credevano che ___.|fossimo usciti / fossimo uscite|Uscire tager essere: fossimo usciti.
Jeg vidste ikke, at I var kommet. Jeg troede, I var blevet hjemme. (restare)|Credevo che ___ a casa.|foste restati / foste rimasti / foste restate / foste rimaste|Restare tager essere: foste restati.
Gid vi havde købt det! (comprare)|Magari l’___!|avessimo comprato / avessimo comprata|Magari om noget, der ikke skete: avessimo comprato.`,
  },
  {
    id: 'concordanza', title: 'Hvilken tid skal det være?', sub: 'Tiderne følges ad',
    short: 'Tiden i det andet led afhænger af to ting: om det første led er nutid eller fortid, og om det andet sker før, samtidig eller senere.',
    steps: ['Er det første led nu (penso) eller i fortiden (pensavo)?', 'Sker det andet samtidig, før eller senere?', 'Find feltet i tabellen.', 'Kræver det første led ikke congiuntivo, følger du samme tanke med de almindelige tider.'],
    table: `Første led|Før|Samtidig|Senere
penso che|abbia vinto|vinca|vinca, vincerà
pensavo che|avesse vinto|vincesse|avrebbe vinto
so che|ha vinto|vince|vincerà
sapevo che|aveva vinto|vinceva|avrebbe vinto`,
    examples: `Penso che abbia ragione.|Jeg tror, han har ret.
Pensavo che avesse ragione.|Jeg troede, han havde ret.
Sapevo che avrebbe vinto.|Jeg vidste, at han ville vinde.`,
    more: ['«Ville» om fremtid set fra fortiden er på italiensk condizionale i fortiden: ha detto che sarebbe venuto. Dansk leder tit til den forkerte form verrebbe.', 'Vorrei tæller som fortid: vorrei che tu venissi.', 'Passato prossimo kan tælle som nu, når virkningen stadig gælder: ho sempre pensato che sia giusto.'],
    ex: `Jeg tror, hun er træt. (essere)|Penso che ___ stanca.|sia|Nu + samtidig: congiuntivo presente, sia.
Jeg troede, hun var træt. (samtidig, essere)|Pensavo che ___ stanca.|fosse|Fortid + samtidig: fosse.
Jeg tror, hun har arbejdet for meget. (lavorare)|Penso che ___ troppo.|abbia lavorato|Nu + før: abbia lavorato.
Jeg troede, hun havde arbejdet for meget. (lavorare)|Pensavo che ___ troppo.|avesse lavorato|Fortid + før: avesse lavorato.
Jeg vidste, at du ville komme. (venire)|Sapevo che ___.|saresti venuto / saresti venuta|Fremtid set fra fortiden er condizionale i fortiden: saresti venuto.
Han sagde, at han ville ringe. (chiamare)|Ha detto che ___.|avrebbe chiamato / mi avrebbe chiamato|Dansk siger «ville ringe». Italiensk siger avrebbe chiamato, ikke chiamerebbe.
Jeg vil have, at I hører efter. (ascoltare)|Voglio che ___.|ascoltiate / mi ascoltiate|Nu + samtidig: ascoltiate.
Jeg ville gerne have, at I hørte efter. (ascoltare)|Vorrei che ___.|ascoltaste / mi ascoltaste|Vorrei tæller som fortid: ascoltaste.
Jeg vidste, at de var gift. (samtidig, essere)|Sapevo che ___ sposati.|erano|Sapere er en kendsgerning, så her er det den almindelige imperfetto: erano.
Det var nødvendigt, at nogen hjalp dem. (aiutare)|Era necessario che qualcuno li ___.|aiutasse|Fortid + samtidig, og det kræver congiuntivo: aiutasse.`,
  },
  {
    id: 'ipotetico-2', title: 'Hvis jeg var rig', sub: 'Se fossi ricco, comprerei …',
    short: 'Om noget tænkt eller lidet sandsynligt: se + congiuntivo i fortiden, og condizionale i det andet led.',
    steps: ['Sæt congiuntivo i fortiden efter se: se avessi tempo.', 'Sæt condizionale i det andet led: verrei.', 'Rækkefølgen er fri: verrei, se avessi tempo.', 'Husk: aldrig condizionale lige efter se, når det betyder «hvis».'],
    table: `Hvis …|… så|Dansk
se avessi fame|mangerei|hvis jeg var sulten, spiste jeg
se fossi in te|aspetterei|hvis jeg var dig, ville jeg vente
se potessi|resterei|hvis jeg kunne, blev jeg
se vincessimo|faremmo festa|hvis vi vandt, holdt vi fest`,
    examples: `Se fossi in te, aspetterei.|Hvis jeg var dig, ville jeg vente.
Che cosa faresti se vincessi un milione?|Hvad ville du gøre, hvis du vandt en million?`,
    more: ['Se fossi in te er den faste måde at give et råd på.', 'Magari + congiuntivo kan stå alene, uden et andet led.', 'I hverdagstale hører man imperfetto i begge led: se potevo, venivo. Det er uformelt.', 'Forskellen på se ho tempo, vengo og se avessi tempo, verrei er, hvor sandsynligt det er.'],
    ex: `Hvis jeg havde tid, ville jeg lære arabisk. (avere)|Se ___ tempo, imparerei l’arabo.|avessi|Efter se står congiuntivo i fortiden: avessi.
Hvis jeg var dig, ville jeg tage toget. (prendere)|Se fossi in te, ___ il treno.|prenderei|Hovedleddet står i condizionale: prenderei.
Hvis vi boede ved havet, ville vi bade hver dag. (vivere)|Se ___ al mare, faremmo il bagno ogni giorno.|vivessimo / abitassimo|Vi-formen efter se: vivessimo.
Hvad ville du gøre, hvis du vandt? (fare)|Che cosa ___ se vincessi?|faresti|Hovedleddet i condizionale, og du = faresti.
Hvis det ikke regnede, gik vi en tur. (piovere)|Se non ___, faremmo una passeggiata.|piovesse|Efter se: piovesse.
Hvis de kendte hinanden bedre, ville de være venner. (essere)|Se si conoscessero meglio, ___ amici.|sarebbero|Hovedleddet i condizionale, og de = sarebbero.
Hvis huset var større, kunne I bo her. (essere)|Se la casa ___ più grande, potreste stare qui.|fosse|Efter se: fosse.
Jeg ville hjælpe dig, hvis jeg kunne. (potere)|Ti aiuterei, se ___.|potessi|Selv om se-leddet står sidst, er det congiuntivo: potessi.
Hvis hun vidste det, ville hun blive vred. (sapere)|Se lo ___, si arrabbierebbe.|sapesse|Efter se: sapesse.
Hvis I talte langsommere, ville jeg forstå mere. (parlare)|Se ___ più piano, capirei di più.|parlaste|I-formen efter se: parlaste.
Hvis jeg boede her, ville jeg have en båd. (abitare)|Se ___ qui, avrei una barca.|abitassi / vivessi|Efter se står congiuntivo imperfetto: abitassi.
Hvis du kom, ville jeg blive glad. (venire)|Se ___, sarei contento.|venissi|Efter se står congiuntivo imperfetto: venissi.
Ville I købe det, hvis I havde pengene? (comprare)|Lo ___, se aveste i soldi?|comprereste|Følgen står i condizionale: comprereste.
Hvis de sagde sandheden, ville vi vide det. (dire)|Se ___ la verità, lo sapremmo.|dicessero|Dire danner formen af dic-: dicessero.`,
  },
  {
    id: 'ipotetico-3', title: 'Hvis jeg havde vidst det', sub: 'Se l’avessi saputo, sarei venuto',
    short: 'Om noget, der er forbi og ikke kan laves om: se + avessi eller fossi + participium, og avrei eller sarei + participium i det andet led.',
    steps: ['Efter se: avessi eller fossi + participium.', 'I det andet led: avrei eller sarei + participium.', 'Vælg avere eller essere for hvert verbum for sig.', 'Gælder følgen stadig nu, står det andet led i den enkle form: sarei ricco.'],
    table: `Hvis … havde|… så havde|Dansk
se avessi dormito|sarei uscito|hvis jeg havde sovet, var jeg gået ud
se fosse venuta|l’avrei vista|hvis hun var kommet, havde jeg set hende
se aveste chiesto|avremmo risposto|hvis I havde spurgt, havde vi svaret
se avessi studiato|ora sarei medico|hvis jeg havde læst, var jeg læge nu`,
    examples: `Se avessi saputo, sarei rimasto.|Hvis jeg havde vidst det, var jeg blevet.
Se non avesse piovuto, saremmo andati al mare.|Hvis det ikke havde regnet, var vi taget til stranden.`,
    more: ['I hverdagstale siger mange se lo sapevo, venivo. Det er almindeligt, men uformelt.', 'Blandingen «hvis … dengang, så … nu» er helt normal: se avessi preso il treno, adesso sarei a casa.', 'Omvendt går også: se fossi più paziente, avrei aspettato.'],
    ex: `Hvis jeg havde vidst det, var jeg kommet. (sapere)|Se l’___, sarei venuto.|avessi saputo|Efter se om noget, der er forbi: avessi saputo.
Hvis du havde ringet, havde jeg hentet dig. (venire a prendere)|Se avessi chiamato, ___ a prenderti.|sarei venuto / sarei venuta|Venire tager essere: sarei venuto.
Hvis vi var taget af sted før, havde vi nået toget. (partire)|Se ___ prima, avremmo preso il treno.|fossimo partiti / fossimo partite|Partire tager essere, og vi = fossimo partiti.
Hvis det ikke havde regnet, havde vi spist udenfor. (mangiare)|Se non avesse piovuto, ___ fuori.|avremmo mangiato|Avremmo mangiato: hovedleddet: avremmo + participium.
Hvis hun havde læst medicin, ville hun være læge nu. (essere)|Se avesse studiato medicina, ora ___ medico.|sarebbe|Følgen gælder nu. Så er det den enkle form: sarebbe.
Hvis I havde spurgt, havde de hjulpet jer. (chiedere)|Se ___, vi avrebbero aiutato.|aveste chiesto|Aveste chiesto: I = aveste, og chiedere har participiet chiesto.
Hvad ville du have gjort i mit sted? (fare)|Che cosa ___ al posto mio?|avresti fatto|Hovedleddet kan stå alene: avresti fatto.
Hvis de havde set skiltet, var de stoppet. (vedere)|Se ___ il cartello, si sarebbero fermati.|avessero visto|Avessero visto: de = avessero, og vedere har participiet visto.
Hvis jeg var mere tålmodig, havde jeg ventet. (sådan er jeg altid, essere)|Se ___ più paziente, avrei aspettato.|fossi|Det er en egenskab, der stadig gælder: den enkle form fossi.
Uden din hjælp havde jeg ikke klaret det. (farcela)|Senza il tuo aiuto non ce l’___.|avrei fatta|«Uden» erstatter hele hvis-leddet. Farcela giver participiet fatta: avrei fatta.
Hvis jeg ikke var gået ud, havde jeg ikke mødt dig. (uscire)|Se non ___, non ti avrei incontrato.|fossi uscito / fossi uscita|Uscire tager essere: fossi uscito.
Hvis I var kommet før, havde I set hende. (vedere)|Se foste venuti prima, l’___.|avreste vista / avreste visto|Følgen står i condizionale passato: avreste vista.
Hvis du havde spist noget, var du ikke besvimet. (svenire)|Se avessi mangiato qualcosa, non ___.|saresti svenuto / saresti svenuta|Svenire tager essere: saresti svenuto.`,
  },
  {
    id: 'condizionale-passato', title: 'Jeg skulle have, jeg ville gerne have', sub: 'avrei dovuto, sarei voluto andare',
    short: 'Condizionale i fortiden er «ville have» og «skulle have». Den bruges om fortrydelse, om ønsker der ikke blev til noget, og om fremtid set fra fortiden.',
    steps: ['Bøj avere eller essere i condizionale: avrei, sarei.', 'Sæt participiet bagefter: avrei comprato, sarei uscito.', '«Burde have» er avrei dovuto + grundform.', '«Kunne have» er avrei potuto + grundform.'],
    table: `Dansk|Italiensk
jeg ville have købt den|l’avrei comprata
jeg burde have ringet|avrei dovuto chiamare
du kunne have sagt det|avresti potuto dirlo
jeg ville gerne have set det|avrei voluto vederlo
han sagde, at han ville skrive|ha detto che avrebbe scritto`,
    examples: `Avrei dovuto prenotare.|Jeg burde have reserveret.
Mi sarebbe piaciuto restare.|Jeg ville gerne være blevet.`,
    more: ['Foran et verbum, der tager essere, bruger omhyggeligt sprog også essere ved dovere, potere og volere: sarei dovuto partire. Avrei dovuto partire høres også.', 'Mi sarebbe piaciuto er en høflig måde at være ked af noget på.', 'I aviser betyder den «angiveligt»: l’uomo sarebbe fuggito. Det kommer på C1.'],
    ex: `Jeg burde have reserveret et bord. (dovere)|___ prenotare un tavolo.|avrei dovuto|Prenotare tager avere: avrei dovuto + grundform.
Du kunne have sagt det til mig! (potere)|___ dirmelo!|avresti potuto / potevi|Dire tager avere, og du = avresti potuto. I tale hører man også potevi dirmelo.
Jeg ville gerne have set koncerten. (volere)|___ vedere il concerto.|avrei voluto|Et ønske, der ikke blev til noget: avrei voluto.
Hun sagde, at hun ville komme. (venire)|Ha detto che ___.|sarebbe venuta|Fremtid set fra fortiden, og venire tager essere: sarebbe venuta.
Vi ville gerne være blevet længere. (piacere)|Ci ___ restare di più.|sarebbe piaciuto|Piacere tager essere, og det, vi kunne lide, er verbet restare: sarebbe piaciuto.
De lovede, at de ville skrive. (scrivere)|Hanno promesso che ___.|avrebbero scritto / ci avrebbero scritto|Avrebbero scritto: de = avrebbero, og scrivere har participiet scritto.
Jeg ville have købt den røde taske. (comprare)|Io ___ la borsa rossa.|avrei comprato|Avrei comprato: jeg = avrei, og comprare tager avere.
I burde have ventet. (dovere)|___ aspettare.|avreste dovuto|Aspettare tager avere, og I = avreste dovuto.
Jeg var sikker på, at du ville vinde. (vincere)|Ero sicuro che ___.|avresti vinto|Fremtid set fra fortiden: avresti vinto.
Han ville aldrig have gjort det. (fare)|Non l’___ mai fatto.|avrebbe|Hjælpeverbet i condizionale: avrebbe. Mai står før participiet.
Vi ville være kommet, men vi havde arbejde. (venire)|___, ma dovevamo lavorare.|saremmo venuti / saremmo venute|Venire tager essere: saremmo venuti.
De kunne have ringet. (potere)|___ telefonare.|avrebbero potuto / potevano|Telefonare tager avere: avrebbero potuto.
Hvad ville I have sagt? (dire)|Che cosa ___?|avreste detto|Dire tager avere: avreste detto.
Jeg ville være gået, men det regnede. (andare)|Ci ___, ma pioveva.|sarei andato / sarei andata|Andare tager essere: sarei andato.`,
  },
  {
    id: 'connettivi-congiuntivo', title: 'Selv om, for at, medmindre', sub: 'benché, affinché, purché, prima che …',
    short: 'Nogle bindeord kræver altid congiuntivo. De viser indrømmelse, formål, betingelse eller noget, der ikke er sket endnu.',
    steps: ['Lær ordene i grupper: «selv om», «for at», «forudsat at», «medmindre», «før», «uden at».', 'Sæt congiuntivo efter dem.', 'Er det samme person i begge led, bruger du grundform: prima di uscire, per vedere, senza parlare.', 'Anche se betyder også «selv om», men tager normalt den almindelige form.'],
    table: `Ord|Dansk|Eksempel
benché, sebbene, nonostante|selv om|benché sia tardi
affinché, perché|for at|perché tu capisca
purché, a condizione che|forudsat at|purché torni presto
a meno che non|medmindre|a meno che non piova
prima che|før|prima che chiuda
senza che|uden at|senza che nessuno lo veda
nel caso che|i tilfælde af at|nel caso che arrivi`,
    examples: `Esco benché piova.|Jeg går ud, selv om det regner.
Telefono prima che sia tardi.|Jeg ringer, før det bliver for sent.`,
    more: ['Perché betyder «fordi» med almindelig form og «for at» med congiuntivo.', 'Non efter a meno che er fast og betyder ikke «ikke».', 'Dopo che (efter at) tager den almindelige form: dopo che è partito.', 'Står hovedleddet i fortiden, skifter congiuntivo også til fortid: benché piovesse.'],
    ex: `Jeg går ud, selv om det er koldt. (ikke anche se)|Esco ___ faccia freddo.|sebbene / benché / nonostante / malgrado|Faccia er congiuntivo, så det kan ikke være anche se. Sebbene, benché og nonostante passer alle.
Selv om han er ung, ved han meget. (essere)|Benché ___ giovane, sa molte cose.|sia|Benché kræver congiuntivo: sia.
Jeg taler langsomt, for at du kan forstå. (capire)|Parlo piano perché tu ___.|capisca|Perché med congiuntivo betyder «for at»: capisca.
Du må gerne tage bilen, forudsat at du er hjemme klokken ti.|Puoi prendere la macchina, ___ torni alle dieci.|purché / a condizione che / a patto che|«Forudsat at» er purché, og torni er congiuntivo.
Vi tager til stranden, medmindre det regner. (piovere)|Andiamo al mare, a meno che non ___.|piova|A meno che non kræver congiuntivo: piova. Non betyder ikke «ikke» her.
Lad os gå, før det bliver mørkt. (fare)|Andiamo via prima che ___ buio.|faccia / si faccia|Prima che kræver congiuntivo: faccia.
Før jeg går, lukker jeg vinduerne. (samme person, uscire)|Prima ___, chiudo le finestre.|di uscire / di andare|Di uscire: samme person i begge led: prima di + grundform.
Hun gik, uden at nogen så det. (accorgersi)|È uscita ___ nessuno se ne accorgesse.|senza che|«Uden at» med en ny person er senza che + congiuntivo.
Selv om det regnede, gik vi ud. (piovere)|Nonostante ___, siamo usciti.|piovesse|Hovedleddet er i fortiden, så congiuntivo er det også: piovesse.
Selv om det er dyrt, køber jeg det. (anche se, essere)|Anche se ___ caro, lo compro.|è|Anche se tager den almindelige form om noget virkeligt: è.`,
  },
  {
    id: 'passato-remoto', title: 'Passato remoto: fortællingens tid', sub: 'andò, disse, nacque',
    short: 'Passato remoto bruges om afsluttede begivenheder, især i romaner og historie: Garibaldi arrivò a Palermo. På Sicilien bruges den også i tale.',
    steps: ['Lær mest at genkende han-formen og de-formen, for det er dem, du møder i bøger.', 'Regelmæssige verber: -ò, -é, -ì i han-formen og -arono, -erono, -irono i de-formen.', 'Mange verber på -ere er uregelmæssige i jeg, han og de: presi, prese, presero.', 'Omgivelser og vaner står stadig i imperfetto.'],
    table: `Person|arrivare|credere|partire|prendere
io|arrivai|credei, credetti|partii|presi
tu|arrivasti|credesti|partisti|prendesti
lui, lei|arrivò|credé, credette|partì|prese
noi|arrivammo|credemmo|partimmo|prendemmo
voi|arrivaste|credeste|partiste|prendeste
loro|arrivarono|crederono, credettero|partirono|presero`,
    table2: `#Uregelmæssige
Verbum|io|lui, lei|loro
essere|fui|fu|furono
avere|ebbi|ebbe|ebbero
fare|feci|fece|fecero
dire|dissi|disse|dissero
venire|venni|venne|vennero
vedere|vidi|vide|videro
mettere|misi|mise|misero
leggere|lessi|lesse|lessero
scrivere|scrissi|scrisse|scrissero
chiedere|chiesi|chiese|chiesero
rispondere|risposi|rispose|risposero
chiudere|chiusi|chiuse|chiusero
decidere|decisi|decise|decisero
rimanere|rimasi|rimase|rimasero
conoscere|conobbi|conobbe|conobbero
tenere|tenni|tenne|tennero
bere|bevvi|bevve|bevvero
nascere|nacqui|nacque|nacquero
vivere|vissi|visse|vissero
sapere|seppi|seppe|seppero
volere|volli|volle|vollero
stare|stetti|stette|stettero
dare|diedi|diede|diedero`,
    examples: `Dante nacque a Firenze.|Dante blev født i Firenze.
Aprì la porta e vide il mare.|Hun åbnede døren og så havet.`,
    more: ['I Norditalien bruger man i tale næsten kun passato prossimo. På Sicilien hører du passato remoto om noget, der skete for kort tid siden.', 'Jeg-formen har samme stamme som han og de ved de uregelmæssige: presi, prese, presero. Du, vi og I er regelmæssige: prendesti.', 'I en avis eller en samtale om i går er passato prossimo det sikre valg.'],
    ex: `Goethe kom til Palermo i 1787. (arrivare)|Goethe ___ a Palermo nel 1787.|arrivò|Verber på -are får -ò i han-formen: arrivò.
Han blev født i Agrigento. (nascere)|___ ad Agrigento.|nacque|Nascere er uregelmæssigt: nacque.
Normannerne byggede mange kirker. (costruire)|I Normanni ___ molte chiese.|costruirono|Verber på -ire får -irono i de-formen: costruirono.
Kongen sagde nej. (dire)|Il re ___ di no.|disse|Dire er uregelmæssigt: disse.
Hun tog brevet og læste det. (prendere)|___ la lettera e la lesse.|prese|Prendere er uregelmæssigt i han/hun-formen: prese.
De så en by af guld. (vedere)|___ una città d’oro.|videro|Vedere er uregelmæssigt: videro.
Han skrev romanen på to år. (scrivere)|___ il romanzo in due anni.|scrisse|Scrivere er uregelmæssigt: scrisse.
Det var en lang krig. (essere)|___ una guerra lunga.|fu|Essere: fu, uden accent.
De boede i Palermo hele livet. (vivere)|___ a Palermo tutta la vita.|vissero|Vivere er uregelmæssigt: vissero.
Mens det regnede, kom en fremmed ind. (entrare)|Mentre pioveva, ___ uno straniero.|entrò|Regnen er baggrund i imperfetto, og begivenheden står i passato remoto: entrò.
Børnene gjorde intet. (fare)|I bambini non ___ niente.|fecero|Fare er uregelmæssigt: fecero.
Dronningen ville se haven. (volere)|La regina ___ vedere il giardino.|volle|Volere er uregelmæssigt: volle.
Jeg blev født på en ø. (nascere)|___ su un’isola.|nacqui|Io-formen af nascere: nacqui.
Jeg så hende kun én gang. (vedere)|La ___ solo una volta.|vidi|Io-formen af vedere: vidi.
Jeg gjorde alt, hvad jeg kunne. (fare)|___ tutto quello che potevo.|feci|Io-formen af fare: feci.
Jeg sagde ja med det samme. (dire)|___ subito di sì.|dissi|Io-formen af dire: dissi.
Jeg var bange. (avere)|___ paura.|ebbi|Io-formen af avere: ebbi.
Jeg gik ind og satte mig. (entrare)|___ e mi sedetti.|entrai|Regelmæssige verber på -are får -ai: entrai.
Hun lagde brevet på bordet. (mettere)|___ la lettera sul tavolo.|mise|Mettere er uregelmæssigt: mise.
Kongen læste brevet og tav. (leggere)|Il re ___ la lettera e tacque.|lesse|Leggere er uregelmæssigt: lesse.
Hun spurgte, hvor han var. (chiedere)|___ dove fosse.|chiese|Chiedere er uregelmæssigt: chiese.
Ingen svarede. (rispondere)|Nessuno ___.|rispose|Rispondere er uregelmæssigt: rispose.
Hun lukkede døren stille. (chiudere)|___ piano la porta.|chiuse|Chiudere er uregelmæssigt: chiuse.
Han blev alene i huset. (rimanere)|___ solo in casa.|rimase|Rimanere er uregelmæssigt: rimase.
De besluttede at rejse. (decidere)|___ di partire.|decisero|De-formen af decidere: decisero.
I Palermo lærte han sin kone at kende. (conoscere)|A Palermo ___ sua moglie.|conobbe|Conoscere er uregelmæssigt: conobbe.
Hun holdt fast i hans hånd. (tenere)|Gli ___ la mano.|tenne|Tenere er uregelmæssigt: tenne.
Han drak vinen i ét drag. (bere)|___ il vino d’un fiato.|bevve|Bere er uregelmæssigt: bevve.
Dronningen døde ung. (morire)|La regina ___ giovane.|morì|Morire er regelmæssigt her: morì.
De kom om natten. (venire)|___ di notte.|vennero|De-formen af venire: vennero.
De skrev til kongen. (scrivere)|___ al re.|scrissero|De-formen af scrivere: scrissero.
De solgte huset. (vendere)|___ la casa.|vendettero / venderono|Verber på -ere har to former i flertal: vendettero er mest almindelig.`,
  },
  {
    id: 'discorso-passato', title: 'Han sagde, at han ville: gengiv i fortiden', sub: 'ha detto che era, che sarebbe venuto',
    short: 'Står «sagde» i fortiden, rykker tiderne et skridt tilbage, omtrent som på dansk: «Jeg er træt» bliver til ha detto che era stanco.',
    steps: ['Presente bliver til imperfetto: sono → era.', 'Passato prossimo bliver til trapassato: ho visto → aveva visto.', 'Futuro bliver til condizionale i fortiden: verrò → sarebbe venuto.', 'Bydeform bliver til di + grundform: ha detto di aspettare.'],
    table: `Han sagde|Du fortæller
«Ho sonno.»|Ha detto che aveva sonno.
«Ho perso il treno.»|Ha detto che aveva perso il treno.
«Arriverò domani.»|Ha detto che sarebbe arrivato il giorno dopo.
«Entra!»|Mi ha detto di entrare.
«Hai freddo?»|Mi ha chiesto se avevo freddo.`,
    table2: `#Tid og sted flytter også
Før|Bliver til
oggi|quel giorno
ieri|il giorno prima
domani|il giorno dopo
qui|lì
questo|quello
fa|prima`,
    examples: `Ha detto che aveva sonno.|Hun sagde, at hun var søvnig.
Mi ha chiesto dove abitavo.|Han spurgte, hvor jeg boede.`,
    more: ['Gælder det stadig, kan man beholde presente: ha detto che abita a Roma.', 'Imperfetto bliver stående: «Ero a casa» → ha detto che era a casa.', 'Efter ha chiesto se kan man i skrift også bruge congiuntivo: mi ha chiesto se avessi fame.'],
    ex: `«Jeg er træt.» Hun sagde, at hun var træt. (essere)|Ha detto che ___ stanca.|era|Presente rykker til imperfetto: era.
«Jeg har mistet nøglerne.» Han sagde, at han havde mistet nøglerne. (perdere)|Ha detto che ___ le chiavi.|aveva perso|Passato prossimo rykker til trapassato: aveva perso.
«Jeg kommer i morgen.» Han sagde, at han ville komme dagen efter. (venire)|Ha detto che ___ il giorno dopo.|sarebbe venuto|Futuro rykker til condizionale i fortiden: sarebbe venuto.
«Vent her!» Hun bad mig vente dér.|Mi ha detto ___ lì.|di aspettare / di aspettarla|Bydeform bliver til di + grundform: di aspettare.
«Er du sulten?» Han spurgte, om jeg var sulten. (avere)|Mi ha chiesto se ___ fame.|avevo / avessi|Presente rykker til imperfetto: avevo. I skrift kan man også sige avessi.
«Jeg så ham i går.» Hun sagde, at hun havde set ham dagen før.|Ha detto che l’aveva visto il giorno ___.|prima|«I går» bliver til «dagen før»: il giorno prima.
«Vi bor her.» De sagde, at de boede dér.|Hanno detto che abitavano ___.|lì / là|«Her» bliver til «dér», når man fortæller det et andet sted: lì.
«Hvor arbejder du?» Hun spurgte, hvor jeg arbejdede. (lavorare)|Mi ha chiesto dove ___.|lavoravo / lavorassi|Spørgeordet bliver, og tiden rykker til imperfetto: lavoravo.
«Vi ringer til dig.» De lovede, at de ville ringe til mig. (chiamare)|Hanno promesso che mi ___.|avrebbero chiamato|Futuro rykker til condizionale i fortiden: avrebbero chiamato.
«Gå ikke ud!» Lægen sagde, at jeg ikke måtte gå ud.|Il medico mi ha detto ___ uscire.|di non|En opfordring med «ikke»: di non + grundform.`,
  },
  {
    id: 'causativo', title: 'Få nogen til at, lade nogen', sub: 'fare riparare, lasciare entrare',
    short: 'Fare + grundform betyder, at man får noget gjort, eller får nogen til noget: faccio riparare la bici. Lasciare + grundform betyder at lade nogen gøre noget.',
    steps: ['Bøj fare eller lasciare, og sæt grundformen lige efter.', 'Er der kun én person, står den i akkusativ: lo faccio ridere.', 'Er der både en person og en ting, kommer personen i dativ: gli faccio leggere il libro.', 'Gør man det for sin egen skyld, hedder det farsi: mi faccio tagliare i capelli.'],
    table: `Udtryk|Dansk
far riparare la macchina|få bilen repareret
far ridere qualcuno|få nogen til at grine
far vedere qualcosa a qualcuno|vise nogen noget
far entrare qualcuno|lukke nogen ind
lasciar stare|lade være
farsi tagliare i capelli|blive klippet`,
    examples: `Mi fai ridere.|Du får mig til at grine.
Lasciami parlare!|Lad mig tale!`,
    more: ['Fare mister tit sit e foran grundformen: far vedere.', 'Pronomenet står foran fare: lo faccio entrare, men bagpå bydeformen: fammi vedere!', 'Den, der udfører det, kan også stå med da: mi faccio aiutare da un amico.', 'Lasciare kan også følges af che + congiuntivo: lascia che parli.'],
    ex: `Jeg får bilen repareret i morgen. (riparare)|Domani ___ la macchina.|faccio riparare / farò riparare|Man gør det ikke selv: fare + grundform, faccio riparare.
Du får mig til at grine! (ridere)|Mi ___!|fai ridere|Få nogen til noget: fare + grundform, fai ridere.
Lad mig tale! (til en ven)|___ parlare!|lasciami / fammi|At lade nogen er lasciare. Pronomenet hænges på bydeformen: lasciami.
Vis mig billedet! (til en ven, far vedere)|___ vedere la foto!|fammi|At vise er far vedere. Bydeformen fa’ + mi bliver til fammi med to m’er.
Hun blev klippet i går. (tagliare)|Ieri si è ___ i capelli.|fatta tagliare|Farsi + grundform, og participiet retter sig efter hende: si è fatta tagliare.
Læreren lader børnene læse en historie. (leggere)|L’insegnante fa leggere una storia ___ bambini.|ai|Der er både en ting (historien) og nogle personer. Så står personerne i dativ: ai bambini.
Jeg lader ham læse brevet.|___ faccio leggere la lettera.|gli|Brevet er akkusativ, så personen står i dativ: gli.
Hun lod os vente i en time. (aspettare)|Ci ha ___ un’ora.|fatto aspettare / fatti aspettare|Lade nogen vente er far aspettare: fatto aspettare.
Lad være! (lad det ligge, til en ven)|Lascia ___!|stare / perdere|Det faste udtryk er lasciar stare eller lasciar perdere.
De lod ikke nogen komme ind. (entrare)|Non hanno ___ nessuno.|lasciato entrare / fatto entrare|At give lov er lasciare + grundform: lasciato entrare.
Hun har fået mig til at vente. (fare)|Mi ___ aspettare.|ha fatto|Få nogen til at er fare + grundform: ha fatto.
Jeg får bygget et hus. (fare)|___ costruire una casa.|faccio / sto facendo|Få noget gjort er fare + grundform: faccio costruire.
Hans forældre lader ham ikke gå ud. (lasciare)|I genitori non lo ___ uscire.|lasciano / fanno|Lade nogen gøre noget er lasciare + grundform: lasciano.`,
  },
  {
    id: 'passivo-andare', title: 'Skal gøres: va fatto', sub: 'andare og venire i passiv',
    short: 'Andare + participium betyder «skal gøres»: il vino va bevuto fresco (vinen skal drikkes kølig). Venire + participium betyder, at noget bliver gjort.',
    steps: ['Skal det gøres, eller er det en regel? Brug va eller vanno.', 'Sker det, uden at det er en pligt? Brug viene eller vengono.', 'Participiet retter sig efter det, det handler om: le pillole vanno prese.', 'Begge bruges kun i de enkle tider: va, andava, andrà.'],
    table: `Italiensk|Dansk
il pesce va mangiato fresco|fisken skal spises frisk
i moduli vanno compilati|blanketterne skal udfyldes
la porta viene chiusa alle dieci|døren bliver lukket klokken ti
la porta è chiusa|døren er lukket
è andato perso|det er gået tabt`,
    examples: `Questo farmaco va preso a stomaco pieno.|Medicinen skal tages på fuld mave.
Le chiese vengono restaurate.|Kirkerne bliver restaureret.`,
    more: ['I passato prossimo har andare en anden betydning: è andato perso, è andato distrutto (gået tabt, ødelagt). Det er ikke en pligt.', '«Skal gøres» kan også hedde deve essere fatto eller si deve fare.', 'Agens kan ikke stå sammen med va: man siger ikke «va fatto da Luca» om en pligt, men deve farlo Luca.'],
    ex: `Tabletterne skal tages efter maden. (prendere)|Le pastiglie ___ prese dopo i pasti.|vanno|En forskrift, og le pastiglie er flertal: vanno.
Hvidvin skal drikkes kold. (bere)|Il vino bianco va ___ freddo.|bevuto|Participiet af bere er bevuto og retter sig efter il vino.
Døren bliver låst klokken otte hver aften.|La porta ___ chiusa a chiave ogni sera alle otto.|viene / è|Det er noget, der sker, ikke en pligt: viene.
Blanketten skal udfyldes i to eksemplarer. (compilare)|Il modulo va ___ in due copie.|compilato|Il modulo er hankøn ental: compilato.
Mange dokumenter gik tabt. (perdere)|Molti documenti sono andati ___.|persi / perduti|Andare perso betyder «gå tabt», og documenti er flertal: persi.
Skraldet skal sættes ud om aftenen. (mettere)|La spazzatura va ___ fuori la sera.|messa|La spazzatura er hunkøn ental: messa.
Hvordan skal det gøres? (fare)|Come ___?|va fatto / si deve fare / deve essere fatto|En pligt: va + participium, va fatto.
Husene bliver solgt ét efter ét. (vendere)|Le case vengono ___ una dopo l’altra.|vendute|Le case er hunkøn flertal: vendute.
Billetten skal stemples før afgang.|Il biglietto ___ convalidato prima della partenza.|va / deve essere|En regel: va.
Børn skal hjælpes. (aiutare)|I bambini ___.|vanno aiutati / devono essere aiutati|Pligt + flertal: vanno aiutati.
Medicinen skal opbevares køligt. (conservare)|La medicina ___ in frigo.|va conservata / deve essere conservata|Andare + participium er «skal gøres»: va conservata.
Bøgerne skal leveres tilbage. (restituire)|I libri vanno ___.|restituiti|Participiet retter sig efter libri: restituiti.
Aftalen blev underskrevet i går. (firmare, venire)|L’accordo ___ firmato ieri.|venne / è stato / fu|Venire kan kun bruges i de enkle tider: venne firmato. Ellers è stato.`,
  },
  {
    id: 'relativi-avanzati', title: 'Hvis søn, hvilket, dem der', sub: 'il cui, il che, chi, il quale',
    short: '«Hvis» om ejerskab hedder cui med artikel foran: la donna il cui figlio (kvinden, hvis søn). Artiklen retter sig efter det, der ejes.',
    steps: ['Ejerskab: artikel + cui + det, der ejes: il paese le cui spiagge.', '«Hvilket» om hele sætningen: il che.', '«Den, der» og «dem, der» i almindelighed: chi + ental.', 'Vil du være helt tydelig, kan du bruge il quale, la quale, i quali, le quali.'],
    table: `Dansk|Italiensk
en by, hvis gader er smalle|una città le cui strade sono strette
en mand, hvis navn jeg har glemt|un uomo il cui nome ho dimenticato
han kom ikke, hvilket undrede mig|non è venuto, il che mi ha sorpreso
den, der vil, kan gå|chi vuole può andare
et af de steder, hvor …|uno dei posti in cui …`,
    examples: `Chi arriva prima vince.|Den, der kommer først, vinder.
È una scrittrice i cui libri vendono molto.|Det er en forfatter, hvis bøger sælger godt.`,
    more: ['Di cui betyder også «hvoraf»: tre libri, di cui due nuovi.', 'Il quale er nyttigt, når der er to mulige ord at henvise til: la figlia di Marco, la quale vive a Roma.', 'Chiunque (hvem som helst, der) og qualunque (hvilken som helst) tager congiuntivo.', 'Il che kan erstattes af cosa che: non è venuto, cosa che mi ha sorpreso.'],
    ex: `Kvinden, hvis datter bor i Rom, er min nabo.|La donna ___ figlia vive a Roma è la mia vicina.|la cui|Artiklen retter sig efter det, der ejes: la figlia → la cui figlia.
En forfatter, hvis bøger jeg elsker.|Uno scrittore ___ libri adoro.|i cui|I libri → i cui libri. Artiklen følger bøgerne, ikke forfatteren.
Han svarede ikke, hvilket bekymrede mig.|Non ha risposto, ___ mi ha preoccupato.|il che / cosa che|«Hvilket» om hele sætningen er il che.
Den, der har tid, kan blive.|___ ha tempo può restare.|chi|«Den, der» i almindelighed er chi med ental.
Der er ti studerende, hvoraf fire er danske.|Ci sono dieci studenti, ___ quattro danesi.|di cui / dei quali|«Hvoraf» er di cui.
En by, hvis historie er meget gammel.|Una città ___ storia è molto antica.|la cui|La storia → la cui storia.
Jeg talte med Marcos søster, som (søsteren) bor i Bari.|Ho parlato con la sorella di Marco, ___ vive a Bari.|la quale / che|La quale viser med sit køn, at det er søsteren og ikke Marco. Che er også muligt, men mindre tydeligt.
Et land, hvis love er strenge.|Un paese ___ leggi sono severe.|le cui|Le leggi → le cui leggi.
Det er til dem, der elsker havet.|È per ___ ama il mare.|chi|Efter per står chi, og verbet er i ental: ama.
Hvem der end ringer, er jeg ikke hjemme.|___ chiami, non sono in casa.|chiunque|«Hvem der end» er chiunque, og det tager congiuntivo: chiami.`,
  },
  {
    id: 'futuro-anteriore', title: 'Når jeg har gjort det: futuro anteriore', sub: 'quando avrò finito',
    short: 'Futuro anteriore er noget, der vil være færdigt, før noget andet sker i fremtiden: quando avrò finito, ti chiamerò. Dansk siger bare «når jeg er færdig».',
    steps: ['Find de to ting i fremtiden. Hvad er færdigt først?', 'Det første: futuro af avere eller essere + participium: avrò mangiato, sarò arrivato.', 'Det næste: almindelig futuro: ti chiamerò.', 'Den står tit efter quando, appena og dopo che.'],
    table: `Person|mangiare|arrivare
io|avrò mangiato|sarò arrivato
tu|avrai mangiato|sarai arrivato
lui, lei|avrà mangiato|sarà arrivato, arrivata
noi|avremo mangiato|saremo arrivati
voi|avrete mangiato|sarete arrivati
loro|avranno mangiato|saranno arrivati`,
    examples: `Appena avrò finito, ti chiamerò.|Så snart jeg er færdig, ringer jeg til dig.
Tra un anno avremo pagato tutto.|Om et år har vi betalt det hele.`,
    more: ['Den kan også være et gæt om fortiden: avrà perso il treno (han har nok misset toget).', 'I tale bruger mange almindelig futuro eller presente i stedet: quando finisco, ti chiamo.', 'Entro (inden) går godt sammen med den: entro giugno avrò finito.'],
    ex: `Når jeg har spist, går jeg ud. (mangiare)|Quando ___, uscirò.|avrò mangiato|Spise er færdigt først, og mangiare tager avere: avrò mangiato.
Så snart du er ankommet, så skriv til mig. (arrivare)|Appena ___, scrivimi.|sarai arrivato / sarai arrivata|Arrivare tager essere: sarai arrivato.
Inden i morgen har Luca læst bogen. (leggere)|Entro domani Luca ___ il libro.|avrà letto|Det vil være færdigt inden i morgen: avrà letto.
Om et år har vi lært italiensk. (imparare)|Tra un anno ___ l’italiano.|avremo imparato|Det vil være færdigt om et år: avremo imparato.
Når I har betalt, får I kvitteringen. (pagare)|Quando ___, avrete la ricevuta.|avrete pagato|I betaler først, og derefter kommer kvitteringen: avrete pagato.
De rejser, når børnene er færdige med skolen. (finire)|Partiranno quando i bambini ___ la scuola.|avranno finito|Skolen er det, de gør færdig, så det er avere: avranno finito.
Når Anna er kommet hjem, spiser vi. (tornare)|Quando Anna ___, mangeremo.|sarà tornata|Tornare tager essere, og Anna er hunkøn: sarà tornata.
Når jeg har gjort rent, hviler jeg mig. (pulire)|Dopo che ___, mi riposerò.|avrò pulito|Dopo che viser, hvad der er færdigt først: avrò pulito.
Når de er rejst, bliver huset stille. (partire)|Quando ___, la casa sarà silenziosa.|saranno partiti / saranno partite|Partire tager essere: saranno partiti.
Han er ikke kommet. Han har nok glemt det. (dimenticare)|Non è venuto. L’___.|avrà dimenticato|Et gæt om noget, der er sket: avrà dimenticato.
Inden klokken ni har vi spist. (cenare)|Entro le nove ___.|avremo cenato|Det vil være færdigt inden klokken ni: avremo cenato.`,
  },
  {
    id: 'gerundio-composto', title: 'Da jeg havde gjort det: avendo mangiato', sub: 'Gerundio i fortiden',
    short: 'Avendo eller essendo + participium siger, at noget skete først og tit er grunden til det næste: avendo perso il treno, ho preso un taxi.',
    steps: ['Er det samme person i begge dele? Så kan du bruge gerundio.', 'Skete det første før det andet? Så brug avendo eller essendo + participium.', 'Vælg hjælpeverbum som i passato prossimo: avendo mangiato, essendo arrivato.', 'Med essendo retter participiet sig efter personen: essendo arrivata.'],
    table: `Samtidig|Først det ene, så det andet
mangiando|avendo mangiato
arrivando|essendo arrivato
alzandosi|essendosi alzato`,
    examples: `Avendo studiato molto, ha superato l’esame.|Da hun havde læst meget, bestod hun eksamen.
Essendo nata qui, conosce tutti.|Da hun er født her, kender hun alle.`,
    more: ['Pronomenet hænges på avendo eller essendo: avendolo visto, essendosi alzato.', 'Formen er mest skriftlig. I tale siger man siccome: siccome avevo perso il treno …', '«Ikke» står foran: non avendo capito.'],
    ex: `Da jeg havde misset toget, tog jeg en taxa. (perdere)|___ il treno, ho preso un taxi.|avendo perso / avendo perduto|Perdere tager avere, og det skete først: avendo perso.
Da hun var kommet for sent, fandt Anna ikke en plads. (arrivare)|___ tardi, Anna non ha trovato posto.|essendo arrivata|Arrivare tager essere, og Anna er hunkøn: essendo arrivata.
Da jeg ikke havde forstået det, spurgte jeg igen. (capire)|Non ___, ho chiesto di nuovo.|avendo capito|Capire tager avere: avendo capito.
Da de havde spist for meget, sov børnene dårligt. (mangiare)|___ troppo, i bambini hanno dormito male.|avendo mangiato|Mangiare tager avere, så participiet ændrer sig ikke: avendo mangiato.
Da Marco var gået tidligt i seng, var han frisk. (andare)|___ a letto presto, Marco era riposato.|essendo andato|Andare tager essere: essendo andato.
Da jeg havde set ham før, genkendte jeg ham. (vedere + ham)|___ già, l’ho riconosciuto.|avendolo visto / avendolo veduto|Pronomenet hænges på avendo: avendolo visto.
Da de var stået tidligt op, var pigerne trætte. (alzarsi)|___ presto, le ragazze erano stanche.|essendosi alzate|Refleksivt: essendo + si og participiet i hunkøn flertal: essendosi alzate.
Da vi havde boet der længe, kendte vi alle. (abitare)|___ lì a lungo, conoscevamo tutti.|avendo abitato / avendo vissuto / essendo vissuti|Abitare tager avere: avendo abitato.
Mens jeg gik hjem, mødte jeg Luca. (tornare, samtidig)|___ a casa, ho incontrato Luca.|tornando|Her sker det samtidig, så det er den enkle form: tornando.
Da hun ikke havde sovet, drak hun tre kaffer. (dormire)|Non ___, ha bevuto tre caffè.|avendo dormito|Dormire tager avere: avendo dormito.`,
  },
  {
    id: 'formazione-parole', title: 'Byg nye ord: -tore, -ista, -zione, -ità', sub: 'Fra ét ord til en hel familie',
    short: 'Mange ord er bygget af et andet ord og en endelse. Kender du endelsen, kan du gætte betydning og køn: lavorare → il lavoratore.',
    steps: ['Den, der gør det: -tore (mand) og -trice (kvinde): scrittore, scrittrice.', 'Den, der arbejder med det: -ista eller -aio: giornalista, fioraio.', 'Handlingen: -zione (hunkøn) eller -mento (hankøn): prenotazione, cambiamento.', 'Egenskaben: -ità, -ezza (begge hunkøn): felicità, bellezza.'],
    table: `Endelse|Køn|Eksempel
-tore|han|il lettore (læseren)
-trice|hun|l’attrice (skuespillerinden)
-ista|begge|il, la barista
-aio|han|il macellaio (slagteren)
-zione|hun|la spiegazione (forklaringen)
-mento|han|il movimento (bevægelsen)
-ità|hun|la possibilità (muligheden)
-ezza|hun|la tristezza (tristheden)`,
    table2: `#Foran ordet
Forstavelse|Betyder|Eksempel
in-, im-, ir-|ikke|inutile, impossibile, irregolare
s-|det modsatte|scoprire, sfortunato
dis-|det modsatte|disordine, disoccupato
ri-|igen|rifare, rileggere
-bile (sidst)|som kan|mangiabile, credibile`,
    examples: `È una possibilità.|Det er en mulighed.
Devo rileggere il contratto.|Jeg skal læse kontrakten igen.
La strada è impraticabile.|Vejen er ufremkommelig.`,
    more: ['Ord på -ità har accent og er ens i flertal: la città, le città.', 'In- bliver til im- foran p, b og m og til ir- foran r: impossibile, irreale.', 'Ikke alle ord kan bygges frit. Slå op, hvis du er i tvivl.'],
    ex: `Han er en siciliansk forfatter. (scrivere)|È uno ___ siciliano.|scrittore|Den, der gør det, får -tore: scrittore.
Hun er en kendt skuespillerinde. (attore)|È un’___ famosa.|attrice|Kvinden får -trice: attrice.
Blomsterhandleren på hjørnet har lukket. (fiore)|Il ___ all’angolo è chiuso.|fioraio / fiorista|Den, der sælger det, får tit -aio: fioraio.
Muligheden er lille. (possibile)|La ___ è piccola.|possibilità|En egenskab på -ità er hunkøn og har accent: possibilità.
Forklaringen er klar. (spiegare)|La ___ è chiara.|spiegazione|Handlingen får -zione og er hunkøn: spiegazione.
Forandringen er synlig. (cambiare)|Il ___ è visibile.|cambiamento|Handlingen får her -mento og er hankøn: cambiamento.
Det er umuligt! (possibile)|È ___!|impossibile|In- bliver til im- foran p: impossibile.
Det er nytteløst at vente. (utile)|È ___ aspettare.|inutile|In- betyder «ikke»: inutile.
Jeg skal lave øvelsen om. (fare, igen)|Devo ___ l’esercizio.|rifare|Ri- betyder «igen»: rifare.
Vi har været uheldige. (fortunato)|Siamo stati ___.|sfortunati|S- giver det modsatte, og ordet står i flertal: sfortunati.
Sikke et rod! (ordine)|Che ___!|disordine|Dis- giver det modsatte: disordine.
Byens skønhed overrasker alle. (bello)|La ___ della città sorprende tutti.|bellezza|Egenskaben får her -ezza: bellezza.
Det er en utrolig historie. (credere, «som ikke kan tros»)|È una storia ___.|incredibile|In- er «ikke», og -bile er «som kan»: incredibile.
Læseren kender allerede svaret. (leggere)|Il ___ conosce già la risposta.|lettore|Den, der læser, får -tore med stammen let-: lettore.`,
  },
])
