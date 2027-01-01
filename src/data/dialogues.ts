// Samtaler fra hverdagen i Palermo, skrevet af Claude til brugeren.
// Først spilles samtalen: den anden siger noget, og brugeren skriver selv hele svaret (tæller ikke i status).
// Derefter øves ét hul fra hvert svar (område `dialoghi`), og de kommer igen i den daglige repetition.
// Samtalernes id'er og rækkefølgen af replikker må ikke ændres: status i databasen er knyttet til dem
// (øvelser: `dl:<samtale>:<nr>`, gennemført: `talk:<samtale>`). Nye replikker tilføjes sidst.
// Brugerens svar er skrevet, så de passer uanset brugerens køn.

import { TALKS } from './talks'
import { withCommon } from './talks/types'

export interface Turn {
  /** Hvem der taler, hvis det skifter undervejs. Ellers bruges samtalens `who`. */
  who?: string
  /** Den andens replik og dens danske oversættelse. */
  them: string
  themDa: string
  /** Hvad brugeren skal sige, på dansk. */
  cue: string
  /** Forslag til svar og dets danske oversættelse. */
  reply: string
  replyDa: string
  /** Andre hele svar, der også er rigtige. */
  alts?: string[]
  /** Svaret med ___ . Sættes answers[0] ind, får man `reply` (testet). */
  task: string
  answers: string[]
  explain: string
  /** Hjælp til den, der ikke kender ordene endnu: ordene med dansk, og kort om, hvordan svaret er bygget. */
  help?: { words: [string, string][]; build?: string }
}

export interface Dialogue {
  id: string
  title: string
  da: string
  who: string
  /** Kort om situationen, og om man siger tu eller Lei. */
  setting: string
  turns: Turn[]
  /** Den andens afsluttende replik. */
  end: { them: string; themDa: string }
  /** Godt at vide i praksis. */
  tip: string
}

