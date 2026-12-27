import type { Phrase } from './prepositionGuide'

// Reglen bag hver præpositionsøvelse med flere eksempler. Den vises under svaret, også når det er rigtigt.
// `ids` er øvelsernes id'er i prepositions.ts og heavyPrepositions.ts. Testet: hver øvelse har netop én regel.

export interface PrepUse {
  rule: string
  examples: Phrase[]
  ids: string
}

export const PREP_USES: PrepUse[] = [
  // a
  {
    rule: 'Byer og små øer tager a, både når dansk siger «i» og «til».', ids: 'a1 a2 a13 a28',
    examples: [['Studio a Bologna.', 'Jeg studerer i Bologna.'], ['Domani andiamo a Cefalù.', 'I morgen tager vi til Cefalù.'], ['Passo una settimana a Ustica.', 'Jeg er en uge på Ustica.']],
  },
  {
    rule: 'Klokkeslæt står med a + artikel. Kun mezzogiorno og mezzanotte er uden artikel.', ids: 'a4 a14 a15 a36',
    examples: [['Il negozio apre alle nove.', 'Butikken åbner klokken ni.'], ['Mangio all’una.', 'Jeg spiser klokken et.'], ['Torno a mezzanotte.', 'Jeg kommer hjem ved midnat.']],
  },
  {
    rule: 'Dativ, altså modtageren, står med a.', ids: 'a5 a12 a16 a17 a30 a32 a37 a38 a39',
    examples: [['Offro un caffè al vicino.', 'Jeg giver naboen en kaffe.'], ['Racconto una storia alla bambina.', 'Jeg fortæller pigen en historie.'], ['A Lucia piace il mare.', 'Lucia kan lide havet.']],
  },
  {
    rule: 'Mindre, afgrænsede steder tager a + artikel, både når man går derhen og er der.', ids: 'a6 a7 a21 a29 a33 a34 a35 a48',
    examples: [['Sono al mercato.', 'Jeg er på markedet.'], ['Andiamo alla spiaggia.', 'Vi går til stranden.'], ['Ti aspetto all’aeroporto.', 'Jeg venter på dig i lufthavnen.']],
  },
  {
    rule: 'Mange faste udtryk har a uden artikel.', ids: 'a3 a8 a10 a20 a22 a26 a46',
    examples: [['Resto a casa.', 'Jeg bliver hjemme.'], ['Imparo la canzone a memoria.', 'Jeg lærer sangen udenad.'], ['Il bagno è a sinistra.', 'Badeværelset er til venstre.']],
  },
  {
    rule: 'Nogle verber tager a foran et verbum i grundform, fx imparare, cominciare, continuare, riuscire og aiutare.', ids: 'a9 a18 a19 a40 a41',
    examples: [['Imparo a nuotare.', 'Jeg lærer at svømme.'], ['Comincia a piovere.', 'Det begynder at regne.'], ['Mi aiuti a cercare le chiavi?', 'Hjælper du mig med at lede efter nøglerne?']],
  },
  {
    rule: 'Efter bevægelse (andare, venire, uscire, tornare, passare) står det, man skal gøre, med a + grundform.', ids: 'a42 a43',
    examples: [['Vado a dormire.', 'Jeg går i seng.'], ['Vengo a prenderti.', 'Jeg kommer og henter dig.'], ['Usciamo a bere qualcosa.', 'Vi går ud og drikker noget.']],
  },
  {
    rule: 'Smag, sauce og tilberedning af mad står med a + artikel.', ids: 'a11',
    examples: [['la pasta alla norma', 'pasta med aubergine og tomat'], ['un gelato al limone', 'en citronis'], ['il pesce alla griglia', 'grillet fisk']],
  },
  {
    rule: '«Om dagen» og «per kilo» hedder a + artikel.', ids: 'a23 a47',
    examples: [['una volta alla settimana', 'en gang om ugen'], ['tre euro al chilo', 'tre euro kiloet'], ['due volte all’anno', 'to gange om året']],
  },
  {
    rule: 'Den alder, man har, når noget sker, står med a.', ids: 'a24',
    examples: [['A sei anni si va a scuola.', 'Når man er seks år, går man i skole.'], ['A diciotto anni prendo la patente.', 'Når jeg bliver atten, tager jeg kørekort.']],
  },
  {
    rule: 'Afstand i kilometer eller minutter står med a.', ids: 'a25',
    examples: [['Il mare è a cinque minuti.', 'Havet er fem minutter væk.'], ['Abito a cento metri da qui.', 'Jeg bor hundrede meter herfra.']],
  },
  {
    rule: 'Etager tager a + artikel, selv om dansk siger «på».', ids: 'a27',
    examples: [['L’ufficio è al primo piano.', 'Kontoret er på første sal.'], ['Salgo al quinto piano.', 'Jeg går op på femte sal.']],
  },
  {
    rule: 'Nogle verber har fast a, fx pensare a og partecipare a.', ids: 'a31',
    examples: [['Penso al viaggio.', 'Jeg tænker på rejsen.'], ['Partecipiamo alla festa.', 'Vi deltager i festen.']],
  },
  {
    rule: 'Mønster og type står med a uden artikel.', ids: 'a44',
    examples: [['una camicia a quadri', 'en ternet skjorte'], ['una barca a vela', 'en sejlbåd']],
  },
  {
    rule: '«Vi ses …» hedder a + tidspunktet.', ids: 'a45',
    examples: [['A domani!', 'Vi ses i morgen!'], ['A presto!', 'Vi ses snart!'], ['A stasera!', 'Vi ses i aften!']],
  },
  // in
  {
    rule: 'Lande, landsdele og store øer tager in, både når dansk siger «i» og «til».', ids: 'in1 in2 in7 in11 in22 in27 in44',
    examples: [['Vivo in Francia.', 'Jeg bor i Frankrig.'], ['Andiamo in Sardegna.', 'Vi tager til Sardinien.'], ['Lavora in Lombardia.', 'Hun arbejder i Lombardiet.']],
  },
  {
    rule: 'Rum og mange velkendte steder har in uden artikel.', ids: 'in3 in5 in12 in13 in14 in18 in21 in25 in26 in28 in29',
    examples: [['Dormo in camera.', 'Jeg sover på værelset.'], ['La domenica andiamo in chiesa.', 'Om søndagen går vi i kirke.'], ['Studio in biblioteca.', 'Jeg læser på biblioteket.']],
  },
  { rule: 'Gadenavne og adresser står med in uden artikel.', ids: 'in36', examples: [['Il bar è in via Maqueda.', 'Baren ligger i Via Maqueda.'], ['Abita in piazza Marina.', 'Hun bor på Piazza Marina.']] },
  {
    rule: 'Transportmidler tager in uden artikel. Undtagelsen er a piedi (til fods).', ids: 'in4 in10 in30',
    examples: [['Vado in autobus.', 'Jeg tager bussen.'], ['Arriviamo in aereo.', 'Vi kommer med fly.'], ['Andiamo all’isola in barca.', 'Vi sejler til øen.']],
  },
  {
    rule: 'Inde i en bestemt ting eller et bestemt sted: in + artikel.', ids: 'in6 in9 in19 in20 in24 in35 in39 in40 in41 in42',
    examples: [['Il vino è nel bicchiere.', 'Vinen er i glasset.'], ['Metto i vestiti nella valigia.', 'Jeg lægger tøjet i kufferten.'], ['C’è un insetto nell’acqua.', 'Der er et insekt i vandet.']],
  },
  {
    rule: 'Årstal og århundreder står med in + artikel.', ids: 'in8 in37 in38',
    examples: [['Ci siamo sposati nel 2010.', 'Vi blev gift i 2010.'], ['nel Novecento', 'i 1900-tallet']],
  },
  {
    rule: 'Årstider og måneder kan stå med in uden artikel.', ids: 'in15 in23 in31',
    examples: [['In autunno piove spesso.', 'Om efteråret regner det tit.'], ['In agosto fa caldo.', 'I august er det varmt.']],
  },
  { rule: 'Det sprog, man bruger, står med in.', ids: 'in16', examples: [['Leggo in italiano.', 'Jeg læser på italiensk.'], ['un film in inglese', 'en film på engelsk']] },
  {
    rule: 'Mange faste udtryk har in uden artikel.', ids: 'in17 in34 in43',
    examples: [['Siamo in anticipo.', 'Vi er for tidligt på den.'], ['Sono in vacanza.', 'Jeg er på ferie.'], ['Ho il biglietto in tasca.', 'Jeg har billetten i lommen.']],
  },
  { rule: 'Hvor mange man er sammen, siges med in + tal.', ids: 'in33', examples: [['Siamo in due.', 'Vi er to.'], ['Veniamo in cinque.', 'Vi kommer fem.']] },
  { rule: 'Hvor lang tid det tager at blive færdig med noget, står med in.', ids: 'in32', examples: [['Finisco in un’ora.', 'Jeg bliver færdig på en time.'], ['Ho letto il libro in due giorni.', 'Jeg læste bogen på to dage.']] },
  // di
  {
    rule: 'Genitiv, altså ejeren eller det, noget hører til, står med di. Dansk bruger -s eller et sammensat ord.', ids: 'di1 di4 di9 di20 di21 di32 di33 di34 di35 di36',
    examples: [['il balcone di Lucia', 'Lucias balkon'], ['le chiavi della macchina', 'bilnøglerne'], ['la moglie del dottore', 'lægens kone']],
  },
  {
    rule: 'Essere di + by fortæller, hvor man stammer fra.', ids: 'di2',
    examples: [['Paolo è di Catania.', 'Paolo er fra Catania.'], ['Di dove sei?', 'Hvor er du fra?']],
  },
  {
    rule: 'Indhold, mængde og dele af noget står med di.', ids: 'di3 di18 di19 di31',
    examples: [['un bicchiere di vino', 'et glas vin'], ['due litri di latte', 'to liter mælk'], ['una fetta di torta', 'et stykke kage']],
  },
  { rule: 'Materiale står med di uden artikel.', ids: 'di12', examples: [['una giacca di pelle', 'en læderjakke'], ['una camicia di cotone', 'en bomuldsskjorte']] },
  {
    rule: 'Det, man taler om eller har en mening om, står med di.', ids: 'di5 di17 di40',
    examples: [['Parliamo del tempo.', 'Vi taler om vejret.'], ['Che cosa dici di questa idea?', 'Hvad siger du til den idé?'], ['Mi parla sempre di sua figlia.', 'Han taler altid med mig om sin datter.']],
  },
  {
    rule: 'Mange tillægsord og udtryk med avere har fast di.', ids: 'di6 di13 di25 di26 di39 di43',
    examples: [['Sono contento del viaggio.', 'Jeg er glad for rejsen.'], ['Ho voglia di un gelato.', 'Jeg har lyst til en is.'], ['La Sicilia è ricca di storia.', 'Sicilien er rig på historie.']],
  },
  {
    rule: 'Mange verber tager di foran et verbum i grundform, fx finire, cercare, decidere, sperare og chiedere.', ids: 'di7 di15 di16 di24 di27 di28 di29 di41 di44',
    examples: [['Spero di vederti presto.', 'Jeg håber at se dig snart.'], ['Abbiamo deciso di restare.', 'Vi har besluttet at blive.'], ['Cerco di capire.', 'Jeg prøver at forstå.']],
  },
  { rule: 'Di sì og di no bruges efter verber som penso, credo og dico.', ids: 'di8', examples: [['Credo di no.', 'Det tror jeg ikke.'], ['Marco dice di sì.', 'Marco siger ja.']] },
  {
    rule: '«Noget» eller «nogle» kan hedde di + artikel.', ids: 'di10 di22 di37 di38',
    examples: [['Compro del formaggio.', 'Jeg køber noget ost.'], ['Ci sono delle sedie libere.', 'Der er nogle ledige stole.'], ['Ho dei libri per te.', 'Jeg har nogle bøger til dig.']],
  },
  { rule: '«Mere … end» hedder più … di foran navne, navneord og pronominer.', ids: 'di11 di23', examples: [['Anna è più giovane di Luca.', 'Anna er yngre end Luca.'], ['Il treno è più veloce dell’autobus.', 'Toget er hurtigere end bussen.']] },
  { rule: 'Efter «den største» eller «den bedste» står området med di.', ids: 'di42', examples: [['il bar migliore del quartiere', 'kvarterets bedste bar'], ['la spiaggia più bella dell’isola', 'øens smukkeste strand']] },
  { rule: 'Tid på døgnet kan stå med di, når noget sker som en vane.', ids: 'di14 di30', examples: [['Di notte dormo bene.', 'Om natten sover jeg godt.'], ['Di pomeriggio lavoro.', 'Om eftermiddagen arbejder jeg.']] },
  { rule: 'Alder og mål, der beskriver nogen eller noget, står med di.', ids: 'di45', examples: [['un bambino di tre anni', 'et barn på tre år'], ['un viaggio di dieci ore', 'en rejse på ti timer']] },
  // da
  {
    rule: 'Udgangspunktet, altså hvor nogen eller noget kommer fra, står med da.', ids: 'da1 da5 da9 da19 da20 da21 da29 da36 da40 da41',
    examples: [['L’aereo arriva da Londra.', 'Flyet kommer fra London.'], ['Esco dalla banca.', 'Jeg går ud af banken.'], ['Scendo dal treno.', 'Jeg står af toget.']],
  },
  {
    rule: 'Den, man får noget fra, står med da, fx efter ricevere (få) og comprare (købe).', ids: 'da37',
    examples: [['Ho ricevuto una lettera da un amico.', 'Jeg har fået et brev fra en ven.'], ['Compro le uova da un contadino.', 'Jeg køber æggene af en bonde.']],
  },
  {
    rule: 'Hen til og hos en person hedder da. Steder tager a eller in.', ids: 'da2 da4 da8 da10 da11 da23 da24 da25 da35 da42',
    examples: [['Vado dal meccanico.', 'Jeg tager til mekanikeren.'], ['Dormo da un amico.', 'Jeg sover hos en ven.'], ['Siamo dai nonni.', 'Vi er hos bedsteforældrene.']],
  },
  {
    rule: 'Noget, der begyndte før og stadig foregår, står i presente + da.', ids: 'da3 da12 da13 da26 da27 da28',
    examples: [['Lavoro qui da un mese.', 'Jeg har arbejdet her i en måned.'], ['Piove da ieri.', 'Det har regnet siden i går.'], ['Ti aspetto dalle tre.', 'Jeg har ventet på dig siden klokken tre.']],
  },
  {
    rule: 'En periode fra start til slut: da … a. Det gælder også, når dansk siger «mellem» om hele tidsrummet.', ids: 'da22 da43 da44 da45 da46 da47 da48 da49 da50',
    examples: [['La banca è aperta dalle nove all’una.', 'Banken har åbent fra ni til et.'], ['Dormo da mezzanotte alle sette.', 'Jeg sover fra midnat til klokken syv.']],
  },
  {
    rule: '«Fra» et tidspunkt eller sted hedder da, og «til» hedder a.', ids: 'da30 da39',
    examples: [['Siamo aperti dalle nove alle sei.', 'Vi har åbent fra ni til seks.'], ['da Roma a Napoli', 'fra Rom til Napoli'], ['Da oggi non fumo più.', 'Fra i dag ryger jeg ikke mere.']],
  },
  {
    rule: 'Hvad en ting er beregnet til, står med da uden artikel.', ids: 'da6 da14 da15 da32 da33',
    examples: [['un bicchiere da vino', 'et vinglas'], ['le scarpe da ginnastica', 'gymnastiksko'], ['una camera da letto', 'et soveværelse']],
  },
  {
    rule: 'Da + grundform beskriver ordet lige før: noget, der kan eller skal gøres noget ved.', ids: 'da7 da16 da31 da34',
    examples: [['una casa da vendere', 'et hus til salg'], ['Non ho niente da leggere.', 'Jeg har ikke noget at læse.'], ['C’è molto da vedere.', 'Der er meget at se.']],
  },
  { rule: '«Som» i betydningen «da jeg var» eller «i rollen som» hedder da.', ids: 'da17', examples: [['Da giovane suonavo la chitarra.', 'Som ung spillede jeg guitar.'], ['Da grande voglio fare il medico.', 'Når jeg bliver stor, vil jeg være læge.']] },
  {
    rule: 'Agens, altså den, der udfører handlingen i passiv, står med da.', ids: 'da18 da38',
    examples: [['Il pane è fatto da mio nonno.', 'Brødet er lavet af min bedstefar.'], ['Siamo stati invitati dai vicini.', 'Vi er blevet inviteret af naboerne.']],
  },
  // su
  {
    rule: 'Oven på noget eller på en flade: su.', ids: 'su1 su5 su8 su9 su14 su15 su16 su18 su19 su23 su25 su27 su28',
    examples: [['Il telefono è sulla sedia.', 'Telefonen ligger på stolen.'], ['Il gatto dorme sul divano.', 'Katten sover på sofaen.'], ['C’è una macchia sulla camicia.', 'Der er en plet på skjorten.']],
  },
  { rule: 'Salire su betyder at gå eller stige op på noget.', ids: 'su4 su17 su30', examples: [['Salgo sull’autobus.', 'Jeg stiger på bussen.'], ['Il gatto sale sull’albero.', 'Katten kravler op i træet.']] },
  {
    rule: 'Et emne, man skriver, læser eller fortæller om, står med su.', ids: 'su3 su10 su12 su22 su24',
    examples: [['un libro sugli animali', 'en bog om dyr'], ['Leggo qualcosa su Palermo.', 'Jeg læser noget om Palermo.'], ['Mi informo sugli orari.', 'Jeg undersøger tiderne.']],
  },
  { rule: 'Det, man læser i avisen eller på nettet, står med su.', ids: 'su2 su7', examples: [['L’ho visto su un sito.', 'Jeg så det på en hjemmeside.'], ['C’è una foto sulla rivista.', 'Der er et billede i bladet.']] },
  { rule: 'Ud til eller ud mod noget hedder su.', ids: 'su11 su20 su21', examples: [['La camera dà su un cortile.', 'Værelset vender ud mod en gård.'], ['un balcone sulla piazza', 'en balkon ud mod torvet']] },
  { rule: '«Omkring» et tal hedder su + artikel.', ids: 'su13 su26', examples: [['una donna sui quarant’anni', 'en kvinde på omkring 40 år'], ['Pesa sui dieci chili.', 'Den vejer omkring ti kilo.']] },
  { rule: '«Ud af» mellem to tal hedder su.', ids: 'su29', examples: [['due volte su tre', 'to ud af tre gange'], ['un italiano su quattro', 'hver fjerde italiener']] },
  {
    rule: 'Contare su betyder at stole på eller regne med. Foran me, te, lui, noi osv. kommer der et ekstra di.', ids: 'su6',
    examples: [['Conto su Marco.', 'Jeg regner med Marco.'], ['Puoi contare su di me.', 'Du kan regne med mig.']],
  },
  // per
  {
    rule: 'Den, noget er til eller for, står med per.', ids: 'p1 p8 p17 p23 p28 p32',
    examples: [['Il caffè è per Anna.', 'Kaffen er til Anna.'], ['Cucino per tutti.', 'Jeg laver mad til alle.'], ['È importante per noi.', 'Det er vigtigt for os.']],
  },
  {
    rule: 'Målet for en afrejse står med per: partire per, il treno per.', ids: 'p2 p9 p19 p20 p26',
    examples: [['Parto per Catania.', 'Jeg rejser til Catania.'], ['la nave per Ustica', 'skibet til Ustica'], ['Partono per l’Italia.', 'De rejser til Italien.']],
  },
  {
    rule: 'Hvor længe noget varer fra start til slut, står med per.', ids: 'p3 p10 p21 p31',
    examples: [['Ho dormito per otto ore.', 'Jeg sov i otte timer.'], ['Ha vissuto a Roma per un anno.', 'Hun boede i Rom i et år.'], ['Restiamo per tre giorni.', 'Vi bliver i tre dage.']],
  },
  { rule: 'Gennem eller rundt i et sted hedder per.', ids: 'p5 p11 p18 p30', examples: [['Il gatto entra per la finestra.', 'Katten kommer ind gennem vinduet.'], ['Camminiamo per il centro.', 'Vi går rundt i centrum.']] },
  {
    rule: '«For at» hedder per + grundform.', ids: 'p6 p7 p12 p22 p24 p35',
    examples: [['Studio per imparare.', 'Jeg læser for at lære.'], ['Telefono per chiedere il prezzo.', 'Jeg ringer for at spørge om prisen.'], ['È troppo tardi per uscire.', 'Det er for sent til at gå ud.']],
  },
  {
    rule: 'Årsagen til noget, og det, man takker eller undskylder for, står med per.', ids: 'p4 p13 p25 p33',
    examples: [['Grazie per la cena.', 'Tak for mad.'], ['Il volo è in ritardo per la pioggia.', 'Flyet er forsinket på grund af regnen.'], ['Scusa per il disturbo.', 'Undskyld ulejligheden.']],
  },
  { rule: 'En frist står med per.', ids: 'p14', examples: [['È tutto pronto per domani.', 'Alt er klar til i morgen.'], ['Mi serve per venerdì.', 'Jeg skal bruge det til fredag.']] },
  { rule: 'Hvordan man sender eller får fat i nogen, kan stå med per uden artikel.', ids: 'p15 p29', examples: [['Te lo mando per email.', 'Jeg sender det til dig på mail.'], ['Mi risponde per telefono.', 'Hun svarer mig over telefonen.']] },
  { rule: 'Per findes i mange faste udtryk.', ids: 'p16 p34', examples: [['per fortuna', 'heldigvis'], ['per esempio', 'for eksempel'], ['per favore', 'vær så venlig']] },
  { rule: '«Gange» i et regnestykke hedder per.', ids: 'p27', examples: [['Due per tre fa sei.', 'To gange tre er seks.'], ['Cinque per cinque fa venticinque.', 'Fem gange fem er femogtyve.']] },
  // con
  { rule: 'Sammen med nogen hedder con.', ids: 'c1 c4 c20', examples: [['Ceno con i miei amici.', 'Jeg spiser aftensmad med mine venner.'], ['Vieni con noi?', 'Kommer du med os?']] },
  {
    rule: 'Det, noget har eller serveres med, står med con.', ids: 'c2 c6 c8 c13 c15 c19',
    examples: [['un panino con il formaggio', 'en sandwich med ost'], ['una casa con giardino', 'et hus med have'], ['un uomo con la barba', 'en mand med skæg']],
  },
  { rule: 'Redskabet, man bruger, står med con, som regel med artikel.', ids: 'c3 c10', examples: [['Taglio il pane con il coltello.', 'Jeg skærer brødet med kniven.'], ['Pago con la carta.', 'Jeg betaler med kort.']] },
  { rule: 'In treno er «med tog» i almindelighed. Står der, hvilket tog eller hvis bil, bruges con + artikel.', ids: 'c5 c17', examples: [['Partiamo con l’autobus delle dieci.', 'Vi tager af sted med bussen klokken ti.'], ['Vengo con la macchina di Paolo.', 'Jeg kommer i Paolos bil.']] },
  {
    rule: 'Nogle verber og tillægsord har fast con, også når dansk siger «på» eller «over for».', ids: 'c7 c9 c11 c18',
    examples: [['È gentile con tutti.', 'Hun er venlig over for alle.'], ['Parlo con il cameriere.', 'Jeg taler med tjeneren.'], ['Sono arrabbiato con Luca.', 'Jeg er vred på Luca.']],
  },
  { rule: 'Måden eller omstændighederne står med con.', ids: 'c12 c14 c16', examples: [['Leggo con attenzione.', 'Jeg læser omhyggeligt.'], ['Con questo caldo non dormo.', 'I den her varme kan jeg ikke sove.']] },
  // tra / fra
  {
    rule: '«Om» et stykke tid regnet fra nu hedder tra eller fra.', ids: 't1 t2 t8 t12 t14 t16',
    examples: [['Arrivo tra cinque minuti.', 'Jeg kommer om fem minutter.'], ['Ci vediamo fra due settimane.', 'Vi ses om to uger.'], ['Tra un anno finisco gli studi.', 'Om et år er jeg færdig med studierne.']],
  },
  {
    rule: 'Mellem to steder eller ting: tra eller fra … e. Har det ene ord artikel, har det andet det normalt også.', ids: 't3 t10 t13 t17 t18 t19',
    examples: [['Il cane è tra le due sedie.', 'Hunden er mellem de to stole.'], ['La banca è tra il bar e la chiesa.', 'Banken ligger mellem baren og kirken.']],
  },
  {
    rule: 'Et tidspunkt et sted imellem: tra … e.', ids: 't4 t21 t22',
    examples: [['Ti chiamo tra le due e le tre.', 'Jeg ringer til dig engang mellem to og tre.'], ['Il treno arriva tra mezzogiorno e l’una.', 'Toget ankommer engang mellem tolv og et.']],
  },
  { rule: 'Blandt flere personer eller ting: tra eller fra. Bestemte personer eller ting får artikel (tra i miei amici).', ids: 't5 t6 t9 t15 t20', examples: [['Tra i miei amici c’è un medico.', 'Blandt mine venner er der en læge.'], ['Scelgo tra molti colori.', 'Jeg vælger mellem mange farver.']] },
  { rule: 'Indbyrdes hedder tra noi, tra voi, tra loro. Man kan sætte et ekstra di ind: tra di noi.', ids: 't7 t11', examples: [['Si aiutano tra loro.', 'De hjælper hinanden.'], ['Parlano danese tra di loro.', 'De taler dansk med hinanden.']] },
  // tunge
  {
    rule: '«Hos» en person hedder da. Presso betyder det samme, men er mere formelt.', ids: 'h18',
    examples: [['Dormo da un’amica.', 'Jeg sover hos en veninde.'], ['Lavora presso una ditta danese.', 'Han arbejder hos et dansk firma.']],
  },
  {
    rule: 'Tunge præpositioner om sted svarer næsten altid til ét dansk ord og smelter ikke sammen med artiklen.', ids: 'h3 h4 h6 h11 h12 h13 h15 h16 h17',
    examples: [['La borsa è sotto la sedia.', 'Tasken er under stolen.'], ['Camminiamo verso la spiaggia.', 'Vi går hen mod stranden.'], ['Passeggiamo lungo il mare.', 'Vi går tur langs havet.']],
  },
  {
    rule: 'Nogle tunge præpositioner har en let præposition med, som smelter sammen med artiklen: davanti a, intorno a, vicino a, lontano da, prima di.', ids: 'h8 h9 h10 h19 h20 h21 h22 h23',
    examples: [['Aspetto davanti alla banca.', 'Jeg venter foran banken.'], ['Abito lontano dal mare.', 'Jeg bor langt fra havet.'], ['Ti chiamo prima della riunione.', 'Jeg ringer til dig før mødet.']],
  },
  {
    rule: 'Foran me, te, lui, noi osv. får senza, sopra, sotto, dietro, dentro, contro, dopo, presso og su normalt et ekstra di.', ids: 'h2 h5 h7 h14 h25',
    examples: [['Non esco senza di lui.', 'Jeg går ikke ud uden ham.'], ['Abitano sotto di noi.', 'De bor under os.'], ['Non ho niente contro di te.', 'Jeg har ikke noget imod dig.']],
  },
  {
    rule: 'Tunge præpositioner om tid: dopo (efter), durante (under, i løbet af) og avanti (før, om Kristus).', ids: 'h24 h26 h31',
    examples: [['Dopo il film andiamo a casa.', 'Efter filmen går vi hjem.'], ['Durante la notte ha piovuto.', 'I løbet af natten har det regnet.']],
  },
  {
    rule: 'Senza (uden), secondo (ifølge), meno (undtagen) og circa (vedrørende) har hver sin faste betydning.', ids: 'h1 h27 h28 h29 h30',
    examples: [['Bevo il tè senza latte.', 'Jeg drikker te uden mælk.'], ['Secondo Paolo è facile.', 'Ifølge Paolo er det nemt.'], ['Ci sono tutti meno Anna.', 'Alle er her undtagen Anna.']],
  },
]

/** Øvelsens id (uden pp:) → reglen bag den. */
export const PREP_USE_BY_ID = new Map(PREP_USES.flatMap((u) => u.ids.split(' ').map((id) => [id, u] as const)))

// Godtages flere præpositioner, skal reglen passe til den, brugeren skrev: «esco a comprare» får reglen om a, ikke om per.
// «øvelse:præposition» → en øvelse, der har den rigtige regel.
const ALT: Record<string, string> = {
  'p22:a': 'a42', 'p35:a': 'a42', 'a34:in': 'in3', 'a35:in': 'in3', 'a48:in': 'in6', 'in4:con': 'c17', 'in10:con': 'c17', 'in30:con': 'c17',
  'in20:su': 'su7', 'in41:per': 'p30', 'su4:in': 'in4', 'su7:in': 'in6', 'p30:in': 'in41', 'c2:a': 'a11', 'c8:a': 'a11', 'a44:con': 'c13',
}

/** Reglen bag det svar, brugeren skrev. Undefined, når præpositionen er en anden end øvelsens egen og ikke har en regel her. */
export const prepUseFor = (id: string, prep: string, own: string): PrepUse | undefined => PREP_USE_BY_ID.get(prep === own ? id : ALT[`${id}:${prep}`] ?? '')
