import { themes } from './types'

export const WORDS_B2C = themes('B2', [
  {
    id: 'klima-energi', title: 'Klima og energi', sub: 'Fra drivhusgas til vindmøller',
    tip: 'Mange af ordene ligner dansk, men pas på kønnet: il clima og il problema er hankøn, selv om de ender på -a.',
    words: `il riscaldamento globale|den globale opvarmning|Den globale opvarmning går hurtigt.|Il ___ globale è rapido.|riscaldamento
l’effetto serra|drivhuseffekten|Drivhuseffekten bliver værre.|L’effetto ___ peggiora.|serra
le emissioni|udledningerne|Vi skal sænke udledningerne.|Dobbiamo ridurre le ___.|emissioni
la fonte rinnovabile|den vedvarende kilde|Solen er en vedvarende kilde.|Il sole è una fonte ___.|rinnovabile
la pala eolica|vindmøllen|Vindmøllerne kan ses fra vejen.|Le pale ___ si vedono dalla strada.|eoliche
l’alluvione|oversvømmelsen|Oversvømmelsen ødelagde broen.|L’___ ha distrutto il ponte.|alluvione / inondazione|Hunkøn: un’alluvione. L’inondazione er også rigtigt og bruges tit, når vandet står ind over land eller huse.
la biodiversità|biodiversiteten|Parken beskytter biodiversiteten.|Il parco tutela la ___.|biodiversità
la specie|arten|Arten er truet.|La ___ è a rischio.|specie|Ens i ental og flertal: le specie.
estinguersi|uddø|Mange arter er uddøde.|Molte specie si sono ___.|estinte
la risorsa|ressourcen|Vand er en kostbar ressource.|L’acqua è una ___ preziosa.|risorsa
consumare|bruge, forbruge|Pæren bruger lidt strøm.|La lampadina ___ poco.|consuma
il carburante|brændstoffet|Brændstof er dyrt.|Il ___ è caro.|carburante
sostenibile|bæredygtig|Det er en bæredygtig løsning.|È una soluzione ___.|sostenibile
il danno|skaden|Skaderne er alvorlige.|I ___ sono gravi.|danni
la consapevolezza|bevidstheden|Der mangler bevidsthed om problemet.|Manca la ___ del problema.|consapevolezza
il livello del mare|havniveauet|Havniveauet stiger.|Il ___ del mare sale.|livello`,
  },
  {
    id: 'teknologi', title: 'Teknologi og netliv', sub: 'Data, sikkerhed og kunstig intelligens',
    tip: 'Engelske ord er som regel hankøn: il software, il link. Men la mail, la app og la password er hunkøn.',
    words: `l’intelligenza artificiale|kunstig intelligens|Kunstig intelligens ændrer arbejdet.|L’intelligenza ___ cambia il lavoro.|artificiale
i dati personali|personoplysningerne|Hvem beskytter mine personoplysninger?|Chi protegge i miei ___ personali?|dati
la riservatezza|privatlivets fred|Loven beskytter privatlivets fred.|La legge tutela la ___.|riservatezza / privacy
aggiornare|opdatere|Programmet skal opdateres.|Il programma va ___.|aggiornato
l’aggiornamento|opdateringen|Der er en ny opdatering.|C’è un nuovo ___.|aggiornamento
il dispositivo|enheden|Tilslut enheden. (til en fremmed)|Colleghi il ___.|dispositivo
collegarsi|koble sig på|Jeg kan ikke koble mig på.|Non riesco a ___.|collegarmi
l’utente|brugeren|Brugeren skal vælge en adgangskode.|L’___ deve scegliere una password.|utente
la truffa|svindelen|Pas på, det er svindel!|Attenzione, è una ___!|truffa
la ricerca|søgningen|Jeg har lavet en søgning på nettet.|Ho fatto una ___ in rete.|ricerca
il motore di ricerca|søgemaskinen|Hvilken søgemaskine bruger du?|Quale motore di ___ usi?|ricerca
lo sviluppatore|udvikleren|Hun er udvikler. (mandsformen: -tore)|È una ___.|sviluppatrice|Kvinden får -trice: sviluppatrice.
la schermata|skærmbilledet|Skærmen blev blå.|È apparsa una ___ blu.|schermata
il malfunzionamento|fejlen i et apparat|Jeg vil gerne melde en fejl.|Vorrei segnalare un ___.|malfunzionamento / guasto
la dipendenza|afhængigheden|Telefonen kan blive en afhængighed.|Il telefono può diventare una ___.|dipendenza
in tempo reale|i realtid|Man kan følge toget i realtid.|Si può seguire il treno in tempo ___.|reale`,
  },
  {
    id: 'retten', title: 'Lov og ret', sub: 'Politi, retssag og dom',
    tip: 'Un processo er en retssag, og una causa er en sag mellem to parter. Dommeren hedder il giudice, også om en kvinde: la giudice.',
    words: `il tribunale|retten, domstolen|Sagen kommer for retten.|Il caso va in ___.|tribunale
il giudice|dommeren|Dommeren stillede få spørgsmål.|Il ___ ha fatto poche domande.|giudice
il processo|retssagen|Retssagen varede to år.|Il ___ è durato due anni.|processo
la sentenza|dommen|Dommen falder i dag.|La ___ arriva oggi.|sentenza
il reato|forbrydelsen|Det er en alvorlig forbrydelse.|È un ___ grave.|reato / crimine / delitto
il colpevole|den skyldige|De har fundet den skyldige.|Hanno trovato il ___.|colpevole
innocente|uskyldig|Hun har altid sagt, at hun er uskyldig.|Ha sempre detto di essere ___.|innocente
il testimone|vidnet|Vidnet så en rød bil.|Il ___ ha visto una macchina rossa.|testimone
la prova|beviset|Der er ingen beviser.|Non ci sono ___.|prove
arrestare|anholde|To mænd er blevet anholdt.|Due uomini sono stati ___.|arrestati
condannare|dømme|De dømte ham til tre år.|Lo hanno ___ a tre anni.|condannato
assolvere|frifinde|Retten har frifundet hende.|Il tribunale l’ha ___.|assolta
il carcere|fængslet|Han har siddet i fængsel i ti år.|È stato in ___ per dieci anni.|carcere / prigione
la pena|straffen|Straffen virker for hård.|La ___ sembra troppo dura.|pena
indagare|efterforske|Politiet efterforsker røveriet.|La polizia ___ sulla rapina.|indaga
l’omertà|tavshedens lov|Ingen talte på grund af frygt og tavshed. (tavshedens lov)|Nessuno parlò per paura e ___.|omertà|Ordet er knyttet til mafiaen: man siger intet til myndighederne.`,
  },
  {
    id: 'tro-historie', title: 'Historie, tro og skikke', sub: 'Fra antikken til i dag',
    tip: 'Århundreder siges ofte med navn: il Novecento er 1900-tallet, l’Ottocento er 1800-tallet.',
    words: `il Novecento|1900-tallet|Huset er fra begyndelsen af 1900-tallet.|La casa è dei primi del ___.|novecento
l’impero|riget, kejserriget|Riget faldt på få år.|L’___ cadde in pochi anni.|impero
la battaglia|slaget|Slaget varede en dag.|La ___ durò un giorno.|battaglia
l’esercito|hæren|Hæren kom fra nord.|L’___ arrivò da nord.|esercito
l’alleato|den allierede|De allierede gik i land i 1943.|Gli ___ sbarcarono nel 1943.|alleati
il popolo|folket|Folket gjorde oprør.|Il ___ si ribellò.|popolo
la rivolta|oprøret|Oprøret begyndte i Palermo.|La ___ cominciò a Palermo.|rivolta
l’unità d’Italia|Italiens samling|Italien blev samlet i 1861.|L’___ d’Italia è del 1861.|unità|Kongeriget Italien blev udråbt i 1861.
la fede|troen|Troen er vigtig for hende.|La ___ è importante per lei.|fede
il santo|helgenen|Hver by har sin helgen.|Ogni città ha il suo ___.|santo
la processione|processionen|Processionen går gennem gaderne.|La ___ passa per le strade.|processione
pregare|bede (til Gud), anmode|En gammel kvinde beder i kirken.|Una donna anziana ___ in chiesa.|prega
la messa|messen|Messen begynder klokken elleve.|La ___ comincia alle undici.|messa
il convento|klostret|Nonnerne boede i klostret.|Le suore vivevano nel ___.|convento
l’usanza|skikken|Det er en skik fra min egn.|È un’___ della mia zona.|usanza
tramandare|give videre|Man giver opskriften videre i familien.|La ricetta si ___ in famiglia.|tramanda`,
  },
  {
    id: 'helbred-livsstil', title: 'Sundhed og livsstil', sub: 'Forebyggelse, stress og søvn',
    tip: 'La sanità er sundhedsvæsenet, mens la salute er helbredet. Sano er sund, og santo er hellig.',
    words: `la sanità|sundhedsvæsenet|Det offentlige sundhedsvæsen er for alle.|La ___ pubblica è per tutti.|sanità
la prevenzione|forebyggelsen|Forebyggelse er bedre end behandling.|La ___ è meglio della cura.|prevenzione
l’intervento|operationen, indgrebet|Operationen gik godt.|L’___ è andato bene.|intervento
la diagnosi|diagnosen|Lægen har stillet en diagnose.|Il medico ha fatto una ___.|diagnosi
il vaccino|vaccinen|Vaccinen er gratis.|Il ___ è gratuito.|vaccino
l’infezione|infektionen|Det er kun en let infektion.|È solo una leggera ___.|infezione
l’infarto|hjerteanfaldet|Hans far fik et hjerteanfald.|Suo padre ha avuto un ___.|infarto
la pressione|blodtrykket|Mit blodtryk er for højt.|Ho la ___ alta.|pressione
l’insonnia|søvnløsheden|Jeg lider af søvnløshed.|Soffro di ___.|insonnia|Lide af noget: soffrire di.
lo stress|stressen|Stress kan gøre en syg.|Lo ___ può far ammalare.|stress
il benessere|velværet|Sport giver velvære.|Lo sport dà ___.|benessere
smettere|holde op|Hun er holdt op med at ryge.|Ha ___ di fumare.|smesso
equilibrato|afbalanceret|En afbalanceret kost.|Un’alimentazione ___.|equilibrata
la convalescenza|rekonvalescensen|Han er stadig under rekonvalescens.|È ancora in ___.|convalescenza
guarire|blive rask|Man bliver rask på en uge.|Si ___ in una settimana.|guarisce
il farmaco|lægemidlet|Lægemidlet har bivirkninger.|Il ___ ha effetti collaterali.|farmaco`,
  },
])