const FIRST: Dialogue[] = [
  {
    id: 'bar',
    title: 'Al bar',
    da: 'På bar',
    who: 'Barista',
    setting: 'Du står ved disken i en bar om formiddagen. I siger Lei til hinanden.',
    turns: [
      {
        them: 'Buongiorno! Cosa prende?', themDa: 'Goddag! Hvad skal De have?',
        cue: 'Hils, og bestil en kaffe og en arancina med kød.',
        reply: 'Buongiorno! Vorrei un caffè e un’arancina alla carne.', replyDa: 'Goddag! Jeg vil gerne have en kaffe og en arancina med kød.',
        alts: ['Buongiorno! Vorrei un caffè e un’arancina al ragù.', 'Buongiorno, un caffè e un’arancina alla carne, per favore.', 'Buongiorno! Un caffè e un’arancina al ragù, per favore.'],
        task: 'Buongiorno! ___ un caffè e un’arancina alla carne.', answers: ['vorrei', 'prendo'],
        explain: 'Vorrei (jeg vil gerne have) er condizionale af volere og den høflige måde at bestille på. Prendo (jeg tager) er også helt almindeligt.',
        help: { words: [['vorrei', 'jeg vil gerne have'], ['un caffè', 'en kaffe'], ['e', 'og'], ['un’arancina', 'en fyldt riskugle'], ['alla carne', 'med kød']], build: 'Hilsen, vorrei og det, du vil have. Fyldet siges med a.' },
      },
      {
        them: 'L’arancina la vuole calda?', themDa: 'Vil De have arancinaen varm?',
        cue: 'Sig ja, varm, og vær høflig.',
        reply: 'Sì, calda, per favore.', replyDa: 'Ja, varm, vær så venlig.',
        alts: ['Sì, per favore.', 'Sì, grazie.', 'Sì, la vorrei calda, per favore.', 'Calda, per favore.'],
        task: 'Sì, calda, ___.', answers: ['per favore', 'per piacere', 'grazie'],
        explain: 'Per favore bruges, når man beder om noget. Per piacere betyder det samme, og grazie passer også, når man siger ja tak.',
        help: { words: [['calda', 'varm'], ['per favore', 'vær så venlig']], build: 'Calda ender på -a, fordi l’arancina er hunkøn.' },
      },
      {
        them: 'Al banco o al tavolo?', themDa: 'Ved disken eller ved bordet?',
        cue: 'Sig ved disken, tak. Spørg, om du skal betale ved kassen først.',
        reply: 'Al banco, grazie. Devo pagare prima alla cassa?', replyDa: 'Ved disken, tak. Skal jeg betale ved kassen først?',
        alts: ['Al banco, grazie. Devo pagare prima?', 'Al banco, grazie. Pago prima alla cassa?', 'Al banco, grazie. Si paga prima alla cassa?'],
        task: 'Al banco, grazie. ___ prima alla cassa?', answers: ['devo pagare', 'pago', 'si paga', 'bisogna pagare'],
        explain: 'Devo pagare = jeg skal betale: dovere bøjes, og det næste verbum står i grundform. Dansk «skal» bliver til dovere, når noget er nødvendigt.',
        help: { words: [['al banco', 'ved disken'], ['devo', 'skal jeg'], ['pagare', 'betale'], ['prima', 'først'], ['alla cassa', 'ved kassen']], build: 'Devo + grundform.' },
      },
      {
        them: 'No, paga dopo. Vuole altro?', themDa: 'Nej, De betaler bagefter. Skal De have andet?',
        cue: 'Bed også om et glas vand.',
        reply: 'Sì, anche un bicchiere d’acqua, per favore.', replyDa: 'Ja, også et glas vand, tak.',
        alts: ['Sì, un bicchiere d’acqua, per favore.', 'Sì, vorrei anche un bicchiere d’acqua.', 'Sì, vorrei anche un bicchiere d’acqua, per favore.'],
        task: 'Sì, anche un ___ d’acqua, per favore.', answers: ['bicchiere'],
        explain: 'Un bicchiere d’acqua = et glas vand. Efter mængden kommer di (her d’ foran vokal), selv om dansk ikke har noget ord der.',
        help: { words: [['anche', 'også'], ['un bicchiere', 'et glas'], ['d’acqua', 'vand']], build: 'Først glasset, så d’ + det, der er i.' },
      },
      {
        them: 'Naturale o frizzante?', themDa: 'Uden eller med brus?',
        cue: 'Sig uden brus, tak, og spørg, hvad det bliver i alt.',
        reply: 'Naturale, grazie. Quant’è?', replyDa: 'Uden brus, tak. Hvad bliver det?',
        alts: ['Naturale, grazie. Quanto pago?', 'Naturale, grazie. Quanto fa?', 'Naturale, grazie. Quanto viene?'],
        task: 'Naturale, grazie. ___?', answers: ['quant’è', 'quanto pago', 'quanto fa', 'quanto viene', 'quanto le devo'],
        explain: 'Quant’è? er kort for quanto è? og spørger om hele beløbet. Om prisen på én ting siger man quanto costa?',
        help: { words: [['naturale', 'uden brus'], ['quant’è', 'hvad bliver det']], build: 'To helt korte sætninger.' },
      },
    ],
    end: { them: 'Sono quattro euro e cinquanta.', themDa: 'Det bliver fire euro og halvtreds.' },
    tip: 'I Palermo hedder det arancina (hunkøn). I det østlige Sicilien siger man arancino. Nogle barer vil have, at du betaler ved kassen først og viser kvitteringen (lo scontrino) ved disken, så spørg eller se, hvad de andre gør.',
  },
  {
    id: 'mercato',
    title: 'Al mercato',
    da: 'På markedet',
    who: 'Venditore',
    setting: 'Du køber frugt og grønt på markedet. I siger Lei til hinanden.',
    turns: [
      {
        them: 'Buongiorno! Oggi le arance sono buonissime!', themDa: 'Goddag! I dag er appelsinerne rigtig gode!',
        cue: 'Spørg, hvad appelsinerne koster.',
        reply: 'Quanto costano le arance?', replyDa: 'Hvad koster appelsinerne?',
        alts: ['Buongiorno! Quanto costano le arance?', 'Quanto vengono le arance?', 'Quanto costano?'],
        task: '___ le arance?', answers: ['quanto costano', 'quanto vengono'],
        explain: 'Quanto costano, fordi le arance er flertal. Om én ting siger man quanto costa. Quanto vengono bruges også meget på markedet.',
        help: { words: [['quanto costano', 'hvad koster (flertal)'], ['le arance', 'appelsinerne']], build: 'Verbet følger appelsinerne, der er flertal.' },
      },
      {
        them: 'Due euro al chilo.', themDa: 'To euro kiloet.',
        cue: 'Sig, at så tager du et kilo af dem.',
        reply: 'Allora ne prendo un chilo.', replyDa: 'Så tager jeg et kilo (af dem).',
        alts: ['Allora prendo un chilo.', 'Ne prendo un chilo.', 'Allora un chilo, per favore.', 'Allora prendo un chilo di arance.'],
        task: 'Allora ___ prendo un chilo.', answers: ['ne'],
        explain: 'Ne betyder «af dem» og bruges, når man siger en mængde af noget, der lige er nævnt. På dansk udelader vi det tit, men ikke på italiensk.',
        help: { words: [['allora', 'så'], ['ne', 'af dem'], ['prendo', 'jeg tager'], ['un chilo', 'et kilo']], build: 'Ne står foran verbet, mængden efter.' },
      },
      {
        them: 'Ecco a Lei. Poi?', themDa: 'Værsgo. Og så?',
        cue: 'Bed også om et halvt kilo tomater.',
        reply: 'Vorrei anche mezzo chilo di pomodori.', replyDa: 'Jeg vil også gerne have et halvt kilo tomater.',
        alts: ['Anche mezzo chilo di pomodori, per favore.', 'Vorrei anche mezzo chilo di pomodori, per favore.', 'Mezzo chilo di pomodori, per favore.'],
        task: 'Vorrei anche ___ di pomodori.', answers: ['mezzo chilo', 'cinquecento grammi', '500 grammi'],
        explain: 'Mezzo chilo står uden artikel, ikke «un mezzo chilo» som i dansk «et halvt kilo». Derefter kommer di.',
        help: { words: [['vorrei', 'jeg vil gerne have'], ['anche', 'også'], ['mezzo chilo', 'et halvt kilo'], ['di pomodori', 'tomater']], build: 'Mængde + di + ting, uden artikel.' },
      },
      {
        them: 'Questi grandi o quelli piccoli?', themDa: 'De store her eller de små der?',
        cue: 'Sig de små, og spørg, om de er modne.',
        reply: 'Quelli piccoli. Sono maturi?', replyDa: 'De små. Er de modne?',
        alts: ['Quelli piccoli, per favore. Sono maturi?', 'Quelli piccoli, grazie. Sono maturi?'],
        task: 'Quelli piccoli. Sono ___?', answers: ['maturi'],
        explain: 'Maturi ender på -i, fordi pomodori er hankøn flertal. Om appelsiner (le arance) ville det være mature.',
        help: { words: [['quelli', 'dem'], ['piccoli', 'små'], ['sono maturi', 'er de modne']], build: 'Begge ord ender på -i, fordi tomaterne er hankøn flertal.' },
      },
      {
        them: 'Maturissimi! Li mangia oggi?', themDa: 'Helt modne! Spiser De dem i dag?',
        cue: 'Sig nej, du spiser dem i morgen.',
        reply: 'No, li mangio domani.', replyDa: 'Nej, jeg spiser dem i morgen.',
        alts: ['No, domani.', 'No, li mangerò domani.'],
        task: 'No, ___ domani.', answers: ['li mangio', 'li mangerò'],
        explain: 'Li er akkusativ: hvad spiser jeg? Tomaterne. I pomodori er hankøn flertal, derfor li (lo i ental, la og le i hunkøn). Pronomenet står foran verbet: li mangio. Ne betyder «af dem» og kræver en mængde: ne mangio due. Sælgeren siger Lei til dig (li mangia), men du svarer om dig selv: li mangio.',
        help: { words: [['li', 'dem'], ['mangio', 'jeg spiser'], ['domani', 'i morgen']], build: 'Li står foran verbet.' },
      },
      {
        them: 'Serve altro?', themDa: 'Skal der være andet?',
        cue: 'Sig nej tak, det er alt. Spørg, om du kan betale med kort.',
        reply: 'No, grazie, basta così. Posso pagare con la carta?', replyDa: 'Nej tak, det er alt. Kan jeg betale med kort?',
        alts: ['No, grazie, basta così. Posso pagare con carta?', 'No, grazie. Posso pagare con la carta?', 'No, grazie, va bene così. Posso pagare con la carta?'],
        task: 'No, grazie, ___. Posso pagare con la carta?', answers: ['basta così', 'va bene così', 'a posto così', 'è tutto'],
        explain: 'Basta così betyder ordret «det er nok sådan» og er det almindelige svar, når man ikke skal have mere.',
        help: { words: [['basta così', 'det er alt'], ['posso', 'kan jeg'], ['pagare', 'betale'], ['con la carta', 'med kort']], build: 'Posso + grundform.' },
      },
    ],
    end: { them: 'No, mi dispiace, solo contanti.', themDa: 'Nej, desværre, kun kontanter.' },
    tip: 'Hav kontanter og små sedler med på markedet. Ordet er contanti. Vil du bare kigge, siger du «Do solo un’occhiata, grazie».',
  },
  {
    id: 'casa',
    title: 'Un problema in casa',
    da: 'Et problem i lejligheden',
    who: 'Giulia',
    setting: 'Du ringer til Giulia, som udlejer lejligheden. I er dus (tu).',
    turns: [
      {
        them: 'Ciao, sono Giulia! Tutto bene nell’appartamento?', themDa: 'Hej, det er Giulia! Er alt godt i lejligheden?',
        cue: 'Hils. Sig, at lejligheden er dejlig, men at der er et problem.',
        reply: 'Ciao Giulia! L’appartamento è bello, ma c’è un problema.', replyDa: 'Hej Giulia! Lejligheden er dejlig, men der er et problem.',
        alts: ['Ciao Giulia! L’appartamento è bellissimo, ma c’è un problema.', 'Ciao! L’appartamento è bello, ma c’è un problema.', 'Ciao Giulia! L’appartamento è bello, ma ho un problema.'],
        task: 'Ciao Giulia! L’appartamento è bello, ma ___ un problema.', answers: ['c’è'],
        explain: 'C’è = der er (ental). I flertal hedder det ci sono: ci sono due problemi. È alene kan ikke betyde «der er».',
        help: { words: [['l’appartamento', 'lejligheden'], ['è', 'er'], ['bello', 'dejlig'], ['ma', 'men'], ['c’è', 'der er'], ['un problema', 'et problem']], build: 'To sætninger med ma (men) imellem.' },
      },
      {
        them: 'Oh no! Che cosa è successo?', themDa: 'Åh nej! Hvad er der sket?',
        cue: 'Sig, at det varme vand ikke virker.',
        reply: 'L’acqua calda non funziona.', replyDa: 'Det varme vand virker ikke.',
        alts: ['Non c’è acqua calda.', 'Non c’è l’acqua calda.', 'Manca l’acqua calda.', 'L’acqua calda non va.'],
        task: 'L’acqua calda ___.', answers: ['non funziona', 'non va'],
        explain: 'Non funziona = virker ikke, og det kan bruges om alt fra bruser til wifi. Non står altid foran verbet.',
        help: { words: [['l’acqua calda', 'det varme vand'], ['non funziona', 'virker ikke']], build: 'Non står lige foran verbet.' },
      },
      {
        them: 'Da quando?', themDa: 'Siden hvornår?',
        cue: 'Sig siden i går aftes.',
        reply: 'Da ieri sera.', replyDa: 'Siden i går aftes.',
        alts: ['Non funziona da ieri sera.'],
        task: 'Da ___.', answers: ['ieri sera'],
        explain: 'Ieri sera = i går aftes. På samme måde: ieri mattina (i går morges) og domani sera (i morgen aften). Uden præposition og artikel.',
        help: { words: [['da', 'siden'], ['ieri sera', 'i går aftes']], build: 'Et svar på «siden hvornår» begynder med da.' },
      },
      {
        them: 'Hai provato a riaccendere la caldaia?', themDa: 'Har du prøvet at tænde kedlen igen?',
        cue: 'Sig ja, det har du prøvet, men der sker ikke noget.',
        reply: 'Sì, ho provato, ma non succede niente.', replyDa: 'Ja, det har jeg prøvet, men der sker ikke noget.',
        alts: ['Sì, ho provato, ma non succede nulla.', 'Sì, ci ho provato, ma non succede niente.', 'Sì, ma non succede niente.'],
        task: 'Sì, ho provato, ma non succede ___.', answers: ['niente', 'nulla'],
        explain: 'Niente = ingenting. Når niente står efter verbet, skal der også være non foran: non succede niente. Dobbelt nægtelse er rigtigt på italiensk.',
        help: { words: [['ho provato', 'jeg har prøvet'], ['ma', 'men'], ['non succede niente', 'der sker ikke noget']], build: 'Non foran verbet og niente bagefter.' },
      },
      {
        them: 'Va bene, chiamo il tecnico. Domani mattina sei a casa?', themDa: 'Fint, jeg ringer til teknikeren. Er du hjemme i morgen formiddag?',
        cue: 'Sig ja, du er hjemme til klokken elleve.',
        reply: 'Sì, sono a casa fino alle undici.', replyDa: 'Ja, jeg er hjemme til klokken elleve.',
        alts: ['Sì, fino alle undici.', 'Sì, sono in casa fino alle undici.', 'Sì, ci sono fino alle undici.'],
        task: 'Sì, sono a casa ___ undici.', answers: ['fino alle'],
        explain: 'Fino alle undici = indtil klokken elleve. Fino a + le bliver til fino alle, fordi klokkeslæt har artiklen le (le ore).',
        help: { words: [['sono', 'jeg er'], ['a casa', 'hjemme'], ['fino alle undici', 'til klokken elleve']], build: 'Sono + sted + tid.' },
      },
      {
        them: 'Perfetto. C’è altro?', themDa: 'Perfekt. Er der andet?',
        cue: 'Spørg, hvad adgangskoden til wifi er.',
        reply: 'Sì, qual è la password del wifi?', replyDa: 'Ja, hvad er adgangskoden til wifi?',
        alts: ['Qual è la password del wifi?', 'Sì, qual è la password del wi-fi?'],
        task: 'Sì, ___ la password del wifi?', answers: ['qual è'],
        explain: 'Qual è skrives i to ord uden apostrof. Når dansk spørger «hvad er» om adgangskode, navn eller nummer, bruger italiensk quale og ikke che cosa.',
        help: { words: [['qual è', 'hvad er'], ['la password', 'adgangskoden'], ['del wifi', 'til wifi']], build: 'Qual è + ting med artikel.' },
      },
    ],
    end: { them: 'È scritta sotto il router. A domani!', themDa: 'Den står under routeren. Vi ses i morgen!' },
    tip: '«Non funziona» klarer det meste: la doccia (bruseren), il riscaldamento (varmen), la lavatrice (vaskemaskinen), la chiave (nøglen).',
  },
  {
    id: 'autobus',
    title: 'In autobus a Mondello',
    da: 'Med bus til Mondello',
    who: 'Signora',
    setting: 'Først køber du billetter. Derefter spørger du en dame ved stoppestedet. Alle siger Lei.',
    turns: [
      {
        who: 'Tabaccaio',
        them: 'Buongiorno, mi dica.', themDa: 'Goddag, hvad kan jeg hjælpe med?',
        cue: 'Hils, og spørg, om de har billetter til bussen.',
        reply: 'Buongiorno, avete i biglietti per l’autobus?', replyDa: 'Goddag, har I billetter til bussen?',
        alts: ['Buongiorno, avete biglietti per l’autobus?', 'Buongiorno, avete i biglietti dell’autobus?', 'Buongiorno, vendete i biglietti per l’autobus?', 'Buongiorno, avete biglietti dell’autobus?'],
        task: 'Buongiorno, ___ i biglietti per l’autobus?', answers: ['avete', 'vendete', 'ha'],
        explain: 'Avete (I har) bruges, når man spørger en butik, også selv om der kun står én person. Vendete (I sælger) passer også.',
        help: { words: [['avete', 'har I'], ['i biglietti', 'billetterne'], ['per l’autobus', 'til bussen']], build: 'Til en butik siger man avete, «har I».' },
      },
      {
        who: 'Tabaccaio',
        them: 'Sì. Quanti biglietti vuole?', themDa: 'Ja. Hvor mange billetter vil De have?',
        cue: 'Sig, at du gerne vil have to.',
        reply: 'Ne vorrei due, per favore.', replyDa: 'Jeg vil gerne have to, tak.',
        alts: ['Due, per favore.', 'Ne vorrei due.', 'Ne prendo due.', 'Due, grazie.', 'Vorrei due biglietti, per favore.'],
        task: '___ due, per favore.', answers: ['ne vorrei', 'ne prendo', 'ne voglio'],
        explain: 'Ne vorrei due: ne står for «af dem», når man kun siger tallet. Uden ne lyder sætningen ufærdig på italiensk.',
        help: { words: [['ne', 'af dem'], ['vorrei', 'jeg vil gerne have'], ['due', 'to']], build: 'Ne + verbum + tal.' },
      },
      {
        them: 'Buongiorno! Aspetta anche Lei l’autobus?', themDa: 'Goddag! Venter De også på bussen?',
        cue: 'Sig ja, og spørg, hvilken bus der kører til Mondello.',
        reply: 'Sì. Quale autobus va a Mondello?', replyDa: 'Ja. Hvilken bus kører til Mondello?',
        alts: ['Sì. Che autobus va a Mondello?', 'Sì. Scusi, quale autobus va a Mondello?', 'Sì, quale autobus va a Mondello?'],
        task: 'Sì. ___ autobus va a Mondello?', answers: ['quale', 'che'],
        explain: 'Quale = hvilken, når man vælger mellem flere. Che autobus bruges også i daglig tale. Bemærk va a: a foran byer og bydele.',
        help: { words: [['quale autobus', 'hvilken bus'], ['va', 'kører'], ['a Mondello', 'til Mondello']], build: 'Quale + ting + verbum.' },
      },
      {
        them: 'L’806. Passa da questa fermata.', themDa: '806. Den kører forbi dette stoppested.',
        cue: 'Spørg, hvor tit den kommer.',
        reply: 'Ogni quanto passa?', replyDa: 'Hvor tit kommer den?',
        alts: ['E ogni quanto passa?', 'Ogni quanto tempo passa?', 'Quanto spesso passa?'],
        task: '___ passa?', answers: ['ogni quanto', 'ogni quanto tempo', 'quanto spesso'],
        explain: 'Ogni quanto = hvor tit, ordret «hver hvor meget». Svaret har samme form: ogni venti minuti (hvert tyvende minut).',
        help: { words: [['ogni quanto', 'hvor tit'], ['passa', 'kommer den forbi']], build: '«Den» siges ikke.' },
      },
      {
        them: 'Dipende, a volte bisogna aspettare un po’.', themDa: 'Det kommer an på det, nogle gange må man vente lidt.',
        cue: 'Spørg, hvor du skal stå af for at komme til stranden.',
        reply: 'E dove devo scendere per la spiaggia?', replyDa: 'Og hvor skal jeg stå af for at komme til stranden?',
        alts: ['Dove devo scendere per la spiaggia?', 'E dove scendo per la spiaggia?', 'Dove scendo per la spiaggia?', 'E dove devo scendere per andare alla spiaggia?'],
        task: 'E dove devo ___ per la spiaggia?', answers: ['scendere'],
        explain: 'Scendere = stå af (og gå ned). Det modsatte er salire, stå på. Efter devo står verbet i grundform.',
        help: { words: [['e dove', 'og hvor'], ['devo scendere', 'skal jeg stå af'], ['per la spiaggia', 'til stranden']], build: 'Devo + grundform.' },
      },
      {
        them: 'Vado anch’io a Mondello. Glielo dico io!', themDa: 'Jeg skal også til Mondello. Jeg siger det til Dem!',
        cue: 'Sig tak, det er meget venligt af Dem.',
        reply: 'Grazie, è molto gentile!', replyDa: 'Tak, det er meget venligt af Dem!',
        alts: ['Grazie, Lei è molto gentile!', 'Grazie mille, è molto gentile!', 'Grazie, molto gentile!'],
        task: 'Grazie, è molto ___!', answers: ['gentile'],
        explain: 'Gentile = venlig, og ordet er ens i hankøn og hunkøn. È er her Lei-formen: De er meget venlig. Til en ven siger man sei molto gentile.',
        help: { words: [['è', 'De er'], ['molto', 'meget'], ['gentile', 'venlig']], build: 'È betyder også «De er».' },
      },
    ],
    end: { them: 'Si figuri! Ecco l’autobus!', themDa: 'Det var så lidt! Der er bussen!' },
    tip: 'Linje 806 kører til Mondello, men ruter, tider og billetpriser ændres. Tjek hos busselskabet AMAT eller i deres app myAMAT, før du tager af sted.',
  },
  {
    id: 'ristorante',
    title: 'Al ristorante',
    da: 'På restaurant',
    who: 'Cameriere',
    setting: 'I er to, der vil spise aftensmad. Tjeneren taler til jer begge (voi), og du siger Lei.',
    turns: [
      {
        them: 'Buonasera, avete prenotato?', themDa: 'Godaften, har I bestilt bord?',
        cue: 'Sig nej, og spørg, om de har et ledigt bord til to.',
        reply: 'No. Avete un tavolo libero per due?', replyDa: 'Nej. Har I et ledigt bord til to?',
        alts: ['No, avete un tavolo per due?', 'No. C’è un tavolo libero per due?', 'No. C’è un tavolo per due?', 'No, non abbiamo prenotato. Avete un tavolo per due?', 'No. Avete un tavolo libero per due persone?'],
        task: 'No. Avete un tavolo ___ per due?', answers: ['libero', 'disponibile'],
        explain: 'Libero = ledig, også om taxi og plads (è libero questo posto?). Tillægsordet står efter navneordet: un tavolo libero.',
        help: { words: [['avete', 'har I'], ['un tavolo', 'et bord'], ['libero', 'ledigt'], ['per due', 'til to']], build: 'Avete + ting + per + antal.' },
      },
      {
        them: 'Certo! Ecco il menù.', themDa: 'Selvfølgelig! Her er menuen.',
        cue: 'Sig tak, og spørg, hvad tjeneren anbefaler jer.',
        reply: 'Grazie. Che cosa ci consiglia?', replyDa: 'Tak. Hvad anbefaler De os?',
        alts: ['Grazie. Cosa ci consiglia?', 'Grazie. Che cosa consiglia?', 'Grazie. Cosa consiglia?'],
        task: 'Grazie. Che cosa ___?', answers: ['ci consiglia', 'consiglia'],
        explain: 'Ci consiglia: ci (os) er dativ, for man anbefaler noget til nogen (consigliare a). Det står foran verbet, og consiglia er Lei-formen af consigliare. Er du alene, siger du mi consiglia.',
        help: { words: [['che cosa', 'hvad'], ['ci', 'os'], ['consiglia', 'anbefaler De']], build: 'Ci står foran verbet.' },
      },
      {
        them: 'La pasta con le sarde è la nostra specialità.', themDa: 'Pasta med sardiner er vores specialitet.',
        cue: 'Sig fint, den tager du.',
        reply: 'Va bene, la prendo.', replyDa: 'Fint, den tager jeg.',
        alts: ['Va bene, prendo la pasta con le sarde.', 'Va bene, prendo quella.', 'Perfetto, la prendo.', 'Bene, la prendo.'],
        task: 'Va bene, ___ prendo.', answers: ['la'],
        explain: 'La er akkusativ: hvad tager jeg? La pasta, som er hunkøn ental, derfor la. Pronomenet står foran verbet. Om il pesce ville det være lo prendo.',
        help: { words: [['va bene', 'fint'], ['la', 'den'], ['prendo', 'jeg tager']], build: 'La står foran verbet, fordi retten er hunkøn.' },
      },
      {
        them: 'E da bere?', themDa: 'Og at drikke?',
        cue: 'Bestil en halv liter af husets vin og en flaske vand.',
        reply: 'Mezzo litro di vino della casa e una bottiglia d’acqua.', replyDa: 'En halv liter af husets vin og en flaske vand.',
        alts: ['Mezzo litro di vino della casa e una bottiglia d’acqua, per favore.', 'Vorrei mezzo litro di vino della casa e una bottiglia d’acqua.', 'Vorremmo mezzo litro di vino della casa e una bottiglia d’acqua.'],
        task: 'Mezzo litro di vino ___ e una bottiglia d’acqua.', answers: ['della casa'],
        explain: 'Vino della casa = husets vin. Ejeforhold udtrykkes med di, og di + la bliver til della. Italiensk har ikke noget genitiv-s.',
        help: { words: [['mezzo litro', 'en halv liter'], ['di vino della casa', 'husets vin'], ['e', 'og'], ['una bottiglia', 'en flaske'], ['d’acqua', 'vand']], build: 'Mængde + di + ting, to gange.' },
      },
      {
        them: 'Va tutto bene?', themDa: 'Er alt, som det skal være?',
        cue: 'Sig ja, det hele smager rigtig godt.',
        reply: 'Sì, è tutto buonissimo!', replyDa: 'Ja, det hele smager rigtig godt!',
        alts: ['Sì, è tutto molto buono!', 'Sì, è tutto ottimo!', 'Sì, è buonissimo!', 'Sì, tutto buonissimo!', 'Sì, è tutto squisito!'],
        task: 'Sì, è tutto ___!', answers: ['buonissimo', 'molto buono', 'ottimo', 'squisito', 'delizioso', 'davvero buono'],
        explain: 'Buonissimo = rigtig god. Om mad bruger man buono og ikke bello. Endelsen -issimo gør et tillægsord stærkere.',
        help: { words: [['è', 'er'], ['tutto', 'det hele'], ['buonissimo', 'rigtig godt']], build: '-issimo betyder «rigtig».' },
      },
      {
        them: 'Desiderate un dolce?', themDa: 'Ønsker I en dessert?',
        cue: 'Sig nej tak, og bed om regningen.',
        reply: 'No, grazie. Ci porta il conto, per favore?', replyDa: 'Nej tak. Kan vi få regningen?',
        alts: ['No, grazie. Il conto, per favore.', 'No, grazie. Ci può portare il conto, per favore?', 'No, grazie. Possiamo avere il conto?', 'No, grazie. Mi porta il conto, per favore?'],
        task: 'No, grazie. Ci porta ___, per favore?', answers: ['il conto'],
        explain: 'Il conto = regningen på en restaurant. En regning for strøm eller telefon hedder derimod la bolletta. Ci porta = bringer De os.',
        help: { words: [['ci', 'os'], ['porta', 'bringer De'], ['il conto', 'regningen']], build: 'Ci står foran verbet.' },
      },
    ],
    end: { them: 'Subito!', themDa: 'Med det samme!' },
    tip: 'På regningen kan der stå coperto. Det er et fast beløb per person for bord og brød, ikke en fejl.',
  },
  {
    id: 'farmacia',
    title: 'In farmacia',
    da: 'På apoteket',
    who: 'Farmacista',
    setting: 'Du er blevet syg og går på apoteket. I siger Lei til hinanden.',
    turns: [
      {
        them: 'Buongiorno, come posso aiutarLa?', themDa: 'Goddag, hvordan kan jeg hjælpe Dem?',
        cue: 'Hils, og sig, at du har ondt i halsen og feber.',
        reply: 'Buongiorno. Ho mal di gola e la febbre.', replyDa: 'Goddag. Jeg har ondt i halsen og feber.',
        alts: ['Buongiorno. Ho mal di gola e febbre.', 'Buongiorno. Ho la febbre e mal di gola.', 'Buongiorno. Ho il mal di gola e la febbre.'],
        task: 'Buongiorno. Ho ___ e la febbre.', answers: ['mal di gola', 'il mal di gola'],
        explain: 'Ho mal di gola = jeg har ondt i halsen. Samme mønster: mal di testa (hovedet), mal di pancia (maven), mal di denti (tænderne).',
        help: { words: [['ho', 'jeg har'], ['mal di gola', 'ondt i halsen'], ['e', 'og'], ['la febbre', 'feber']], build: 'Ho + to ting. Kun la febbre har artikel.' },
      },
      {
        them: 'Quando è cominciato?', themDa: 'Hvornår begyndte det?',
        cue: 'Sig, at du har haft det dårligt i tre dage.',
        reply: 'Sto male da tre giorni.', replyDa: 'Jeg har haft det dårligt i tre dage.',
        alts: ['Tre giorni fa.', 'È cominciato tre giorni fa.', 'Da tre giorni.'],
        task: 'Sto male ___ tre giorni.', answers: ['da'],
        explain: 'Da + presente bruges om noget, der er begyndt og stadig varer ved: sto male da tre giorni. Dansk siger «har haft», men italiensk bruger presente.',
        help: { words: [['sto male', 'jeg har det dårligt'], ['da tre giorni', 'i tre dage']], build: 'Presente + da, fordi det stadig er i gang.' },
      },
      {
        them: 'Ha anche la tosse?', themDa: 'Har De også hoste?',
        cue: 'Sig ja, især om natten.',
        reply: 'Sì, soprattutto di notte.', replyDa: 'Ja, især om natten.',
        alts: ['Sì, soprattutto la notte.', 'Sì, specialmente di notte.', 'Sì, specialmente la notte.'],
        task: 'Sì, soprattutto ___.', answers: ['di notte', 'la notte'],
        explain: 'Di notte = om natten i almindelighed. På samme måde di giorno, di mattina og di sera.',
        help: { words: [['soprattutto', 'især'], ['di notte', 'om natten']], build: 'Di + notte uden artikel.' },
      },
      {
        them: 'Prende già altri farmaci?', themDa: 'Tager De allerede anden medicin?',
        cue: 'Sig nej, du tager ingen medicin.',
        reply: 'No, non prendo farmaci.', replyDa: 'Nej, jeg tager ingen medicin.',
        alts: ['No, non prendo nessun farmaco.', 'No, non prendo medicine.', 'No, non prendo altri farmaci.', 'No, non prendo niente.'],
        task: 'No, ___ farmaci.', answers: ['non prendo', 'non prendo altri', 'non uso'],
        explain: 'Non prendo farmaci: man «tager» medicin med prendere som på dansk. Dansk «ingen» bliver her bare til non foran verbet.',
        help: { words: [['non prendo', 'jeg tager ikke'], ['farmaci', 'medicin']], build: 'Non foran verbet, tingen uden artikel.' },
      },
      {
        them: 'Allora prenda queste pastiglie.', themDa: 'Så skal De tage disse tabletter.',
        cue: 'Spørg, hvor mange gange om dagen du skal tage dem.',
        reply: 'Quante volte al giorno devo prenderle?', replyDa: 'Hvor mange gange om dagen skal jeg tage dem?',
        alts: ['Quante volte al giorno le devo prendere?', 'Quante volte al giorno?', 'Quante volte devo prenderle al giorno?'],
        task: 'Quante volte al giorno ___?', answers: ['devo prenderle', 'le devo prendere', 'le prendo'],
        explain: 'Devo prenderle: le er akkusativ (hvad skal jeg tage?) og står for le pastiglie, hunkøn flertal. Med dovere kan pronomenet hænge på grundformen eller stå foran: le devo prendere.',
        help: { words: [['quante volte', 'hvor mange gange'], ['al giorno', 'om dagen'], ['devo', 'skal jeg'], ['prenderle', 'tage dem']], build: 'Le (dem) hænger bag på grundformen.' },
      },
      {
        them: 'Tre volte al giorno, dopo i pasti.', themDa: 'Tre gange om dagen efter måltiderne.',
        cue: 'Spørg, hvor du finder en læge, hvis det ikke går over.',
        reply: 'E se non passa, dove trovo un medico?', replyDa: 'Og hvis det ikke går over, hvor finder jeg så en læge?',
        alts: ['Se non passa, dove trovo un medico?', 'E se non passa, dove posso trovare un medico?', 'E se non passa, dove trovo un dottore?'],
        task: 'E se ___, dove trovo un medico?', answers: ['non passa', 'non mi passa', 'non migliora'],
        explain: 'Non passa = det går ikke over. Passare bruges både om tid og smerter: mi è passato betyder «det er gået over».',
        help: { words: [['e se', 'og hvis'], ['non passa', 'det ikke går over'], ['dove', 'hvor'], ['trovo', 'finder jeg'], ['un medico', 'en læge']], build: 'Se + presente, og så spørgsmålet.' },
      },
    ],
    end: { them: 'Le scrivo l’indirizzo di un ambulatorio qui vicino.', themDa: 'Jeg skriver adressen på en lægeklinik i nærheden til Dem.' },
    tip: 'Apoteker kendes på det grønne kors. Ved akut fare ringer du 112. Ho bisogno di un medico = jeg har brug for en læge.',
  },
  {
    id: 'strada',
    title: 'Per strada',
    da: 'Spørg om vej',
    who: 'Passante',
    setting: 'Du står med kortet på gaden, og en forbipasserende stopper. I siger Lei til hinanden.',
    turns: [
      {
        them: 'Buongiorno, ha bisogno di aiuto?', themDa: 'Goddag, har De brug for hjælp?',
        cue: 'Sig ja tak, og spørg, hvordan man kommer til katedralen.',
        reply: 'Sì, grazie. Come si arriva alla Cattedrale?', replyDa: 'Ja tak. Hvordan kommer man til katedralen?',
        alts: ['Sì, grazie. Come arrivo alla Cattedrale?', 'Sì, grazie. Dov’è la Cattedrale?', 'Sì, grazie. Come si va alla Cattedrale?', 'Sì, grazie. Come posso arrivare alla Cattedrale?'],
        task: 'Sì, grazie. ___ alla Cattedrale?', answers: ['come si arriva', 'come arrivo', 'come si va', 'come posso arrivare', 'come vado'],
        explain: 'Come si arriva = hvordan kommer man hen. Si betyder her «man», og verbet står i 3. person ental.',
        help: { words: [['come', 'hvordan'], ['si arriva', 'kommer man'], ['alla cattedrale', 'til katedralen']], build: 'Si + verbum betyder «man».' },
      },
      {
        them: 'Vada sempre dritto, poi giri a sinistra al semaforo.', themDa: 'Gå hele tiden ligeud, og drej så til venstre ved lyskrydset.',
        cue: 'Bed personen gentage det langsommere.',
        reply: 'Può ripetere più lentamente, per favore?', replyDa: 'Kan De gentage det langsommere?',
        alts: ['Può ripetere più piano, per favore?', 'Può ripetere più lentamente?', 'Può parlare più lentamente, per favore?', 'Può ripetere, per favore?', 'Scusi, può ripetere più lentamente, per favore?'],
        task: 'Può ripetere ___, per favore?', answers: ['più lentamente', 'più piano'],
        explain: 'Più lentamente = langsommere. Più foran ordet svarer til dansk -ere. Più piano bruges også, men kan samtidig betyde «lavere».',
        help: { words: [['può', 'kan De'], ['ripetere', 'gentage'], ['più lentamente', 'langsommere']], build: 'Può + grundform.' },
      },
      {
        them: 'Certo! Dritto fino al semaforo e poi a sinistra.', themDa: 'Selvfølgelig! Ligeud til lyskrydset og så til venstre.',
        cue: 'Spørg, om det er langt herfra.',
        reply: 'È lontano da qui?', replyDa: 'Er det langt herfra?',
        alts: ['È lontana da qui?', 'È lontano?', 'È molto lontano da qui?', 'È lontana?'],
        task: 'È ___ da qui?', answers: ['lontano', 'lontana', 'distante'],
        explain: 'Lontano da qui = langt herfra. Afstand fra et sted udtrykkes med da. Lontana passer også, fordi la Cattedrale er hunkøn.',
        help: { words: [['è', 'er det'], ['lontano', 'langt'], ['da qui', 'herfra']], build: 'È + tillægsord. «Det» siges ikke.' },
      },
      {
        them: 'No, sono dieci minuti.', themDa: 'Nej, det er ti minutter.',
        cue: 'Sig, at så går du derhen (til fods).',
        reply: 'Allora ci vado a piedi.', replyDa: 'Så går jeg derhen.',
        alts: ['Allora vado a piedi.', 'Bene, ci vado a piedi.', 'Perfetto, ci vado a piedi.', 'Allora ci vado a piedi, grazie.'],
        task: 'Allora ___ vado a piedi.', answers: ['ci'],
        explain: 'Ci står for stedet, der lige er nævnt (derhen), og kommer foran verbet. At gå til fods hedder andare a piedi.',
        help: { words: [['allora', 'så'], ['ci', 'derhen'], ['vado', 'jeg går'], ['a piedi', 'til fods']], build: 'Ci står foran verbet.' },
      },
      {
        them: 'Lei da dove viene?', themDa: 'Hvor kommer De fra?',
        cue: 'Sig, at du kommer fra Danmark.',
        reply: 'Vengo dalla Danimarca.', replyDa: 'Jeg kommer fra Danmark.',
        alts: ['Dalla Danimarca.', 'Sono danese.', 'Io vengo dalla Danimarca.'],
        task: 'Vengo ___ Danimarca.', answers: ['dalla'],
        explain: 'Dalla = da + la. Lande har artikel (la Danimarca), så da smelter sammen med den. Om en by siger man vengo da Copenaghen.',
        help: { words: [['vengo', 'jeg kommer'], ['dalla Danimarca', 'fra Danmark']], build: 'Da + la Danimarca = dalla.' },
      },
      {
        them: 'Parla bene l’italiano!', themDa: 'De taler godt italiensk!',
        cue: 'Sig tak, og sig, at du har lært det i nogle måneder.',
        reply: 'Grazie! Lo studio da qualche mese.', replyDa: 'Tak! Jeg har lært det i nogle måneder.',
        alts: ['Grazie, lo studio da alcuni mesi.', 'Grazie! Studio italiano da qualche mese.', 'Grazie! Studio l’italiano da qualche mese.', 'Grazie, lo sto studiando da qualche mese.', 'Grazie! Lo imparo da qualche mese.'],
        task: 'Grazie! ___ da qualche mese.', answers: ['lo studio', 'lo sto studiando', 'lo imparo', 'studio italiano', 'studio l’italiano'],
        explain: 'Lo studio da qualche mese: presente + da, fordi du stadig er i gang. Lo er akkusativ (hvad studerer jeg?) og står for l’italiano, hankøn ental. Efter qualche står ordet i ental: qualche mese.',
        help: { words: [['lo', 'det'], ['studio', 'jeg lærer'], ['da', 'i (siden)'], ['qualche mese', 'nogle måneder']], build: 'Presente + da, fordi du stadig lærer det.' },
      },
    ],
    end: { them: 'Complimenti! Buona giornata!', themDa: 'Flot klaret! Hav en god dag!' },
    tip: 'Vil du selv stoppe nogen på gaden, så begynd med «Scusi». Til børn og unge siger man «Scusa».',
  },
  {
    id: 'vicina',
    title: 'La vicina di casa',
    da: 'Snak med naboen',
    who: 'Rosaria',
    setting: 'Du møder naboen Rosaria på trappen. I er dus (tu).',
    turns: [
      {
        them: 'Ciao! Sei qui in vacanza?', themDa: 'Hej! Er du her på ferie?',
        cue: 'Sig ja, du bliver i Palermo i fire uger.',
        reply: 'Sì, resto a Palermo per quattro settimane.', replyDa: 'Ja, jeg bliver i Palermo i fire uger.',
        alts: ['Sì, rimango a Palermo per quattro settimane.', 'Sì, resto a Palermo quattro settimane.', 'Sì, sto a Palermo per quattro settimane.', 'Sì, rimango a Palermo quattro settimane.', 'Sì, resto qui per quattro settimane.'],
        task: 'Sì, ___ a Palermo per quattro settimane.', answers: ['resto', 'rimango', 'sto', 'resterò', 'rimarrò', 'starò'],
        explain: 'Resto = jeg bliver (et sted), af restare. Rimango af rimanere betyder det samme. Diventare betyder derimod at blive til noget.',
        help: { words: [['resto', 'jeg bliver'], ['a Palermo', 'i Palermo'], ['per', 'i'], ['quattro settimane', 'fire uger']], build: 'Verbum + sted + per + periode.' },
      },
      {
        them: 'Che bello! Ti piace la città?', themDa: 'Hvor dejligt! Kan du lide byen?',
        cue: 'Sig ja, du kan rigtig godt lide den.',
        reply: 'Sì, mi piace molto!', replyDa: 'Ja, jeg kan rigtig godt lide den!',
        alts: ['Sì, mi piace tantissimo!', 'Sì, moltissimo!', 'Sì, mi piace tanto!', 'Sì, mi piace moltissimo!', 'Sì, molto!'],
        task: 'Sì, ___ molto!', answers: ['mi piace'],
        explain: 'Mi piace betyder ordret «den behager mig». Byen er subjekt, så verbet står i ental. Om flere ting: mi piacciono.',
        help: { words: [['mi piace', 'jeg kan lide'], ['molto', 'meget']], build: 'Molto står efter verbet.' },
      },
      {
        them: 'Che cosa hai fatto ieri?', themDa: 'Hvad lavede du i går?',
        cue: 'Sig, at du i går besøgte Teatro Massimo.',
        reply: 'Ieri ho visitato il Teatro Massimo.', replyDa: 'I går besøgte jeg Teatro Massimo.',
        alts: ['Ho visitato il Teatro Massimo.', 'Ieri ho visto il Teatro Massimo.', 'Ho visto il Teatro Massimo.'],
        task: 'Ieri ___ il Teatro Massimo.', answers: ['ho visitato', 'ho visto'],
        explain: 'Ho visitato er passato prossimo med avere. Dansk datid «besøgte» bliver til passato prossimo, når det er en afsluttet handling. Besøger du en person, siger man andare a trovare.',
        help: { words: [['ieri', 'i går'], ['ho visitato', 'jeg har besøgt'], ['il teatro', 'teatret'], ['massimo', 'størst (teatrets navn)']], build: 'Tid + ho + participium.' },
      },
      {
        them: 'Conosci già qualcuno qui?', themDa: 'Kender du allerede nogen her?',
        cue: 'Sig nej, du kender ikke nogen endnu.',
        reply: 'No, non conosco ancora nessuno.', replyDa: 'Nej, jeg kender ikke nogen endnu.',
        alts: ['No, non conosco nessuno.', 'No, ancora nessuno.', 'No, non ancora.'],
        task: 'No, non conosco ancora ___.', answers: ['nessuno'],
        explain: 'Nessuno = ingen. Efter verbet kræver nessuno også non foran: non conosco nessuno. Qualcuno (nogen) bruges i spørgsmål og bekræftende sætninger.',
        help: { words: [['non conosco', 'jeg kender ikke'], ['ancora', 'endnu'], ['nessuno', 'nogen (ingen)']], build: 'Non foran, nessuno bagefter.' },
      },
      {
        them: 'Allora sabato vieni a cena da noi!', themDa: 'Så kommer du til middag hos os på lørdag!',
        cue: 'Sig meget gerne, og spørg hvad tid.',
        reply: 'Volentieri! A che ora?', replyDa: 'Meget gerne! Hvad tid?',
        alts: ['Volentieri, grazie! A che ora?', 'Molto volentieri! A che ora?', 'Con piacere! A che ora?'],
        task: 'Volentieri! ___?', answers: ['a che ora', 'per che ora', 'a che ora vengo'],
        explain: 'A che ora = hvad tid, hvornår på dagen. A skal med, også i svaret: alle otto (klokken otte).',
        help: { words: [['volentieri', 'meget gerne'], ['a che ora', 'hvad tid']], build: 'To korte udtryk.' },
      },
      {
        them: 'Alle otto e mezza.', themDa: 'Klokken halv ni.',
        cue: 'Sig perfekt, og spørg, hvad du kan tage med.',
        reply: 'Perfetto! Che cosa posso portare?', replyDa: 'Perfekt! Hvad kan jeg tage med?',
        alts: ['Perfetto! Cosa posso portare?', 'Perfetto! Che cosa porto?', 'Perfetto! Cosa porto?', 'Perfetto! Posso portare qualcosa?'],
        task: 'Perfetto! Che cosa posso ___?', answers: ['portare'],
        explain: 'Portare = tage med hen til nogen. Prendere betyder at tage noget til sig. Bemærk, at otto e mezza er halv ni: man tæller fra den hele time før.',
        help: { words: [['perfetto', 'perfekt'], ['che cosa', 'hvad'], ['posso portare', 'kan jeg tage med']], build: 'Posso + grundform.' },
      },
    ],
    end: { them: 'Niente, solo la fame! A sabato!', themDa: 'Ingenting, kun din appetit! Vi ses på lørdag!' },
    tip: 'Selv om værten siger «niente», er det pænt at tage lidt med, fx dolci fra et konditori (una pasticceria).',
  },
]

