import { talks } from './types'

export const TALKS_A1B = talks('A1', [
  {
    id: 'giornata-tipo', photo: 'incontro', title: 'La tua giornata', da: 'Fortæl om din hverdag', who: 'Sara',
    setting: 'Sara vil høre om din hverdag. I siger tu.',
    turns: `A che ora ti alzi la mattina?|Hvornår står du op om morgenen?|Sig: klokken halv syv.|Mi [alzo] alle sei e mezza.|Jeg står op klokken halv syv.|Alzo er jeg-formen. Mi er med, fordi alzarsi er refleksivt: «jeg rejser mig».|mi alzo=jeg står op; alle sei e mezza=klokken halv syv|Mi + verbum + alle + tid.|Alle sei e mezza. // Mi sveglio alle sei e mezza.
Così presto! E poi?|Så tidligt! Og så?|Sig, at du spiser morgenmad og går på arbejde.|[Faccio] colazione e vado al lavoro.|Jeg spiser morgenmad og går på arbejde.|«At spise morgenmad» er fare colazione, og jeg-formen er faccio.|faccio colazione=jeg spiser morgenmad; e=og; vado=jeg går; al lavoro=på arbejde|To verber med e imellem.|Faccio colazione, poi vado a lavorare.
Dove pranzi?|Hvor spiser du frokost?|Sig, at du normalt spiser i kantinen.|Di solito [mangio / pranzo] in mensa.|Normalt spiser jeg i kantinen.|Mangio er «jeg spiser». Di solito betyder «normalt» og står tit først.|di solito=normalt; mangio=jeg spiser; in mensa=i kantinen|Hyppighed + verbum + sted.|In mensa, di solito. // Di solito pranzo in ufficio.
E la sera?|Og om aftenen?|Sig, at du laver mad og læser lidt italiensk.|La sera [cucino] e studio un po’ d’italiano.|Om aftenen laver jeg mad og læser lidt italiensk.|Cucino er «jeg laver mad», fra cucinare.|la sera=om aftenen; cucino=jeg laver mad; e=og; studio=jeg læser (studerer); un po’=lidt; d’italiano=italiensk|«Om aftenen» er bare la sera, uden præposition.|La sera preparo la cena e studio italiano.
Brava persona! A che ora vai a letto?|Flittigt! Hvornår går du i seng?|Sig: aldrig før klokken elleve.|[Non] vado mai a letto prima delle undici.|Jeg går aldrig i seng før klokken elleve.|«Aldrig» er non … mai: non foran verbet og mai bagefter.|non=ikke; vado a letto=jeg går i seng; mai=nogensinde (med non: aldrig); prima delle undici=før klokken elleve|Non + verbum + mai + resten.|Alle undici. // Verso le undici.`,
    end: 'Neanch’io! Buona giornata!|Det gør jeg heller ikke! Hav en god dag!',
    tip: 'La mattina, il pomeriggio og la sera betyder «om morgenen», «om eftermiddagen» og «om aftenen».',
  },
  {
    id: 'hobby', photo: 'incontro', title: 'Cosa fai nel tempo libero?', da: 'Tal om fritid', who: 'Marco',
    setting: 'Marco vil lære dig bedre at kende. I siger tu.',
    turns: `Cosa fai nel tempo libero?|Hvad laver du i fritiden?|Sig, at du godt kan lide at læse og lave mad.|Mi [piace] leggere e cucinare.|Jeg kan godt lide at læse og lave mad.|Foran et verbum i grundform er det altid mi piace, også når der er flere.|mi piace=jeg kan godt lide; leggere=at læse; e=og; cucinare=at lave mad|Mi piace + grundform. «At» siges ikke.|Leggo e cucino. // Mi piace molto leggere.
Fai sport?|Dyrker du sport?|Sig, at du svømmer to gange om ugen.|Sì, nuoto due [volte] alla settimana.|Ja, jeg svømmer to gange om ugen.|«Gang» er volta, flertal volte.|nuoto=jeg svømmer; due volte=to gange; alla settimana=om ugen|Antal volte + a + artikel + periode.|Sì, nuoto due volte a settimana. // Vado in piscina due volte alla settimana.
Io gioco a calcio. Ti piacciono le partite?|Jeg spiller fodbold. Kan du lide kampene?|Sig: ja, men du foretrækker at spille.|Sì, ma [preferisco] giocare.|Ja, men jeg foretrækker at spille.|Preferire får -isc- i jeg-formen: preferisco.|ma=men; preferisco=jeg foretrækker; giocare=at spille|Preferisco + grundform.|Sì, ma mi piace di più giocare.
Domani giochiamo. Ci sei?|I morgen spiller vi. Er du med?|Sig, at du gerne vil, men at du er langsom!|Volentieri, ma sono [lento / lenta]!|Gerne, men jeg er langsom!|Lento er «langsom». En kvinde siger lenta.|volentieri=gerne; ma=men; sono=jeg er; lento=langsom|Volentieri er et høfligt ja.|Sì, ma non sono veloce!`,
    end: 'Non importa, giochiamo per divertirci!|Det er lige meget, vi spiller for sjov!',
    tip: 'Man siger giocare a + sport: gioco a calcio. Men et instrument er suonare: suono la chitarra.',
  },
  {
    id: 'panineria', photo: 'mercato', title: 'Un panino al volo', da: 'Bestil en sandwich', who: 'Panettiere',
    setting: 'Du er sulten og finder et lille gadekøkken. I siger tu.',
    turns: `Ciao, dimmi!|Hej, sig frem!|Spørg, hvad der er i den her sandwich.|[Cosa / Che cosa / Che] c’è in questo panino?|Hvad er der i den her sandwich?|Cosa c’è er «hvad er der». Panino er hankøn: questo panino.|cosa=hvad; c’è=er der; in questo panino=i den her sandwich|Spørgeord + c’è + sted.|Che c’è dentro? // Cosa c’è dentro?
Panelle e limone.|Kikærtefritter og citron.|Spørg, hvad panelle er.|Che cosa [sono] le panelle?|Hvad er panelle?|Le panelle er flertal. Derfor sono.|che cosa=hvad; sono=er; le panelle=kikærtefritter|Flertal giver sono, ental giver è.|Cosa sono le panelle?
Frittelle di farina di ceci. Sono buone!|Fritter af kikærtemel. De er gode!|Sig, at du vil have en med meget citron.|Ne prendo uno con [molto / tanto] limone.|Jeg tager en med meget citron.|Molto retter sig efter tingen: limone er hankøn, så det er molto.|ne prendo uno=jeg tager en af dem; con=med; molto limone=meget citron|Ne står for «af dem».|Un panino con le panelle e molto limone. // Uno con molto limone, per favore.
Mangi qui o porti via?|Spiser du her, eller tager du den med?|Sig, at du spiser her.|Mangio [qui / qua].|Jeg spiser her.|Qui er «her». Qua betyder det samme.|mangio=jeg spiser; qui=her|Verbum + sted.|Qui, grazie.
Sono tre euro.|Det er tre euro.|Giv en 20-euroseddel, og undskyld, at du ikke har småpenge.|Scusa, non ho [spiccioli / monete].|Undskyld, jeg har ikke småpenge.|Småpenge er spiccioli, altid flertal her.|scusa=undskyld; non ho=jeg har ikke; spiccioli=småpenge|Non ho + ting uden artikel.|Scusa, ho solo venti euro. // Ho solo venti euro, scusa.`,
    end: 'Nessun problema! Buon appetito!|Intet problem! Velbekomme!',
    tip: 'Pane e panelle er en af Palermos kendte retter fra gadekøkkenerne.',
  },
  {
    id: 'scusa-ritardo', photo: 'telefono', title: 'Sono in ritardo', da: 'Sig, at du kommer for sent', who: 'Giulia',
    setting: 'Du skulle mødes med Giulia, men bussen kommer ikke. I siger tu.',
    turns: `Ciao, dove sei?|Hej, hvor er du?|Sig undskyld, du er forsinket.|Scusa, sono [in ritardo]!|Undskyld, jeg er forsinket!|«Forsinket» er in ritardo, et fast udtryk uden artikel.|scusa=undskyld; sono=jeg er; in ritardo=forsinket|Sono in ritardo.|Mi dispiace, sono in ritardo!
Che succede?|Hvad sker der?|Sig, at bussen ikke kommer.|L’autobus non [arriva / viene / passa].|Bussen kommer ikke.|Arriva er «ankommer». Arrivare bruges om det, man venter på.|l’autobus=bussen; non arriva=kommer ikke|Non lige foran verbet.|Non arriva l’autobus. // Aspetto l’autobus, ma non arriva.
Da quanto aspetti?|Hvor længe har du ventet?|Sig: i tyve minutter.|Aspetto [da] venti minuti.|Jeg har ventet i tyve minutter.|Du venter stadig. Derfor presente og da: aspetto da venti minuti.|aspetto=jeg venter; da venti minuti=i tyve minutter|Dansk siger «har ventet», italiensk siger «venter siden».|Da venti minuti.
Vieni a piedi, è vicino!|Kom til fods, det er tæt på!|Sig god idé, du er der om ti minutter.|Buona idea! Arrivo [tra / fra] dieci minuti.|God idé! Jeg er der om ti minutter.|«Om ti minutter» er tra dieci minuti. Fra er også rigtigt.|buona idea=god idé; arrivo=jeg kommer; tra dieci minuti=om ti minutter|Presente kan bruges om det, der sker lige om lidt.|Va bene, arrivo tra dieci minuti!`,
    end: 'Ti aspetto qui!|Jeg venter på dig her!',
    tip: 'Aspettare tager ingen præposition: ti aspetto er «jeg venter på dig».',
  },
  {
    id: 'casa-nuova', photo: 'portone', title: 'Com’è la casa?', da: 'Beskriv din lejlighed', who: 'Sara',
    setting: 'Sara spørger til den lejlighed, du har lejet. I siger tu.',
    turns: `Com’è la casa nuova?|Hvordan er den nye lejlighed?|Sig, at den er lille, men lys.|È piccola, ma [luminosa].|Den er lille, men lys.|Luminosa er «lys». La casa er hunkøn, så begge tillægsord ender på -a.|è=den er; piccola=lille; ma=men; luminosa=lys|To tillægsord, samme endelse.|È piccola ma bella. // Piccola, ma luminosa.
Quante stanze ci sono?|Hvor mange værelser er der?|Sig: et soveværelse, et køkken og et badeværelse.|[C’è / Ci sono] una camera, una cucina e un bagno.|Der er et soveværelse, et køkken og et badeværelse.|Her kommer en række. Man kan sige c’è efter den første ting eller ci sono efter det hele.|c’è=der er; una camera=et soveværelse; una cucina=et køkken; e=og; un bagno=et badeværelse|Rækken skilles med komma og e til sidst.|Una camera, la cucina e il bagno. // Ho una camera, una cucina e un bagno.
E il balcone?|Og altanen?|Sig, at der er en lille altan med et bord.|Sì, c’è un balcone [piccolo] con un tavolo.|Ja, der er en lille altan med et bord.|Balcone er hankøn: piccolo.|c’è=der er; un balcone=en altan; piccolo=lille; con=med; un tavolo=et bord|Piccolo kan også stå foran: un piccolo balcone.|Sì, c’è un piccolo balcone con un tavolo.
Che bello! Dov’è?|Hvor dejligt! Hvor er den?|Sig, at den er tæt på markedet.|È [vicino] al mercato.|Den er tæt på markedet.|«Tæt på» er vicino a. A + il bliver til al.|è=den er; vicino al mercato=tæt på markedet|Vicino + a + sted.|Vicino al mercato. // È vicina al mercato.
E i vicini?|Og naboerne?|Sig, at de er venlige, men larmer lidt.|Sono [gentili / simpatici], ma un po’ rumorosi.|De er venlige, men larmer lidt.|Flertal hankøn: gentili og rumorosi.|sono=de er; gentili=venlige; ma=men; un po’=lidt; rumorosi=larmende|Tillægsord i flertal ender her på -i.|Sono simpatici, ma fanno rumore.`,
    end: 'Allora sei proprio a Palermo!|Så er du virkelig i Palermo!',
    tip: 'Vicino betyder både «tæt på» og «nabo». I naboens tilfælde er der artikel: il vicino, la vicina.',
  },
  {
    id: 'citta-indicazioni', photo: 'scooter', title: 'Dov’è il Teatro Massimo?', da: 'Spørg om vej til teatret', who: 'Ragazzo',
    setting: 'Du spørger en ung fyr på gaden. I siger Lei.',
    turns: `Sì, mi dica!|Ja, sig frem!|Spørg, hvordan man kommer til Teatro Massimo.|Come [arrivo / si arriva] al Teatro Massimo?|Hvordan kommer jeg til Teatro Massimo?|Arrivo er «jeg kommer frem». Arrivare tager a, her al.|come=hvordan; arrivo=kommer jeg frem; al teatro=til teatret; massimo=størst (teatrets navn)|Come + verbum + a + sted.|Dov’è il Teatro Massimo? // Scusi, per il Teatro Massimo?
Sempre dritto, poi a destra.|Hele tiden ligeud, så til højre.|Spørg, om det er langt til fods.|È lontano [a piedi]?|Er det langt til fods?|«Til fods» er a piedi, men «med bus» er in autobus.|è=er det; lontano=langt; a piedi=til fods|È + tillægsord + måde.|È lontano? // Quanto ci vuole a piedi?
No, cinque minuti.|Nej, fem minutter.|Gentag: Ligeud og så til højre?|Dritto e poi [a destra]?|Ligeud og så til højre?|A destra er «til højre», a sinistra er «til venstre».|dritto=ligeud; e poi=og så; a destra=til højre|Gentag altid, så du er sikker.|Sempre dritto e poi a destra?
Esatto. Lo vede subito: è enorme.|Præcis. De ser det med det samme: det er kæmpestort.|Sig mange tak, De er venlig.|Grazie mille, è molto [gentile]!|Mange tak, De er meget venlig!|Gentile er ens for mænd og kvinder.|grazie mille=mange tak; è=De er; molto=meget; gentile=venlig|È betyder også «De er».|Grazie mille! // Grazie, molto gentile!`,
    end: 'Si figuri! Buona passeggiata!|Det var så lidt! God gåtur!',
    tip: 'Spørg hellere to personer end én. Folk vil gerne hjælpe, også når de ikke er helt sikre.',
  },
  {
    id: 'spesa', photo: 'supermercato', title: 'Al supermercato', da: 'Find varerne', who: 'Commesso',
    setting: 'Du kan ikke finde tingene i supermarkedet. I siger Lei.',
    turns: `Posso aiutarLa?|Kan jeg hjælpe Dem?|Spørg, hvor mælken er.|Sì, dov’è [il latte]?|Ja, hvor er mælken?|Latte er hankøn: il latte.|dov’è=hvor er; il latte=mælken|Dov’è + ental med artikel.|Dove trovo il latte? // Scusi, dov’è il latte?
In fondo, vicino ai formaggi.|Nede bagved, ved ostene.|Spørg, om de også har havregryn.|Avete anche i fiocchi [d’avena / di avena]?|Har I også havregryn?|Havregryn er fiocchi d’avena, «flager af havre».|avete=har I; anche=også; i fiocchi=flager; d’avena=af havre|Til en butik siger man avete, «har I».|Avete i fiocchi d’avena?
Sì, nel secondo corridoio, in alto.|Ja, i anden gang, øverst.|Sig, at du ikke kan nå. Kan han hjælpe?|Non ci [arrivo]. Mi può aiutare?|Jeg kan ikke nå. Kan De hjælpe mig?|Arrivarci er «nå derhen»: non ci arrivo.|non ci arrivo=jeg kan ikke nå; mi=mig; può=kan De; aiutare=hjælpe|Mi kan stå foran può eller bagpå aiutare.|Mi può aiutare? È troppo in alto. // Può aiutarmi?
Ecco! Vuole un sacchetto?|Værsgo! Vil De have en pose?|Sig nej tak, du har allerede en.|No, grazie, [ne ho] già uno.|Nej tak, jeg har allerede en.|«En af dem» kræver ne: ne ho uno.|no, grazie=nej tak; ne ho=jeg har (af dem); già=allerede; uno=en|Ne foran verbet og tallet bagefter.|No, grazie, ho già una borsa.`,
    end: 'Perfetto. La cassa è a sinistra.|Perfekt. Kassen er til venstre.',
    tip: 'Frugt og grønt vejer man tit selv, og der skal handske på. Følg med i, hvad de andre gør.',
  },
  {
    id: 'numero-sbagliato', photo: 'telefono', title: 'Un appuntamento dal dentista', da: 'Ring og få en tid', who: 'Segretaria',
    setting: 'Du ringer til en tandlæge. I siger Lei.',
    turns: `Studio dentistico, buongiorno.|Tandklinikken, goddag.|Sig, at du gerne vil have en tid.|Buongiorno, vorrei un [appuntamento].|Goddag, jeg vil gerne have en tid.|En aftalt tid er un appuntamento, også hos frisøren og lægen.|vorrei=jeg vil gerne have; un appuntamento=en aftalt tid|Vorrei + det, du vil have.|Vorrei prendere un appuntamento. // Buongiorno, vorrei prenotare una visita.
È urgente?|Haster det?|Sig ja, du har ondt i tænderne.|Sì, ho [mal di denti].|Ja, jeg har tandpine.|Mal di denti er «ondt i tænderne»: mal di + kropsdel uden artikel.|ho=jeg har; mal di denti=ondt i tænderne|Ho mal di + kropsdel.|Sì, mi fa male un dente.
Può venire domani alle nove?|Kan De komme i morgen klokken ni?|Sig, at du ikke kan om formiddagen.|Domani mattina non [posso].|I morgen formiddag kan jeg ikke.|Posso er jeg-formen af potere.|domani mattina=i morgen formiddag; non posso=jeg kan ikke|Tid + non + verbum.|Mi dispiace, la mattina non posso.
Allora alle quattro del pomeriggio.|Så klokken fire om eftermiddagen.|Sig, at det er perfekt. Hvad er adressen?|Perfetto. [Qual è] l’indirizzo?|Perfekt. Hvad er adressen?|«Hvad er» om én bestemt ting er qual è, uden apostrof.|perfetto=perfekt; qual è=hvad er; l’indirizzo=adressen|Qual è + ting med artikel.|Va bene. Dov’è lo studio?`,
    end: 'Via Libertà venti. A domani!|Via Libertà 20. Vi ses i morgen!',
    tip: 'Har man ringet forkert, siger man: Scusi, ho sbagliato numero.',
  },
  {
    id: 'domenica', photo: 'famiglia', title: 'Il pranzo della domenica', da: 'Til frokost hos en familie', who: 'Signora Russo',
    setting: 'Marcos mor har inviteret dig til søndagsfrokost. Hun siger tu, og du siger Lei.',
    turns: `Ciao! Vieni, siediti!|Hej! Kom, sæt dig!|Sig tak for invitationen.|Grazie per [l’invito], signora.|Tak for invitationen.|Invito er hankøn og begynder med vokal: l’invito. «Tak for» er grazie per.|grazie per=tak for; l’invito=invitationen; signora=frue|Grazie per + ting med artikel.|Grazie dell’invito, signora.
Ti piace la pasta al forno?|Kan du lide ovnbagt pasta?|Sig ja, den er rigtig god. Hvem har lavet den?|Sì, è buonissima! Chi l’ha [fatta / preparata / cucinata]?|Ja, den er rigtig god! Hvem har lavet den?|L’ står for la pasta, der er hunkøn. Derfor fatta.|è buonissima=den er rigtig god; chi=hvem; l’ha fatta=har lavet den|Chi + l’ha + participium på -a.|È buonissima! L’ha fatta Lei?
Io! Ne vuoi ancora?|Mig! Vil du have mere?|Sig ja, men kun lidt.|Sì, ma solo un [po’ / pochino].|Ja, men kun lidt.|Un po’ er «lidt». Solo er «kun».|ma=men; solo=kun; un po’=lidt|Solo står foran mængden.|Un po’, grazie. // Solo un po’, grazie.
Mangia, mangia! Ci sono ancora il secondo e il dolce.|Spis, spis! Der er stadig hovedret og dessert.|Sig, at du er mæt, men at du gerne vil smage desserten.|Sono pieno, ma [assaggio] volentieri il dolce.|Jeg er mæt, men jeg smager gerne desserten.|Assaggiare er «smage på», og jeg-formen er assaggio.|sono pieno=jeg er mæt; ma=men; assaggio=jeg smager på; volentieri=gerne; il dolce=desserten|En kvinde siger sono piena.|Sono piena, ma assaggio volentieri il dolce. // Sono pieno, ma il dolce lo mangio!`,
    end: 'Bravo, così mi piaci!|Godt, sådan skal det være!',
    tip: 'Søndagsfrokosten kan vare hele eftermiddagen. Tag noget sødt med, fx en bakke kager fra konditoren.',
  },
  {
    id: 'prezzo', photo: 'mercato', title: 'Questo o quello?', da: 'Vælg mellem to tasker', who: 'Venditore',
    setting: 'Du kigger på tasker på et marked. I siger Lei.',
    turns: `Le piace questa borsa?|Kan De lide den her taske?|Sig, at du foretrækker den der.|Preferisco [quella] lì.|Jeg foretrækker den der.|Quella peger på noget, der er længere væk. Borsa er hunkøn.|preferisco=jeg foretrækker; quella lì=den der|Quella kan stå alene, når man ved, hvad det er.|Preferisco quella. // Mi piace di più quella lì.
Quella rossa o quella nera?|Den røde eller den sorte?|Sig: den sorte.|[Quella / La] nera.|Den sorte.|«Den sorte» er her quella nera, for der peges. Man kan også sige la nera.|quella nera=den sorte|Quella + farve.|Quella nera, per favore.
È di pelle. Costa quaranta euro.|Den er af læder. Den koster fyrre euro.|Sig, at det er for dyrt.|È [troppo] cara.|Den er for dyr.|Troppo er «for» i betydningen «for meget».|è=den er; troppo=for; cara=dyr|Troppo + tillægsord.|È un po’ cara. // È troppo per me.
Trentacinque, per Lei.|Femogtredive til Dem.|Sig: Og de små punge der?|E quei [portafogli] piccoli?|Og de små punge der?|Portafoglio er en pung, i flertal portafogli.|e=og; quei=de der; portafogli=punge; piccoli=små|Quei foran almindelig konsonant i hankøn flertal.|E quei portafogli? // Quanto costano quei portafogli?
Quindici l’uno.|Femten stykket.|Sig, at du tager tasken til 35.|Prendo [la borsa] a trentacinque.|Jeg tager tasken til femogtredive.|Prisen siges med a: a trentacinque. Tasken er la borsa.|prendo=jeg tager; la borsa=tasken; a trentacinque=til femogtredive|Ting + a + pris.|Va bene, prendo la borsa. // Allora prendo la borsa.`,
    end: 'Affare fatto!|Så er det en aftale!',
    tip: 'På loppemarkeder kan man tit forhandle lidt. I almindelige butikker gør man det ikke.',
  },
  {
    id: 'perso', photo: 'scooter', title: 'Ho perso il telefono', da: 'Spørg efter en glemt ting', who: 'Cameriera',
    setting: 'Du har glemt din telefon på en restaurant og går tilbage. I siger Lei.',
    turns: `Buonasera, ha prenotato?|Godaften, har De reserveret?|Sig nej, du har glemt din telefon.|No, ho [dimenticato / lasciato] il telefono.|Nej, jeg har glemt min telefon.|Ho dimenticato er «jeg har glemt». «Min» siges ikke, når det er klart.|ho dimenticato=jeg har glemt; il telefono=telefonen|Ho + participium + ting.|Scusi, ho dimenticato qui il telefono. // No, ho lasciato qui il telefono.
Dov’era seduto?|Hvor sad De?|Sig: ved bordet tæt på vinduet.|Al tavolo vicino [alla finestra].|Ved bordet tæt på vinduet.|Vicino a + la finestra bliver til vicino alla finestra.|al tavolo=ved bordet; vicino alla finestra=tæt på vinduet|Sted + nærmere sted.|Vicino alla finestra.
Com’è il telefono?|Hvordan ser telefonen ud?|Sig, at den er sort med et grønt cover.|È nero, con una custodia [verde].|Den er sort med et grønt cover.|Verde er ens i hankøn og hunkøn.|è nero=den er sort; con=med; una custodia=et cover; verde=grønt|Farven kommer efter tingen.|Nero, con la custodia verde.
È questo?|Er det den her?|Sig ja, det er den! Mange tak!|Sì, è [questo / lui / mio / il mio]! Grazie mille!|Ja, det er den! Mange tak!|Telefono er hankøn: questo.|è questo=det er den her; grazie mille=mange tak|È + questo.|Sì, è il mio! Grazie mille! // Sì! Grazie mille!`,
    end: 'Meno male! Buona serata!|Godt det samme! Hav en god aften!',
    tip: 'Ho perso betyder både «jeg har mistet» og «jeg har tabt». Om toget: ho perso il treno, «jeg nåede det ikke».',
  },
  {
    id: 'aperitivo', photo: 'bar', title: 'Un aperitivo', da: 'Ud efter arbejde', who: 'Luca',
    setting: 'Luca og du mødes til en aperitivo. I siger tu.',
    turns: `Cosa bevi?|Hvad drikker du?|Sig, at du tager det samme som Luca.|Prendo [la stessa cosa / lo stesso], come te.|Jeg tager det samme som dig.|«Det samme» er la stessa cosa eller lo stesso. «Som dig» er come te.|prendo=jeg tager; la stessa cosa=det samme; come te=som dig|Come + te, ikke tu.|Lo stesso, grazie. // Quello che prendi tu.
Due spritz, allora! Com’è andata oggi?|To spritz, så! Hvordan gik det i dag?|Sig, at du har gået meget.|Bene, ho [camminato] molto.|Godt, jeg har gået meget.|Camminare tager avere: ho camminato.|bene=godt; ho camminato=jeg har gået; molto=meget|Molto efter verbet betyder «meget».|Bene! Ho camminato tanto.
Cosa hai visto?|Hvad har du set?|Sig, at du så katedralen og drak en kaffe.|Ho [visto] la cattedrale e ho bevuto un caffè.|Jeg så katedralen og drak en kaffe.|Visto er participium af vedere og er uregelmæssigt.|ho visto=jeg har set; la cattedrale=katedralen; e=og; ho bevuto=jeg har drukket; un caffè=en kaffe|To hele verber med e imellem.|La cattedrale! E ho bevuto un caffè.
Ti piace Palermo?|Kan du lide Palermo?|Sig ja, fordi folk er venlige.|Sì, perché la gente [è] gentile.|Ja, fordi folk er venlige.|La gente er ental på italiensk. Derfor è.|perché=fordi; la gente=folk; è=er; gentile=venlige|Perché betyder både «hvorfor» og «fordi».|Sì, molto! La gente è gentile.`,
    end: 'Salute!|Skål!',
    tip: 'Til en aperitivo følger der tit små ting at spise med. Skål hedder salute eller cin cin.',
  },
])
