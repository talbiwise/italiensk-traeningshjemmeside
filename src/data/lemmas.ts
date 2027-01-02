// Grundformer til ordforklaringerne i historierne: `form > grundform`, adskilt af linjer.
// Verber står i grundform (med si, når de er refleksive), tillægsord i hankøn ental og navneord i ental med artikel.
// Betyder den samme form to ting, skrives den danske forklaring med: `strette=knugede > stringere`.
// Testet: hvert ord i `glosses` skal enten stå her eller i BASE_FORMS, så et nyt ord aldrig glemmes.

import { NOVELLA_LEMMAS } from './novelle/types'

const LIST = `
abbiamo aspettato > aspettare
abbiamo gridato > gridare
accendeva > accendere
addormentato > addormentarsi
aggiunge > aggiungere
alcune > alcuno
alcuni > alcuno
allontana > allontanare
altre > altro
altri > altro
alza > alzare
amano > amare
amiamo > amare
angeli > l’angelo
angoli > l’angolo
anni fa > l’anno
antica > antico
anziana > anziano
anziani > anziano
applaudono > applaudire
araba > arabo
arabi > arabo
arance > l’arancia
arancine > l’arancina
arrugginita > arrugginito
artisti > l’artista
ascolta > ascoltare
aspetta > aspettare
attenta > attento
avvocati > l’avvocato
avvolto > avvolgere
baci > il bacio
baffi > i baffi (oftest flertal)
banchi > il banco
batteva > battere
bauli > il baule
bella > bello
bellissimo > bello
bianche > bianco
borse > la borsa
brava > bravo
brilla > brillare
brutti sogni > il brutto sogno
buia > buio
buona > buono
buonissime > buono
buonissimo > buono
cade > cadere
calde > caldo
cambia > cambiare
cammina > camminare
camminano > camminare
cammino > camminare
cantano > cantare
capelli > il capello
capitelli > il capitello
cappotti > il cappotto
cappuccini > il cappuccino
carabinieri > il carabiniere
carte > la carta
ceci > il cece
cerca > cercare
cerca di > cercare di
cerco > cercare
che bell’uomo > bello
chi comanda > comandare
chiama > chiamare
chiavi > la chiave
chiese > la chiesa
chiusi > chiuso
ci ha creduto > crederci
ci ho messo un po’ di più > metterci
colline > la collina
colonne > la colonna
colori > il colore
colpisce > colpire
combattono > combattere
comincia > cominciare
comincia a > cominciare a
commessa > il commesso
com’è > essere
conosce > conoscere
conosci > conoscere
conosco > conoscere
consumata > consumato
conta > contare
contadini > il contadino
contenta > contento
conto > contare
controllava > controllare
conventi > il convento
convinta > convinto
coprono > coprire
corpi > il corpo
corridoi > il corridoio
cosa ne pensi > pensare
costruisci > costruire
crede > credere
credi > credere
credo > credere
cugini > il cugino
curiosa > curioso
c’era traffico > essere
c’era > essere
era > essere
aveva > avere
voleva > volere
da sola > solo
danesi > danese
debiti > il debito
debiti di gioco > il debito
deve > dovere
devi > dovere
dille > dire
dipinte > dipingere
dipinti > dipingere
distruggo > distruggere
diventa > diventare
diventa rossa > diventare rosso
divide > dividere
dobbiamo > dovere
dolci > il dolce
dà > dare
entra > entrare
entrano > entrare
era sparito > sparire
era viva > essere vivo
erano > essere
esce > uscire
esce di casa > uscire di casa
escono > uscire
esprime un desiderio > esprimere un desiderio
fa fresco > fare fresco
fa la doccia > fare la doccia
fa molto caldo > fare caldo
faceva la giornalista > fare il giornalista
fanno colazione > fare colazione
fantasmi > il fantasma
fatto > fare
ferma > fermare
fichi > il fico
figurati > figurarsi
file > la fila
file=rækker > la fila
finestre > la finestra
fiori > il fiore
fratelli > il fratello
fresca > fresco
frittelle > la frittella
gamberi > il gambero
giorni > il giorno
gira > girare
gli dà > dare
gli è piaciuta > piacere
grida > gridare
gridano > gridare
grigia > grigio
grosse > grosso
guarda in alto > guardare
ha abitato > abitare
ha attraversato > attraversare
ha bevuto > bere
ha bisogno di > avere bisogno di
ha cercato > cercare
ha chiesto scusa > chiedere scusa
ha cominciato > cominciare
ha comprato > comprare
ha costruito > costruire
ha creato > creare
ha dato > dare
ha esitato > esitare
ha finito > finire
ha fondato > fondare
ha gridato > gridare
ha mosso > muovere
ha mostrato > mostrare
ha notato > notare
ha passeggiato > passeggiare
ha pubblicata > pubblicare
ha pubblicato > pubblicare
ha saputo > sapere
ha scoperto > scoprire
ha scosso la testa > scuotere la testa
ha scritto > scrivere
ha sete > avere sete
ha spento > spegnere
ha vinto > vincere
hai fatto colazione > fare colazione
hai messo > mettere
hanno aperto > aprire
hanno aspettato > aspettare
hanno cambiato > cambiare
hanno chiuso > chiudere
hanno continuato > continuare
hanno demolito > demolire
hanno divisa > dividere
hanno governato > governare
hanno lavorato > lavorare
hanno messi > mettere
hanno messo > mettere
hanno messo insieme > mettere insieme
hanno portato via > portare via
hanno pregato > pregare
hanno restaurato > restaurare
hanno scelto > scegliere
hanno scolpito > scolpire
hanno tagliato > tagliare
hanno toccato > toccare
hanno tolto > togliere
hanno trovato > trovare
hanno votato > votare
ho chiuso > chiudere
ho deciso > decidere
ho dovuto > dovere
ho fatto un sogno > fare un sogno
ho imparato > imparare
ho letto di > leggere
ho perso > perdere
ho vinto > vincere
il cuore le si è fermato > fermarsi
il migliore > buono
impiegata > l’impiegato
indica > indicare
indicando > indicare
intatta > intatto
intatti > intatto
invita > invitare
la cerca > cercare
la chiamano > chiamare
latini > latino
lavori > il lavoro
le ha parlato > parlare
leggerlo > leggere
leoni > il leone
li aspetta > aspettare
li ha fatti > fare
li sbaglia > sbagliare
limoni > il limone
lo dicono in molti > dire
era stanco per > essere stanco per
lo porto > portare
lo sapete > sapere
lunga > lungo
l’avrebbe aspettata > aspettare
magra > magro
malata > malato
manda > mandare
manda giù > mandare
mandorle > la mandorla
mangiamo > mangiare
marionette > la marionetta
medici > il medico
meglio non andarci > andarci
metri quadrati > il metro quadrato
mette > mettere
mi dispiace > dispiacere
mi hanno insegnato > insegnare
mi prendono > prendere
mi sbrigo > sbrigarsi
mi stanco > stancarsi
moltissimo > molto
monaci > il monaco
monete > la moneta
morti > il morto
mosaici > il mosaico
mostra > mostrare
mummie > la mummia
muove > muovere
muri > il muro
ne parlava > parlare
nessun > nessuno
nipoti > il nipote, la nipote
non capisce niente > capire
non ci serve > servire
non c’è più > esserci
non hanno più > avere
non ho potuto > potere
non importa > importare
non lo ha più lasciato > lasciare
non riusciva a dormire > riuscire a
non si apre > aprirsi
non si preoccupi > preoccuparsi
non ti dico > dire
normanni > normanno
nude > nudo
nuvole > la nuvola
occhi > l’occhio
occhiali > gli occhiali (kun flertal)
offeso > offendere
offro io > offrire
olivi > l’olivo
orate > l’orata
osterie > l’osteria
paga > pagare
palazzi > il palazzo
palermitani > il palermitano
panelle > la panella
panini > il panino
pantaloni > i pantaloni (kun flertal)
parenti > il parente
pareti > la parete
parte > partire
parti > la parte
partito > partire
passa per > passare per
passano davanti alla > passare davanti a
passano per > passare per
pensa > pensare
pensano > pensare
per ore > l’ora
perderla > perdere
persone > la persona
pesanti > pesante
pesci > il pesce
pezzi > il pezzo
piangeva > piangere
piedi > il piede
piena di gente > pieno di
piove > piovere
pittori > il pittore
più bella > bello
più famosi > famoso
più grandi > grande
più importanti > importante
più lunga > lungo
più scuri > scuro
poche parole > poco
pochi passi > poco
portarlo > portare
portici > il portico
posso > potere
posti > il posto
prega > pregare
pregato > pregare
prende appunti > prendere appunti
prenota > prenotare
preoccupata > preoccupato
preti > il prete
prezzi > il prezzo
promette > promettere
proprietaria > il proprietario
proteggono > proteggere
protetto > proteggere
prove > la prova
può > potere
quali > quale
quanti > quanto
quanti anni ha > avere
quanto costano > costare
quarant’anni > l’anno
quel > quello
quella da cui > quello
raccolti > raccogliere
racconta > raccontare
resta > restare
restano > restare
ricca > ricco
ricche > ricco
ride > ridere
ridendo > ridere
ridono > ridere
ringrazia > ringraziare
ringrazio > ringraziare
ripeteva > ripetere
ripide > ripido
riportarlo > riportare
rotte > rompere
rovinargli la vita > rovinare
sa > sapere
salgono > salire
salta in piedi > saltare in piedi
saluta > salutare
santa > santo
santi > santo
sapeva di polvere > sapere di
sarebbe entrata > entrare
sarà uno scherzo > essere
sbucciarla > sbucciare
scale > la scala
scavano > scavare
scende > scendere
scendono > scendere
scendono le scale > scendere
scene > la scena
scritto a mano > scrivere
scriva > scrivere
scuote la testa > scuotere la testa
scusi > scusare
secoli > il secolo
sembra > sembrare
sente > sentire
si alza > alzarsi
si chiama > chiamarsi
si ferma > fermarsi
si fermano > fermarsi
si gira > girarsi
si incontrano > incontrarsi
si muoveva > muoversi
si muovono > muoversi
si ritira > ritirarsi
si rompe > rompersi
si siede > sedersi
si siedono > sedersi
si sveglia > svegliarsi
si toglie > togliersi
si trova > trovarsi
si veste > vestirsi
si è coperta il viso > coprirsi
si è fatto il segno della croce > farsi il segno della croce
si è fermato > fermarsi
si è girato verso > girarsi
si è guardata intorno > guardarsi intorno
siciliana > siciliano
siciliane > siciliano
so bene > sapere
soldati > il soldato
sono cominciati > cominciare
sono diventate > diventare
sono diventati > diventare
sono entrati > entrare
sono morte > morire
sono nate > nascere
sono nati > nascere
sono rimasti > rimanere
sono rimasto > rimanere
sono stati > essere
sono venuti a trovarli > venire a trovare
sorride > sorridere
sospese > sospeso
sottili > sottile
spegne > spegnere
spiega > spiegare
sposi > lo sposo
sta bene > stare bene
stai bene > stare bene
stanca > stanco
stanze > la stanza
statue > la statua
stava per rinunciare > stare per
stessa > stesso
sto bene > stare bene
storici > lo storico
storie > la storia
strade > la strada
strade strette > la strada stretta
strette > stretto
strette=knugede > stringere
stringerle la mano > stringere la mano
suona > suonare
suore > la suora
sveglia=vækker > svegliare
tanti anni fa > tanto
telefona > telefonare
telefona a > telefonare a
telefona al > telefonare a
tetti > il tetto
ti aiuto a > aiutare a
ti ha vista > vedere
ti offro > offrire
ti sbrighi > sbrigarsi
tocca > toccare
toccato > toccare
torri > la torre
tremavano > tremare
tronchi > il tronco
tutti e tre > tutto
tutti quelli che > quello
uova > l’uovo
venditori > il venditore
venga > venire
veri > vero
vi porto > portare
vi racconto > raccontare
vicini di casa > il vicino di casa
viene da > venire da
viene dal > venire da
viene dalla > venire da
vigne > la vigna
viva > vivo
voglio > volere
vorrei > volere
vuole > volere
vuota > vuoto
è diventato > diventare
è durato poco > durare
è morta > morire
è morto > morire
è nata > nascere
è nato > nascere
è nato da > nascere da
è rimasta > rimanere
è rimasta senza parole > rimanere senza parole
è salita > salire
è sparito > sparire
è stato malato > essere malato
è uscito > uscire
è vissuta > vivere
`