/** Alle samtaler: de otte første og dem i src/data/talks. */
export const DIALOGUES: Dialogue[] = [
  ...FIRST.map((d) => ({ ...d, turns: d.turns.map((t) => ({ ...t, help: t.help && { ...t.help, words: withCommon(t.help.words, t.reply) } })) })),
  ...TALKS,
]

export const DIALOGUE_BY_ID = new Map(DIALOGUES.map((d) => [d.id, d]))

/** Markør-række, der viser, at samtalen er gennemført. */
export const talkKey = (id: string) => `talk:${id}`

export const TALK_RULES: string[] = [
  'Sig svaret højt, før du skriver det. Det er dét, du skal kunne i Palermo.',
  'Tryk på højttaleren for at høre, hvad den anden siger. Prøv at lytte, før du læser. Når du har svaret, kan du også høre svaret.',
  'Når du skriver hele svaret selv, findes der mange rigtige måder at sige det på. Appen kender kun nogle af dem, så sammenlign med forslaget. Denne del tæller ikke i din status.',
  'Bagefter øver du ét hul fra hvert svar. De svar tæller, og de kommer igen i Dagens repetition.',
  'Brug Lei til voksne, du ikke kender: prende, vuole, può, scusi. Brug tu til venner, børn og dem, der selv siger tu: prendi, vuoi, puoi, scusa.',
]

/** Sætninger, der redder en samtale, når man går i stå. */
export const RESCUE_PHRASES: [it: string, da: string][] = [
  ['Scusi, non ho capito.', 'Undskyld, det forstod jeg ikke.'],
  ['Può ripetere, per favore?', 'Kan De gentage det?'],
  ['Può parlare più lentamente?', 'Kan De tale langsommere?'],
  ['Che cosa significa …?', 'Hvad betyder …?'],
  ['Come si dice … in italiano?', 'Hvordan siger man … på italiensk?'],
  ['Me lo può scrivere?', 'Kan De skrive det ned til mig?'],
  ['Un momento, per favore.', 'Et øjeblik.'],
  ['Sto imparando l’italiano.', 'Jeg er ved at lære italiensk.'],
  ['Possiamo parlare in italiano?', 'Kan vi tale italiensk?'],
]
