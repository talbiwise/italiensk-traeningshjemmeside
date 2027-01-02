import { talks } from './types'

export const TALKS_A0B = talks('A0', [
  {
    id: 'acqua', photo: 'bar', title: 'Un bicchiere d’acqua', da: 'Bed om vand', who: 'Cameriere',
    setting: 'Det er varmt, og du går ind på en bar. I siger Lei.',
    turns: `Buongiorno! Prego.|Goddag! Værsgo.|Bed om et glas vand.|Buongiorno! Un [bicchiere] d’acqua, per favore.|Goddag! Et glas vand, tak.|Bicchiere er et glas. «Et glas vand» er un bicchiere d’acqua, ordret «et glas af vand».|un bicchiere=et glas; d’acqua=vand|Først glasset, så d’ + det, der er i.|Un bicchiere d’acqua, per favore. // Dell’acqua, per favore.
Naturale o frizzante?|Uden eller med brus?|Sig: uden brus.|[Naturale], grazie.|Uden brus, tak.|Naturale er vand uden brus. Frizzante er med brus.|naturale=uden brus|Ét ord er nok.|Naturale, per favore. // Naturale.
Fredda?|Kold?|Sig ja tak.|[Sì], grazie.|Ja tak.|«Ja tak» er sì, grazie. «Nej tak» er no, grazie.|sì=ja; grazie=tak|Sì skrives med accent.|Sì, per favore. // Sì!
Ecco a Lei.|Værsgo.|Sig tak, og spørg, hvad det koster.|Grazie. [Quant’è / Quanto costa]?|Tak. Hvad bliver det?|Quant’è? er «hvad bliver det?» og bruges, når man skal betale.|quant’è=hvad bliver det|Quanto + è smelter sammen.|Quanto costa? // Quant’è?`,
    end: 'Un euro, grazie!|En euro, tak!',
    tip: 'Når man får en kaffe på en bar, kan man tit bede om et lille glas vand til.',
  },
  {
    id: 'come-si-scrive', photo: 'telefono', title: 'Come si scrive?', da: 'Stav dit navn', who: 'Signora',
    setting: 'Du bestiller et bord i telefonen. I siger Lei.',
    turns: `Pronto?|Hallo?|Hils, og sig, at du vil have et bord til to.|Buongiorno! Un [tavolo] per due, per favore.|Goddag! Et bord til to, tak.|Tavolo er et bord: un tavolo per due.|un tavolo=et bord; per due=til to|Ting + per + antal.|Un tavolo per due, per favore. // Buonasera! Un tavolo per due, per favore.
Certo. Il nome?|Selvfølgelig. Navnet?|Sig, at du hedder Jensen.|[Mi chiamo] Jensen.|Jeg hedder Jensen.|Mi chiamo er «jeg hedder», ordret «jeg kalder mig».|mi chiamo=jeg hedder|Mi chiamo + navn.|Jensen. // Il nome è Jensen.
Come si scrive?|Hvordan staves det?|Stav de første bogstaver: J, E, N.|[I lunga], e, enne.|J, e, n.|J hedder i lunga, «langt i». Italiensk bruger det næsten kun i fremmede navne.|i lunga=j; e=e; enne=n|Hvert bogstav har et navn.|J, e, enne. // J, e, n.
Grazie. A che ora?|Tak. Hvad tid?|Sig: klokken otte.|[Alle] otto.|Klokken otte.|Alle otto er «klokken otte». Alle er a + le.|alle otto=klokken otte|Alle + tal.|Alle otto, grazie. // Alle otto, per favore.`,
    end: 'Perfetto, a stasera!|Perfekt, vi ses i aften!',
    tip: 'Italienere staver tit med bynavne i telefonen: A come Ancona, B come Bologna.',
  },
  {
    id: 'di-dove-sei', photo: 'incontro', title: 'Di dove sei?', da: 'Fortæl, hvor du kommer fra', who: 'Sara',
    setting: 'Du taler med Sara på et sprogkursus. I siger tu.',
    turns: `Ciao! Di dove sei?|Hej! Hvor er du fra?|Sig, at du er fra Odense.|Ciao! Sono [di] Odense.|Hej! Jeg er fra Odense.|«Jeg er fra» en by er sono di + byen.|sono=jeg er; di=fra|Italiensk siger sono di, ikke «jeg kommer».|Sono di Odense. // Sono danese, di Odense.
Dov’è?|Hvor er det?|Sig, at det er i Danmark.|È [in] Danimarca.|Det er i Danmark.|Foran lande bruges in: in Danimarca.|è=det er; in Danimarca=i Danmark|«Det» siges ikke. È er nok.|In Danimarca. // È una città in Danimarca.
Ah, bello! Parli bene italiano!|Nå, dejligt! Du taler godt italiensk!|Sig tak, og sig, at du taler lidt italiensk.|Grazie! [Parlo] un po’ d’italiano.|Tak! Jeg taler lidt italiensk.|Parlo er «jeg taler». Endelsen -o viser, at det er mig.|parlo=jeg taler; un po’=lidt; d’italiano=italiensk|Un po’ d’ + sproget.|Parlo un po’. // Grazie! Parlo un po’ italiano.
Io sono di Catania.|Jeg er fra Catania.|Spørg, om det er en stor by.|È una città [grande]?|Er det en stor by?|Grande er «stor» og er ens i hankøn og hunkøn.|è=er det; una città=en by; grande=stor|Tillægsordet kommer efter: «en by stor».|È grande? // Catania è grande?`,
    end: 'Sì, abbastanza grande!|Ja, ret stor!',
    tip: 'Man kan også spørge: Da dove vieni? Så svarer man: Vengo dalla Danimarca.',
  },
  {
    id: 'che-ore-sono', photo: 'stazione', title: 'Che ore sono?', da: 'Spørg, hvad klokken er', who: 'Signora',
    setting: 'Du står på banegården og mangler et ur. I siger Lei.',
    turns: `Sì?|Ja?|Sig undskyld, og spørg, hvad klokken er.|Scusi, [che ore sono / che ora è]?|Undskyld, hvad er klokken?|Che ore sono? og che ora è? betyder begge «hvad er klokken?».|scusi=undskyld; che ore sono=hvad er klokken|Ordret: «hvilke timer er de?»|Che ore sono, per favore? // Scusi, che ora è?
Sono le tre.|Den er tre.|Gentag som et spørgsmål: Er den tre?|[Sono le] tre?|Er den tre?|Klokken er flertal på italiensk: sono le tre.|sono le tre=klokken er tre|Sono le + tal. Kun «et» er ental: è l’una.|Le tre? // Sono le tre?
Sì. Il treno è alle tre e dieci?|Ja. Kører toget ti over tre?|Sig nej, klokken fire.|No, [alle] quattro.|Nej, klokken fire.|«Klokken er fire» hedder sono le quattro, men hvornår noget sker, er alle quattro.|no=nej; alle quattro=klokken fire|Alle fortæller, hvornår noget sker.|No, è alle quattro. // Alle quattro.
Allora c’è tempo!|Så er der god tid!|Sig: Ja, tak, farvel.|Sì, grazie. [Arrivederci / ArrivederLa]!|Ja, tak. Farvel!|Arrivederci er farvel til en, man ikke kender.|arrivederci=farvel|Til venner siger man ciao.|Grazie, arrivederci! // Sì! Grazie, buona giornata!`,
    end: 'Buon viaggio!|God rejse!',
    tip: 'Togtider og åbningstider skrives med 24 timer: le quindici er klokken tre om eftermiddagen.',
  },
  {
    id: 'il-tempo', photo: 'mondello', title: 'Che caldo!', da: 'Tal om vejret', who: 'Paolo',
    setting: 'Du møder naboen Paolo på trappen. I siger tu.',
    turns: `Ciao! Che caldo oggi!|Hej! Hvor er det varmt i dag!|Sig ja, det er meget varmt.|Sì, [fa] molto caldo.|Ja, det er meget varmt.|Om vejret siger man fa, «det gør»: fa caldo, fa freddo.|fa=det er (om vejret); molto=meget; caldo=varmt|Fa + molto + caldo.|Sì, fa caldo! // È vero, fa molto caldo. // Sì, che caldo!
In Danimarca fa freddo?|Er det koldt i Danmark?|Sig ja, i dag regner det.|Sì, oggi [piove].|Ja, i dag regner det.|Piove er «det regner». Ét ord er nok.|oggi=i dag; piove=det regner|«Det» siges ikke.|Sì, oggi piove in Danimarca. // Sì, fa freddo e piove.
Ah! Allora stai bene qui!|Nå! Så har du det godt her!|Sig ja, du kan lide solen.|Sì, mi [piace] il sole.|Ja, jeg kan lide solen.|Solen er ental: mi piace il sole.|mi piace=jeg kan lide; il sole=solen|Mi piace + tingen med artikel.|Sì, mi piace il caldo. // Sì, mi piace molto il sole!
Vai al mare?|Skal du til stranden?|Sig ja, i dag.|Sì, [oggi].|Ja, i dag.|Oggi er «i dag». I morgen hedder domani.|oggi=i dag|Et kort svar er nok.|Sì, vado oggi. // Sì, oggi vado al mare.`,
    end: 'Buona giornata!|Hav en god dag!',
    tip: 'Ho caldo betyder, at du har det varmt. Fa caldo er om vejret.',
  },
  {
    id: 'frutta', photo: 'mercato', title: 'Tre mele, per favore', da: 'Køb lidt frugt', who: 'Fruttivendolo',
    setting: 'Du står ved en lille frugtbod. I siger Lei.',
    turns: `Buongiorno! Prego!|Goddag! Værsgo!|Bed om tre æbler.|Buongiorno! Tre [mele], per favore.|Goddag! Tre æbler, tak.|Una mela, tre mele: -a bliver til -e i flertal.|tre=tre; mele=æbler|Tal + ting i flertal.|Tre mele, per favore. // Vorrei tre mele.
Poi?|Og så?|Bed også om en citron.|E [un] limone.|Og en citron.|Limone er hankøn: un limone.|e=og; un limone=en citron|E betyder «og». Uden accent.|E un limone, per favore. // Anche un limone, per favore.
Altro?|Andet?|Sig nej tak, og spørg, hvad det koster.|No, grazie. [Quanto] costa?|Nej tak. Hvad koster det?|Quanto er «hvor meget». Quanto costa? er «hvad koster det?».|no, grazie=nej tak; quanto=hvor meget; costa=koster det|Spørgeordet først.|No, grazie. Quant’è? // Basta così. Quant’è?
Due euro.|To euro.|Giv pengene, og sig: her er to euro.|[Ecco] due euro.|Her er to euro.|Ecco betyder «her er» og bruges, når man giver noget.|ecco=her er; due euro=to euro|Euro ændrer sig ikke i flertal.|Ecco! // Ecco a Lei.`,
    end: 'Grazie mille, arrivederci!|Mange tak, farvel!',
    tip: 'På markedet tager sælgeren selv varerne. Peg, og sig questo eller questi.',
  },
  {
    id: 'scusi', photo: 'incontro', title: 'Scusi!', da: 'Sig undskyld', who: 'Signore',
    setting: 'Du kommer til at støde ind i en mand på gaden. I siger Lei.',
    turns: `Ahi!|Av!|Sig: Undskyld!|[Scusi / Mi scusi]!|Undskyld!|Scusi bruges til en, man ikke kender. Til venner: scusa.|scusi=undskyld|Ét ord er nok.|Mi scusi! // Scusi! Mi dispiace!
Non è niente.|Det gør ikke noget.|Spørg, om alt er godt.|Tutto [bene]?|Er alt godt?|Tutto bene? er «er alt godt?», ordret «alt godt».|tutto=alt; bene=godt|Intet verbum er nødvendigt.|Sta bene? // Tutto a posto?
Sì, sì, grazie. È in vacanza?|Ja ja, tak. Er De på ferie?|Sig ja, du er turist.|Sì, sono [turista / un turista / una turista].|Ja, jeg er turist.|Turista er ens for mænd og kvinder. Man kan udelade «en»: sono turista.|sono=jeg er; turista=turist|Sono + det, du er.|Sì, sono in vacanza. // Sì!
Buone vacanze!|God ferie!|Sig mange tak og farvel.|Grazie [mille / tante]! Arrivederci!|Mange tak! Farvel!|«Mange tak» er grazie mille, ordret «tusind tak».|grazie mille=mange tak; arrivederci=farvel|Mille står efter grazie.|Mille grazie! Arrivederci! // Grazie, arrivederci!`,
    end: 'Arrivederci!|Farvel!',
    tip: 'Scusi bruges også, når du vil have nogens opmærksomhed. Permesso siger man, når man skal forbi.',
  },
  {
    id: 'wifi', photo: 'bar', title: 'C’è il wifi?', da: 'Spørg om wifi', who: 'Barista',
    setting: 'Du sidder på en café med din telefon. I siger Lei.',
    turns: `Mi dica!|Ja, hvad skulle det være?|Spørg, om der er wifi.|Scusi, [c’è] il wifi?|Undskyld, er der wifi?|C’è er både «der er» og «er der?». Tonen viser, at det er et spørgsmål.|scusi=undskyld; c’è=er der; il wifi=wifi|Samme ord i spørgsmål og svar.|C’è il wifi? // Avete il wifi?
Sì, certo.|Ja, selvfølgelig.|Spørg, hvad koden er.|[Qual è] la password?|Hvad er koden?|«Hvad er koden?» er qual è la password. Qual è skrives uden apostrof.|qual è=hvad er (hvilken); la password=koden|Qual è + tingen med artikel.|E la password? // La password, per favore?
«Caffè», con due effe.|«Caffè» med to f’er.|Spørg: Med accent?|[Con] l’accento?|Med accent?|Con er «med». Det modsatte er senza, «uden».|con=med; l’accento=accenten|Italiensk siger «med accenten».|È con l’accento? // Con accento?
No, senza.|Nej, uden.|Sig, at det virker. Tak!|[Funziona]! Grazie!|Det virker! Tak!|Funziona er «det virker».|funziona=det virker|Verbet alene er en hel sætning.|Perfetto, funziona! // Ok, funziona, grazie!`,
    end: 'Bene!|Godt!',
    tip: 'Wifi udtales uai-fai. Mange caféer har koden skrevet på kvitteringen.',
  },
  {
    id: 'colore', photo: 'toejbutik', title: 'Di che colore?', da: 'Køb en T-shirt', who: 'Commessa',
    setting: 'Du er i en lille butik. I siger Lei.',
    turns: `Buongiorno! Cerca qualcosa?|Goddag! Leder De efter noget?|Sig ja, en T-shirt.|Sì, una [maglietta].|Ja, en T-shirt.|Maglietta er en T-shirt og hunkøn: una maglietta.|una maglietta=en T-shirt|Ting med en eller et foran er nok.|Sì, una maglietta, per favore. // Cerco una maglietta.
Di che colore?|I hvilken farve?|Sig: rød.|[Rossa].|Rød.|La maglietta er hunkøn. Derfor rossa, ikke rosso.|rossa=rød|Farven retter sig efter tingen.|Rossa, per favore. // Rossa, grazie.
Questa?|Den her?|Sig ja, den er flot.|Sì, è [bella].|Ja, den er flot.|«Flot» eller «smuk» er bello i hankøn og bella i hunkøn.|è=den er; bella=flot|È + tillægsord på -a.|Sì, è molto bella! // Bella!
Costa dieci euro.|Den koster ti euro.|Sig okay, tak.|[Va bene], grazie.|Okay, tak.|Va bene er «okay», ordret «det går godt».|va bene=okay|Va bene kan altid bruges, når man siger ja til noget.|Ok, grazie. // Perfetto, grazie.`,
    end: 'Grazie a Lei!|Selv tak!',
    tip: 'Nogle farver ændrer sig ikke: blu, rosa og viola er ens i hankøn, hunkøn og flertal.',
  },
  {
    id: 'lavoro-breve', photo: 'incontro', title: 'Che lavoro fai?', da: 'Fortæl, hvad du laver', who: 'Giulia',
    setting: 'Du taler med Giulia på en bænk. I siger tu.',
    turns: `Io sono insegnante. E tu, che lavoro fai?|Jeg er lærer. Og du, hvad laver du?|Sig, at du arbejder på kontor.|[Lavoro] in ufficio.|Jeg arbejder på kontor.|Lavoro er «jeg arbejder». «På kontor» er in ufficio, uden artikel.|lavoro=jeg arbejder; in ufficio=på kontor|Verbet på -o er «jeg».|Lavoro in un ufficio. // Io lavoro in ufficio.
Ti piace?|Kan du lide det?|Sig ja, meget.|Sì, [molto / tanto / moltissimo].|Ja, meget.|Molto er «meget». Her står det alene.|molto=meget|Kort svar på ti piace?|Sì, mi piace molto. // Sì, mi piace!
Lavori anche oggi?|Arbejder du også i dag?|Sig nej, du er på ferie.|No, sono [in vacanza / in ferie].|Nej, jeg er på ferie.|«På ferie» er in vacanza, uden artikel.|sono=jeg er; in vacanza=på ferie|Sono in vacanza er et fast udtryk.|No, oggi no. // No! Sono in vacanza!
Beato te!|Heldige dig!|Spørg: Og dig, arbejder du i dag?|E tu? [Lavori] oggi?|Og du? Arbejder du i dag?|Lavori er «du arbejder». Endelsen -i viser du.|e tu=og du; lavori=arbejder du; oggi=i dag|Spørgsmålet har samme ordstilling som et udsagn.|E tu, lavori oggi?`,
    end: 'Sì, purtroppo! Ciao!|Ja, desværre! Hej!',
    tip: 'Om et fag uden artikel bruger man essere: sono insegnante, sono medico.',
  },
  {
    id: 'biglietto-bus', photo: 'autobusstop', title: 'Va in centro?', da: 'Find den rigtige bus', who: 'Autista',
    setting: 'Bussen standser. Du spørger chaufføren. I siger Lei.',
    turns: `Buongiorno!|Goddag!|Spørg, om bussen kører til centrum.|Buongiorno! [Va] in centro?|Goddag! Kører den til centrum?|Va er formen for han, hun, den og De: «kører den». Den kommer af andare.|va=kører den; in centro=til centrum|«Den» siges ikke. Va in centro? er nok.|Questo autobus va in centro? // Scusi, va in centro?
Sì, salga.|Ja, stig på.|Sig: En billet, tak.|[Un biglietto], per favore.|En billet, tak.|Biglietto er hankøn: un biglietto.|un biglietto=en billet|Ting + per favore.|Un biglietto, grazie. // Vorrei un biglietto.
Ecco. Dove scende?|Værsgo. Hvor skal De af?|Sig: ved stationen.|[Alla] stazione.|Ved stationen.|Alla er a + la: «ved» eller «til» stationen.|alla stazione=ved stationen|A + la stazione bliver til alla stazione.|Scendo alla stazione. // Alla stazione, grazie.
È la terza fermata.|Det er tredje stop.|Sig: Det tredje? Mange tak.|La [terza]? Grazie mille.|Det tredje? Mange tak.|Terza er «tredje». Fermata er hunkøn: la terza.|la terza=det tredje; grazie mille=mange tak|Du kan gentage for at være sikker.|La terza, grazie! // Ok, la terza. Grazie!`,
    end: 'Prego!|Selv tak!',
    tip: 'Køb helst billetten i en tabaccheria, før du står på, og stempl den i bussen.',
  },
  {
    id: 'al-telefono', photo: 'telefono', title: 'Pronto?', da: 'Ring til en ven', who: 'Signora Russo',
    setting: 'Du ringer til Marco, men hans mor tager telefonen. I siger Lei.',
    turns: `Pronto?|Hallo?|Sig goddag, og sig, hvem du er.|Buongiorno, [sono] Tonny.|Goddag, det er Tonny.|I telefonen siger man sono + navn, «jeg er», hvor dansk siger «det er».|sono=jeg er (det er)|Sono + navn.|Buongiorno, signora. Sono Tonny. // Buongiorno, sono un amico di Marco.
Buongiorno! Cerca Marco?|Goddag! Søger De Marco?|Sig ja, og spørg, om Marco er hjemme.|Sì, Marco è [a casa / in casa]?|Ja, er Marco hjemme?|A casa er «hjemme», uden artikel.|è=er; a casa=hjemme|Navnet kan stå først i spørgsmålet.|Sì, è a casa? // Sì. C’è Marco?
No, è al lavoro.|Nej, han er på arbejde.|Sig okay, du ringer senere.|Va bene, [chiamo / telefono] dopo.|Okay, jeg ringer senere.|Chiamo er «jeg ringer». Presente kan bruges om noget, der sker om lidt.|va bene=okay; chiamo=jeg ringer; dopo=senere|Verbum + tid.|Ok, chiamo dopo. // Va bene, chiamo più tardi.
Va bene.|Okay.|Sig tak og farvel.|Grazie, signora. [Arrivederci / ArrivederLa]!|Tak. Farvel!|Arrivederci er høfligt og passer til en, man ikke kender godt.|signora=frue; arrivederci=farvel|Signora bruges meget mere end «frue» på dansk.|Grazie, arrivederci! // Grazie mille, arrivederci!`,
    end: 'Arrivederci!|Farvel!',
    tip: 'Pronto betyder egentlig «klar». Det siges kun, når man tager telefonen eller vil høre, om den anden er der.',
  },
  {
    id: 'chiuso', photo: 'portone', title: 'È chiuso?', da: 'Spørg, hvornår der er åbent', who: 'Signora',
    setting: 'Du står foran en lukket butik. En dame kommer forbi. I siger Lei.',
    turns: `Cerca qualcosa?|Leder De efter noget?|Spørg, om butikken er lukket.|Il negozio è [chiuso]?|Er butikken lukket?|Chiuso er «lukket». Negozio er hankøn: chiuso.|il negozio=butikken; è=er; chiuso=lukket|Samme ordstilling som «butikken er lukket».|È chiuso? // Scusi, è chiuso?
Sì, adesso è chiuso.|Ja, nu er der lukket.|Spørg, hvornår den åbner.|[Quando] apre?|Hvornår åbner den?|Quando er «hvornår».|quando=hvornår; apre=åbner den|«Den» siges ikke.|A che ora apre? // E quando apre?
Alle quattro.|Klokken fire.|Sig: I dag?|[Oggi]?|I dag?|Oggi er «i dag».|oggi=i dag|Ét ord med spørgsmålstone.|Anche oggi? // Oggi alle quattro?
Sì, oggi e domani.|Ja, i dag og i morgen.|Sig: Meget godt, tak.|[Molto] bene, grazie.|Meget godt, tak.|Foran bene betyder molto «meget».|molto bene=meget godt|Molto står foran.|Benissimo, grazie! // Perfetto, grazie.`,
    end: 'Prego, arrivederci!|Selv tak, farvel!',
    tip: 'Mange butikker har lukket et par timer midt på dagen. På døren står orario med åbningstiderne.',
  },
  {
    id: 'allergia', photo: 'gelato', title: 'Senza noci', da: 'Sig, hvad du ikke vil have', who: 'Gelataio',
    setting: 'Du vil købe is, men tåler ikke nødder. I siger tu.',
    turns: `Ciao! Cono o coppetta?|Hej! Vaffel eller bæger?|Sig: et bæger, tak.|Una [coppetta], per favore.|Et bæger, tak.|Coppetta er et lille bæger: una coppetta. En vaffel er un cono.|una coppetta=et bæger|En eller et + ting.|Una coppetta, grazie. // Coppetta, per favore.
Che gusti?|Hvilke smage?|Sig: citron og jordbær.|[Limone] e fragola.|Citron og jordbær.|Smagen siges uden artikel: limone e fragola.|limone=citron; e=og; fragola=jordbær|Smag + e + smag.|Limone e fragola, per favore. // Fragola e limone.
Con le noci sopra?|Med valnødder på?|Sig nej tak: uden nødder.|No, grazie, [senza] noci.|Nej tak, uden valnødder.|Senza er «uden», og der kommer ingen artikel efter.|no, grazie=nej tak; senza=uden; noci=valnødder|Senza + ting.|No, senza noci, per favore. // No, sono allergico. // No, sono allergica.
Va bene! Panna?|Okay! Flødeskum?|Sig ja, lidt.|Sì, [un po’ / poca].|Ja, lidt.|Un po’ er «lidt». Apostroffen er med, fordi det er en forkortelse af poco.|un po’=lidt|Un po’ kan stå alene.|Sì, grazie, un po’. // Sì, poca.`,
    end: 'Ecco a te!|Værsgo!',
    tip: 'Tåler man ikke nødder, siger en mand sono allergico alle noci og en kvinde sono allergica alle noci. Noci er valnødder, og nocciole er hasselnødder. Spørg altid, hvad der er i.',
  },
  {
    id: 'buonanotte', photo: 'hotel', title: 'Buonanotte', da: 'Få din nøgle, og sig godnat', who: 'Portiere',
    setting: 'Du kommer sent hjem til hotellet. I siger Lei.',
    turns: `Buonasera! Che numero?|Godaften! Hvilket nummer?|Sig: nummer tolv.|Buonasera! Il [dodici].|Godaften! Nummer tolv.|Tolv er dodici. Med il foran betyder det «nummer tolv».|il dodici=nummer tolv|Il + tal.|Dodici, per favore. // Camera dodici.
Ecco la chiave.|Her er nøglen.|Sig tak, og spørg, hvornår der er morgenmad.|Grazie. [Quando] è la colazione?|Tak. Hvornår er der morgenmad?|Quando er «hvornår».|quando=hvornår; è=er; la colazione=morgenmaden|Spørgeord + è + tingen.|A che ora è la colazione? // Quando c’è la colazione?
Dalle sette. Ma il caffè è già pronto alle sei!|Fra klokken syv. Men kaffen er klar allerede klokken seks!|Sig: Hvor dejligt!|[Che] bello!|Hvor dejligt!|Che + tillægsord er et udråb: che bello!|che bello=hvor dejligt|Kun to ord.|Bene! // Ottimo! // Perfetto!
Buonanotte!|Godnat!|Sig godnat, og at I ses i morgen.|Buonanotte, a [domani]!|Godnat, vi ses i morgen!|Domani er «i morgen». A domani er «vi ses i morgen».|buonanotte=godnat; a domani=vi ses i morgen|A + tidspunkt er en hilsen.|Buonanotte! A domani!`,
    end: 'A domani!|Vi ses i morgen!',
    tip: 'Buonanotte siger man kun, når nogen skal sove. Ellers er det buonasera.',
  },
])