const LEMMAS = new Map(LIST.trim().split('\n').map((l) => l.toLowerCase().split(' > ') as [string, string]))

/** Grundformen til en bøjet form i teksten. Undefined, når ordet allerede står i grundform. */
export const lemmaFor = (form: string, da: string): string | undefined => {
  const f = form.toLowerCase()
  return NOVELLA_LEMMAS.get(`${f}=${da.toLowerCase()}`) ?? LEMMAS.get(`${f}=${da.toLowerCase()}`) ?? LEMMAS.get(f)
}

/** Ord og faste udtryk, der ikke skal have en grundform, fordi de allerede står i den eller ikke bøjes. Bruges kun i testen. */
export const BASE_FORMS = `
secondo molti | a bassa voce | a casa tua | a che numero sono | a cui | a domani | a luglio | a lungo | a mano | a piedi | a tavola | a voce bassa | abbanniata
accanto | ad alta voce | adesso | adesso che | aiuto | al telefono | albero | alla fine | allarme | allora | almeno | altare | alto | altro
ammiraglio | anch’io | ancora | anni cinquanta | antico | anzi | appena | arabo | arancia | architetto | arcivescovo | aria | armatura | ascensore
attenzione | autunno | azienda | balcone | bambino gesù | banco | bancone | barba | bianco | bicchiere | biglietto | bolletta | borsa | bosco
bottiglia | braccio | bronzo | buco | burro | caccia | caldo | cambiare | campagna | campana | campanile | canale | capodanno | cappello | carlo magno
carrubo | carta | castello | catena | cattedrale | cena | centro | ceramica | certo | che bello | che meraviglia | chi | chiaro | chiesa | chilo
chiostro | cioccolato | cioè | circa | cliente | collina | colonna | come | come sempre | con calma | concerto | concorso | condizionatore
contare su | convento | copertina | copia | cornetto | cornice | corona | corridoio | così | così forte che | cristo | cronaca locale | cugino | cuore
curiosità | custode | da allora | da bambino | da loro | da me | da pietro | da sempre | dalla parte sbagliata | dall’altra parte | danese
dappertutto | davanti al | davanti alla porta | davanti all’ingresso | davvero | dentro | di corsa | di nuovo | diciassettenne | dieci | dietro
diverso | dolce | donna | dopo | due anni fa | due volte | duecento | duomo | durante | d’estate | ecco | enorme | entro | erba | facilmente | fame
famoso | fantasma | fare posto | fascismo | ferro | festa | festa del paese | fin quasi a terra | finalmente | finestra | fino a | fino al | fondo
fontana | formaggio | forno | forse | forte | forza | fragile | francobollo | freddo | fresco | frutta martorana | fuori | gente | germania | giardino
gioco | giovane | già | gradino | gravemente malato | grotta | gruppo | guardia | guida | ieri | ieri sera | il giorno dopo | il posto vuoto
imparare | imperatore | impossibile | in alto | in fondo | in fondo a | in mano | in mezzo agli alberi | in punto | in quel momento | in silenzio
in un colpo solo | incendio | indirizzo | ingresso | innocente | insieme a | intorno al | invece | isola | la sera | ladro | lampada | lavoro
leggenda | lentamente | lettera | lettore | libreria | libro su | luce | luminoso | lunedì | lì | l’anno scorso | l’una e mezza | madonna | maglione
mago | mai | marito | matrimonio | meglio | mentre | messaggio | metallo | mettere via | mezzanotte | mezzo chilo | mezz’ora | mia madre | mia moglie
mille anni fa | mio nonno | mio padre | miracolo | mittente | monastero | mondo | moneta | monte | morte | mosaico | mostrare | muretto | muro | naso
nave | negozio | nessuno | niente | nipote | nobile | nonno | normanno | occhio | ogni | ogni volta | ombra | oratorio | orecchio | origano | oro
orologio | ospite | ottanta | pacchetto | pacco | paese | palazzo | pallido | panchina | pane | panno | parabrezza | parola | parroco | passeggiata
passo | pasticceria | paura | pavimento | pensare | pensione | per fortuna | per la prima volta | per paura | per questo | per strada | per terra
periodo | pesante | pesce | peso | piacere | piano | piano piano | pianta | piede | pieno di | pietra | più antico | più di | più grande | più piccolo
più vecchio | poeta | polvere | pomeriggio | portare | portone | posta | posta centrale | posto | potente | presto | prezioso | prima | prima dei
prima di | prima di partire | prima di scendere | primo | processione | pronto | proprio | proprio qui | puparo | puzzle | quaderno | quadro | qualche
quarantamila | quartiere | quasi | quasi nessuno | quello vero | qui sotto | quindici | ragazzo | re | redazione | reparto | ricevuta | riga
rispetto | risposta | rosso | rumore | sacchetto | sala | santo | santuario | scala | scatola | scultore | secondo | sedia | sedici | seguente
seicento | sempre | sempre più lontano | senza | senza di me | sera | serata | serio | sessanta | sessant’anni | signora | signore | silenzio
sindaco | soffitto | solo | sopra | sorriso | sotto | spalla | splendido | stamattina | stasera | storia | strada | strada bianca | sua madre | subito
suk | sul retro | suo | suo figlio | tanti auguri a te | tassista | tavola | tavolo | tazza | teatro d’opera | tedesco | telefonare a | televisione
telo | tempio | terra | terrazzo | terribile | tesoro | tomba | torcia | tra due giorni | tra una settimana | tradizione | trave | trecento | tredici
trenta | triste | tronco | troppo | troppo tardi | trovare | tua moglie | tuo padre | turno | un po’ meno | undici | uscire | valigia | valle
vendere | venditore | venti | ventidue | ventitré | verdura | verità | vero | vescovo | vestito | viaggio | viale | vicino | vicino alla | villaggio
visione | visita | vivo | voce | zucchero | sveglia
a voce molto bassa | all’inizio | cappella | chiusura | cimitero | cinquecento | compleanno | del tutto | dio | dormire | e poi | fare i coraggiosi | fermata | giacca
in piedi | lungo le pareti | là sotto | maestro | morire | movimento | niente foto | ogni tanto | ombrello | pelle | per settimane | più avanti | più forte | più tardi
polmonite | purtroppo | ricetta | secolo | segno | sorpresa | sotto terra | stesso | studioso | testamento | una volta | verso | vetrina
`.trim().split(/\s*[|\n]\s*/)
