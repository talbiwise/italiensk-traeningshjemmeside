import type { PrepUse } from './prepUses'

export interface PronounUse extends PrepUse {
  /** Afsnit på hjælpesiden (nøgle i PRONOUN_HELP), når det ikke er øvelsens egen del. */
  help?: string
}

// Reglen bag hver pronominøvelse med flere eksempler. Den vises under svaret, også når det er rigtigt.
// `ids` er øvelsernes id'er i pronouns.ts. Testet: hver øvelse har netop én regel.
// Reglen skal handle om det, brugeren selv skriver i hullet. Er pladsen givet i opgaven, hører den ikke til reglen (testet).

export const PRONOUN_USES: PronounUse[] = [
  // Akkusativ
  {
    rule: 'Dansk «den», «det» og «dem» afgør ikke formen. Se på artiklen i det italienske ord: il eller lo → lo, la → la, i eller gli → li, le → le. En mand → lo, en kvinde → la. Ved l’ skal du kende ordets køn.', ids: 'd1 d2 d3 d10 f1 f3 f6 f7 f9 f11 m1 m2 m10 m13 m14 m16', help: 'diretti',
    examples: [['Il latte? Lo bevo.', 'Mælken? Den drikker jeg.'], ['La chiave? La cerco.', 'Nøglen? Den leder jeg efter.'], ['Gli spaghetti? Li cucino.', 'Spaghettien? Den laver jeg.'], ['Le olive? Le mangio.', 'Olivenerne? Dem spiser jeg.']],
  },
  {
    rule: 'Akkusativ er den, der er direkte påvirket. «Mig, dig, os, jer» hedder mi, ti, ci og vi sammen med et verbum. Me, te, noi og voi er de ubundne former.', ids: 'd6 d7 m15 l10', help: 'diretti',
    examples: [['Mi vedi?', 'Kan du se mig?'], ['Ci aiutano sempre.', 'De hjælper os altid.'], ['Vi accompagno.', 'Jeg følger jer.']],
  },
  {
    rule: 'Nogle verber tager akkusativ på italiensk, selv om dansk har en præposition: chiamare, aspettare, cercare, ascoltare og guardare. Ringraziare tager også akkusativ.', ids: 'd4 d5 d15 d16 m3', help: 'diretti',
    examples: [['La chiamo stasera.', 'Jeg ringer til hende i aften.'], ['Li cerco da un’ora.', 'Jeg har ledt efter dem i en time.'], ['Vi ascolto.', 'Jeg lytter til jer.']],
  },
  {
    rule: 'Lo og la bliver normalt til l’ foran en vokal og foran ho, hai, ha osv. Li og le forkortes aldrig.', ids: 'd8 d9 d14 d17',
    examples: [['L’ascolto spesso.', 'Jeg lytter tit til den.'], ['Li aspetto.', 'Jeg venter på dem.']],
  },
  {
    rule: 'Når lo, la, li eller le står foran ho, hai, ha osv., bøjes participiet efter dem: -o, -a, -i, -e.', ids: 'd12 d13',
    examples: [['La lettera? L’ho scritta ieri.', 'Brevet? Det skrev jeg i går.'], ['I biscotti? Li ho mangiati.', 'Småkagerne? Dem har jeg spist.'], ['Il film? L’ho visto.', 'Filmen? Den har jeg set.']],
  },
  {
    rule: 'Lo bruges også om «det», når det ikke er en bestemt ting, men et udsagn eller en egenskab.', ids: 'd11 d18',
    examples: [['Lo so.', 'Det ved jeg.'], ['Lo dico sempre.', 'Det siger jeg altid.'], ['Sono stanchi? No, non lo sono.', 'Er de trætte? Nej, det er de ikke.']],
  },
  {
    rule: 'Med fare og lasciare (få til, lade) og med vedere og sentire + grundform er personen akkusativ: lo, la, li, le.', ids: 'd19 d20 d21',
    examples: [['La faccio entrare.', 'Jeg lader hende komme ind.'], ['Li vedo giocare.', 'Jeg ser dem lege.'], ['Lo lascio parlare.', 'Jeg lader ham tale.']],
  },
  // Dativ
  {
    rule: 'Dativ er den, der er indirekte påvirket, altså modtageren. På italiensk står der a foran personen. Formerne er mi, ti, gli/le, ci, vi, gli.', ids: 'i1 i2 i4 i5 i8 i15 i19 f2 f5 f8 m4', help: 'indiretti',
    examples: [['Le offro un caffè.', 'Jeg byder hende på en kaffe.'], ['Gli mando una foto.', 'Jeg sender ham et billede.'], ['Ti spiego tutto.', 'Jeg forklarer dig det hele.']],
  },
  {
    rule: 'Rispondere, chiedere og domandare tager a, så personen er dativ, selv om dansk ikke har nogen præposition.', ids: 'i3 i9 i10',
    examples: [['Le chiedo il nome.', 'Jeg spørger hende om navnet.'], ['Non ti rispondo.', 'Jeg svarer dig ikke.'], ['Gli domando l’ora.', 'Jeg spørger ham, hvad klokken er.']],
  },
  {
    rule: 'Med piacere står den, der kan lide noget, altid i dativ: mi, ti, gli/le, ci, vi, gli. Er det én ting eller et verbum i grundform, man kan lide, hedder det piace.', ids: 'i6 i20 i21 i22 i24 i27 i33',
    examples: [['Le piace leggere.', 'Hun kan lide at læse.'], ['Mi piace il mare.', 'Jeg kan lide havet.'], ['Vi piace Palermo?', 'Kan I lide Palermo?']],
  },
  {
    rule: 'Er det flere ting, man kan lide, hedder det piacciono. Personen står stadig i dativ: mi, ti, gli/le, ci, vi, gli.', ids: 'i7 i23 i25 i26',
    examples: [['Mi piacciono le olive.', 'Jeg kan lide oliven.'], ['Ti piacciono i gatti?', 'Kan du lide katte?'], ['Gli piacciono i dolci.', 'Han kan lide søde sager.']],
  },
  {
    rule: 'Er det en person, man kan lide, er den person subjekt: piaccio (jeg), piaci (du), piace (han, hun). Den, der kan lide, står i dativ.', ids: 'i28 i29',
    examples: [['Gli piaci.', 'Han kan lide dig.'], ['Mi piace Anna.', 'Jeg kan lide Anna.'], ['Non le piaccio.', 'Hun kan ikke lide mig.']],
  },
  {
    rule: 'Piacere danner passato prossimo med essere, og participiet følger det, man kan lide: è piaciuto, è piaciuta, sono piaciuti, sono piaciute.', ids: 'i30 i31 i32',
    examples: [['Ti è piaciuta la cena?', 'Kunne du lide middagen?'], ['Mi sono piaciute le arancine.', 'Jeg kunne godt lide arancinerne.'], ['Gli è piaciuto il concerto.', 'Han kunne godt lide koncerten.']],
  },
  {
    rule: 'Ved mancare og servire er tingen subjekt, og personen står i dativ: mi, ti, gli/le, ci, vi, gli.', ids: 'i14 i18',
    examples: [['Le manca la Danimarca.', 'Hun savner Danmark.'], ['Gli servono due sedie.', 'Han har brug for to stole.']],
  },
  {
    rule: 'Ved kropsdele og tøj viser italiensk tit ejeren med dativ, og kropsdelen får bestemt artikel.', ids: 'i11 i12 i13',
    examples: [['Le fa male la schiena.', 'Hun har ondt i ryggen.'], ['Ti taglio i capelli.', 'Jeg klipper dit hår.'], ['Gli metto la giacca.', 'Jeg giver ham jakken på.']],
  },
  {
    rule: '«Dem» i dativ hedder gli i daglig tale. Loro er formelt og står efter verbet.', ids: 'i16',
    examples: [['Gli scrivo una lettera.', 'Jeg skriver et brev til dem.'], ['Scrivo loro una lettera.', 'Jeg skriver et brev til dem. (formelt)']],
  },
  {
    rule: 'Gli og le i dativ forkortes aldrig, heller ikke foran ho. Kun lo og la (akkusativ) bliver til l’.', ids: 'i17',
    examples: [['Le ho telefonato.', 'Jeg har ringet til hende.'], ['Gli ho parlato.', 'Jeg har talt med ham.'], ['L’ho chiamata.', 'Jeg har ringet til hende. (akkusativ)']],
  },
  // Ubundne
  {
    rule: 'Efter en præposition bruges altid de ubundne former: me, te, lui, lei, noi, voi, loro.', ids: 'b1 b2 b3 b4 b5 b6 b7 b17',
    examples: [['Vengo con te.', 'Jeg kommer med dig.'], ['È un regalo per lei.', 'Det er en gave til hende.'], ['Andiamo da loro.', 'Vi tager hen til dem.']],
  },
  {
    rule: 'Når personen har tryk eller stilles op mod en anden, bruges den ubundne form efter verbet.', ids: 'b8',
    examples: [['Voglio vedere lei, non te.', 'Jeg vil se hende, ikke dig.'], ['Cerco voi, non loro.', 'Jeg leder efter jer, ikke dem.']],
  },
  {
    rule: 'Efter come (ligesom) og quanto (så … som) og i korte udbrud bruges me, te, lui, lei osv.', ids: 'b9 b10',
    examples: [['Lavori quanto me.', 'Du arbejder lige så meget som mig.'], ['Povera lei!', 'Stakkels hende!'], ['Cucina come te.', 'Han laver mad ligesom dig.']],
  },
  {
    rule: 'Subjektet (io, tu, lui, lei, noi, voi, loro) udelades normalt. Det skal med ved tryk, ved modsætninger, efter anche, og når verbet mangler.', ids: 'b12 b14 b15 b18',
    examples: [['Lui dorme e noi lavoriamo.', 'Han sover, og vi arbejder.'], ['Anche tu parli italiano?', 'Taler du også italiensk?'], ['Pago io!', 'Jeg betaler!']],
  },
  {
    rule: '«Det er mig» og «det er dig» hedder sono io og sei tu. Verbet bøjes efter personen.', ids: 'b11 b13',
    examples: [['Siamo noi!', 'Det er os!'], ['È lui.', 'Det er ham.'], ['Siete voi?', 'Er det jer?']],
  },
  {
    rule: 'Den ubundne form af si er sé. Den bruges efter en præposition, når det er subjektet selv.', ids: 'b16',
    examples: [['Anna parla sempre di sé.', 'Anna taler altid om sig selv.'], ['Lo tiene per sé.', 'Han beholder det for sig selv.']],
  },
  // Refleksive
  {
    rule: 'Det refleksive pronomen passer til subjektet: mi, ti, si, ci, vi, si.', ids: 'r1 r2 r3 r5 r7',
    examples: [['Ti svegli presto?', 'Vågner du tidligt?'], ['Ci riposiamo un po’.', 'Vi hviler os lidt.'], ['Si vestono.', 'De tager tøj på.']],
  },
  {
    rule: 'Refleksive verber danner passato prossimo med essere: mi sono, ti sei, si è, ci siamo, vi siete, si sono.', ids: 'r6',
    examples: [['Paolo si è alzato.', 'Paolo er stået op.'], ['Le ragazze si sono divertite.', 'Pigerne morede sig.']],
  },
  {
    rule: 'Ci, vi og si i flertal kan betyde «hinanden».', ids: 'r4 r14',
    examples: [['Si conoscono bene.', 'De kender hinanden godt.'], ['Vi scrivete ogni giorno?', 'Skriver I til hinanden hver dag?']],
  },
  {
    rule: 'Efter en præposition hedder «hinanden» l’uno … l’altro (eller l’una … l’altra om kvinder).', ids: 'r15',
    examples: [['Pensano l’uno all’altro.', 'De tænker på hinanden.'], ['Le due sorelle vivono l’una lontano dall’altra.', 'De to søstre bor langt fra hinanden.']],
  },
  {
    rule: 'Det refleksive pronomen står foran lo, la, li, le og ne, og -i bliver til -e: me lo, te la, se li, ce ne.', ids: 'c8 r8 r9 r10 r11',
    examples: [['La giacca? Me la tolgo.', 'Jakken? Den tager jeg af.'], ['Se lo compra domani.', 'Han køber den (til sig selv) i morgen.'], ['Ce ne andiamo.', 'Vi går (vores vej).']],
  },
  {
    rule: 'Mødes si med mi, ti, ci, vi, gli eller le (dativ), står si sidst, og formerne ændres ikke.', ids: 'r12',
    examples: [['Il cane gli si avvicina.', 'Hunden nærmer sig ham.'], ['Un signore ci si presenta.', 'En herre præsenterer sig for os.']],
  },
  {
    rule: '«Man» hedder si, og verbet står i 3. person.', ids: 'r13',
    examples: [['Come si dice in italiano?', 'Hvordan siger man det på italiensk?'], ['Non si fuma qui.', 'Man ryger ikke her.']],
  },
  // To pronominer
  {
    rule: 'Når to pronominer mødes, står dativ først. Mi, ti, ci og vi bliver til me, te, ce og ve foran lo, la, li og le.', ids: 'c3 c4 c5 c6 c10 c11 c12 c16 f10 m18', help: 'combinati',
    examples: [['La foto? Te la mando.', 'Billedet? Jeg sender dig det.'], ['Il vino? Ve lo porto subito.', 'Vinen? Jeg kommer med den til jer med det samme.'], ['Me li compri?', 'Køber du dem til mig?']],
  },
  {
    rule: 'Både gli og le (dativ) bliver til glie- og skrives sammen med lo, la, li, le: glielo, gliela, glieli, gliele.', ids: 'c1 c2 c9 f4', help: 'combinati',
    examples: [['Le chiavi? Gliele do domani.', 'Nøglerne? Jeg giver ham dem i morgen.'], ['Glielo dico io.', 'Det siger jeg til hende.'], ['I biglietti? Glieli mando.', 'Billetterne? Jeg sender dem til dem.']],
  },
  {
    rule: 'Glielo og gliela bliver til gliel’ foran ho, hai, ha osv. Glieli og gliele forkortes ikke.', ids: 'c7',
    examples: [['La foto? Gliel’ho mandata.', 'Billedet? Jeg har sendt ham det.'], ['Le chiavi? Gliele ho date.', 'Nøglerne? Jeg har givet hende dem.']],
  },
  {
    rule: 'Foran ne bliver mi, ti, ci og vi til me, te, ce og ve, og gli eller le bliver til gliene.', ids: 'c13 c14',
    examples: [['Te ne porto due.', 'Jeg kommer med to til dig.'], ['Gliene parlo stasera.', 'Jeg taler med ham om det i aften.']],
  },
  {
    rule: 'Får man nogen til at gøre noget ved en ting, står personen i dativ og tingen i akkusativ.', ids: 'c15',
    examples: [['Gli faccio leggere il libro.', 'Jeg får ham til at læse bogen.'], ['Glielo faccio leggere.', 'Jeg får ham til at læse den.']],
  },
  // ne og ci
  {
    rule: 'Når der står et tal eller en mængde, står ne for selve tingen.', ids: 'n1 n2 n4 n5 n7 n10',
    examples: [['Quanti caffè bevi? Ne bevo quattro.', 'Hvor mange kopper kaffe drikker du? Jeg drikker fire.'], ['Ne prendo un po’.', 'Jeg tager lidt af det.'], ['Ne abbiamo molti.', 'Vi har mange af dem.']],
  },
  {
    rule: 'Ne står for di + noget: parlare di, avere bisogno di, pensare di.', ids: 'n3 n6 n8',
    examples: [['Ne ho voglia.', 'Det har jeg lyst til.'], ['Non ne so niente.', 'Det ved jeg ikke noget om.'], ['Ne sono sicuro.', 'Det er jeg sikker på.']],
  },
  {
    rule: 'Ne kan også stå for da + et sted: derfra.', ids: 'n9',
    examples: [['La Sicilia? Ne torno adesso.', 'Sicilien? Jeg kommer tilbage derfra lige nu.'], ['Entra nel bar e ne esce subito.', 'Han går ind på baren og kommer ud (derfra) med det samme.']],
  },
  {
    rule: 'Er det bestemte ting (il, la, i, le), bruges lo, la, li, le. Er det en mængde eller «nogle», bruges ne.', ids: 'n11',
    examples: [['Prendi il pane? Sì, lo prendo.', 'Tager du brødet? Ja, det tager jeg.'], ['Prendi del pane? Sì, ne prendo.', 'Tager du noget brød? Ja, det gør jeg.']],
  },
  {
    rule: 'Ne står altid sidst, og mi, ti, si, ci og vi bliver til me, te, se, ce og ve foran det.', ids: 'n12 n13',
    examples: [['Ce ne sono tre.', 'Der er tre af dem.'], ['Te ne vai?', 'Går du?'], ['Se ne occupa Anna.', 'Det tager Anna sig af.']],
  },
  {
    rule: 'Ci står for et sted eller for in + noget: der, derhen eller deri.', ids: 'ci1 ci3 ci5 ci7 ci9',
    examples: [['Palermo? Ci abito da un mese.', 'Palermo? Der har jeg boet i en måned.'], ['Ci andiamo domani.', 'Vi tager derhen i morgen.']],
  },
  {
    rule: 'Ci står for a + noget, når det ikke er en person: pensare a, credere a, riuscire a. Efter pensare a siger man a lui, a lei osv. om personer.', ids: 'ci2 ci4 ci6 ci12',
    examples: [['Non ci credo!', 'Det tror jeg ikke på!'], ['Ci penso io.', 'Det tager jeg mig af.'], ['Ci provo.', 'Jeg prøver.']],
  },
  {
    rule: '«Der er» hedder c’è om én ting og ci sono om flere. Esserci betyder også at være der eller være hjemme.', ids: 'ci8 ci14',
    examples: [['C’è un bar qui vicino.', 'Der er en bar i nærheden.'], ['Ci sono due bagni.', 'Der er to badeværelser.']],
  },
  {
    rule: 'Stedets ci står foran lo, la, li, le og ne og bliver til ce. Sammen med mi, ti og vi står det sidst, og intet ændres.', ids: 'ci11 ci13',
    examples: [['Il pacco? Ce lo porto io.', 'Pakken? Den bringer jeg derhen.'], ['Ti ci accompagno.', 'Jeg følger dig derhen.']],
  },
  {
    rule: 'I daglig tale får avere («have») et ekstra ci, når der står lo, la, li eller le: ce l’ho, ce li ho.', ids: 'ci10',
    examples: [['Hai il biglietto? Sì, ce l’ho.', 'Har du billetten? Ja, den har jeg.'], ['Non ce li ho.', 'Dem har jeg ikke.']],
  },
  // Possessive
  {
    rule: 'Min, din osv. har normalt artikel på italiensk, og formen følger det, der ejes, ikke ejeren.', ids: 'po1 po2 po3 po4 po7 po8',
    examples: [['il mio letto', 'min seng'], ['le nostre biciclette', 'vores cykler'], ['i tuoi occhiali', 'dine briller']],
  },
  {
    rule: 'Suo betyder både «sin», «hans», «hendes» og høfligt «Deres». Formen følger det, der ejes.', ids: 'po5 po6 po10',
    examples: [['Marco vende la sua macchina.', 'Marco sælger sin bil.'], ['Ecco il suo caffè, signora.', 'Her er Deres kaffe, frue.'], ['È la camera di lei, non di lui.', 'Det er hendes værelse, ikke hans.']],
  },
  {
    rule: '«Deres», når ejeren er flere, hedder loro. Det bøjes ikke og har altid artikel, også foran familie.', ids: 'po9 po14',
    examples: [['la loro macchina', 'deres bil'], ['il loro figlio', 'deres søn'], ['i loro vestiti', 'deres tøj']],
  },
  {
    rule: 'Foran ét familiemedlem i ental udelades artiklen.', ids: 'po11 po12 po27',
    examples: [['mia moglie', 'min kone'], ['nostro nonno', 'vores bedstefar'], ['Tuo cugino è qui.', 'Din fætter er her.']],
  },
  {
    rule: 'Artiklen skal med ved familie i flertal, ved et tillægsord og normalt ved kæleformer som sorellina og mamma.', ids: 'po13 po15 po17 po28',
    examples: [['i miei fratelli', 'mine brødre'], ['la mia cara zia', 'min kære tante'], ['la mia sorellina', 'min lillesøster']],
  },
  {
    rule: 'Kærester og venner regnes ikke som familie, så artiklen skal med.', ids: 'po16',
    examples: [['la mia ragazza', 'min kæreste (en kvinde)'], ['il tuo fidanzato', 'din forlovede']],
  },
  {
    rule: 'I faste udtryk og udbrud står pronomenet tit efter navneordet, og artiklen er væk.', ids: 'po18 po19 po26',
    examples: [['a casa tua', 'hjemme hos dig'], ['Mamma mia!', 'Du godeste!'], ['Lo faccio per conto mio.', 'Jeg gør det på egen hånd.']],
  },
  {
    rule: 'Pronomenet kan stå alene: med artikel, når det står for et navneord, og normalt uden efter essere, når man bare siger, hvem der ejer noget.', ids: 'po20 po21',
    examples: [['La borsa è tua?', 'Er tasken din?'], ['Il mio caffè è caldo, il tuo è freddo.', 'Min kaffe er varm, din er kold.']],
  },
  {
    rule: 'Når det er tydeligt, hvem ejeren er, nøjes italiensk med artiklen, især ved kropsdele og tøj og sammen med mi, ti, si osv.', ids: 'po22 po23',
    examples: [['Mi tolgo le scarpe.', 'Jeg tager mine sko af.'], ['Ho lasciato l’ombrello a casa.', 'Jeg har glemt min paraply derhjemme.']],
  },
  {
    rule: '«Egen» hedder proprio og bøjes: proprio, propria, propri, proprie.', ids: 'po24',
    examples: [['con le tue proprie parole', 'med dine egne ord'], ['Ognuno ha i propri gusti.', 'Enhver har sin egen smag.']],
  },
  {
    rule: 'I miei, i tuoi og i suoi alene kan betyde forældrene eller den nærmeste familie.', ids: 'po25',
    examples: [['Vivo con i miei.', 'Jeg bor hos mine forældre.'], ['Come stanno i tuoi?', 'Hvordan har din familie det?']],
  },
  // Bydeform, hvor man selv skriver hele formen
  {
    rule: 'Efter de korte bydeformer da’, di’, fa’, sta’ og va’ fordobles pronomenets første bogstav. Kun gli fordobles ikke.', ids: 'm5 m6 m7 m8 m9',
    examples: [['Dimmi tutto!', 'Fortæl mig det hele!'], ['Fammi un favore!', 'Gør mig en tjeneste!'], ['Digli la verità!', 'Sig sandheden til ham!']],
  },
  {
    rule: 'Siger man nej til «du», bruges non + grundform. Pronomenet kan hæftes på eller stå foran.', ids: 'm11 m12',
    examples: [['Non farlo!', 'Gør det ikke!'], ['Non lo fare!', 'Gør det ikke!'], ['Non dirgli niente!', 'Sig ikke noget til ham!']],
  },
  {
    rule: 'To pronominer hæftes på bydeformen i ét ord, med dativ først.', ids: 'm17', help: 'combinati',
    examples: [['Dimmelo!', 'Sig det til mig!'], ['Mandameli!', 'Send mig dem!'], ['Compraglielo!', 'Køb den til ham!']],
  },
  // Høflig tiltale
  {
    rule: 'Høflig tiltale til én person er 3. person ental: Lei som subjekt og efter præposition, og si som refleksivt pronomen.', ids: 'l4 l5 l6',
    examples: [['Lei parla inglese?', 'Taler De engelsk?'], ['Vengo con Lei.', 'Jeg går med Dem.'], ['Dove si trova, signora?', 'Hvor befinder De Dem, frue?']],
  },
  {
    rule: '«Dem» til én person er La i akkusativ og Le i dativ. Det er hunkønsformerne, også når man taler til en mand.', ids: 'l1 l2 l3 l7 l8 l9',
    examples: [['Signor Conti, La accompagno alla porta.', 'Hr. Conti, jeg følger Dem til døren.'], ['Le porto il menù?', 'Skal jeg komme med menukortet til Dem?'], ['Glielo spiego, dottore.', 'Jeg forklarer Dem det, doktor.']],
  },
  {
    rule: 'Til flere personer bruger man normalt voi og vi, også når man er høflig. Loro er meget formelt.', ids: 'l11',
    examples: [['Signori, vi aspettiamo alle otto.', 'Mine damer og herrer, vi venter Dem klokken otte.'], ['Voi siete danesi?', 'Er I danskere?']],
  },
  // Faste udtryk
  {
    rule: 'Nogle udtryk har et fast la, som ikke står for noget bestemt: farcela, avercela con og smetterla.', ids: 'e1 e2 e5 e6',
    examples: [['Ce la facciamo!', 'Vi klarer det!'], ['Luca ce l’ha con me.', 'Luca er sur på mig.'], ['Smettetela!', 'Hold op, I to!']],
  },
  {
    rule: 'I cavarsela og prendersela ligger la fast, mens det refleksive pronomen passer til personen: me la, te la, se la.', ids: 'e3 e4 e7',
    examples: [['Te la cavi bene.', 'Du klarer dig godt.'], ['Se la prende per niente.', 'Han bliver fornærmet over ingenting.']],
  },
]

export const PRONOUN_USE_BY_ID = new Map(PRONOUN_USES.flatMap((u) => u.ids.split(' ').map((id) => [id, u] as const)))

/** Den del af hjælpesiden (nøgle i PRONOUN_HELP), der forklarer det, brugeren skulle vælge i øvelsen. */
export function pronounHelpSub(item: { id: string; sub: string }): string {
  return PRONOUN_USE_BY_ID.get(item.id.replace(/^pr:/, ''))?.help ?? item.sub
}
