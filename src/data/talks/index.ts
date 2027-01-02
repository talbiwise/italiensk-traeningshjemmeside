import type { Talk } from './types'
import { TALKS_A0 } from './a0'
import { TALKS_A0B } from './a0b'
import { TALKS_A1 } from './a1'
import { TALKS_A1B } from './a1b'
import { TALKS_A2 } from './a2'
import { TALKS_B1 } from './b1'
import { TALKS_B2 } from './b2'
import { TALKS_C1 } from './c1'

export type { Talk } from './types'

/** Samtalerne i kort skriveform. De otte første samtaler står i dialogues.ts. */
export const TALKS: Talk[] = [...TALKS_A0, ...TALKS_A0B, ...TALKS_A1, ...TALKS_A1B, ...TALKS_A2, ...TALKS_B1, ...TALKS_B2, ...TALKS_C1]

/** Samtalerne samlet i emner, som de vises på forsiden. Rækkefølgen er også rækkefølgen i «Næste samtale». */
export const TALK_TOPICS: [topic: string, ids: string][] = [
  ['Hils og præsenter dig', 'ciao buongiorno di-dove-sei come-si-scrive presentare buonanotte'],
  ['Når du ikke forstår', 'non-capisco che-cos-e scusi'],
  ['Familie og dig selv', 'la-famiglia quanti-anni dove-abiti lavoro-breve mi-piace colore giornata-tipo hobby'],
  ['Mad og drikke', 'un-caffe acqua bar allergia colazione panineria pizzeria ristorante aperitivo ricetta ristorante-reclamo'],
  ['I butikken og på markedet', 'panificio frutta tabaccheria mercato prezzo spesa farina vestiti regalo ballaro-street'],
  ['Tal, dage og klokken', 'numero che-giorno che-ore-sono il-tempo chiuso'],
  ['Find vej og kom rundt', 'dove-bagno biglietto-bus strada citta-indicazioni autobus treno taxi noleggio'],
  ['Hotel og bolig', 'hotel-arrivo wifi casa casa-nuova check-out trasloco amministratore ristrutturare trattativa-affitto'],
  ['Telefon og aftaler', 'al-telefono telefono-amico numero-sbagliato scusa-ritardo cambio-programma'],
  ['Oplevelser i byen', 'museo spiaggia compleanno domenica viaggio-programma festa-santa visita-guidata'],
  ['Hverdagens ærinder', 'parrucchiere posta telefono-rotto banca lezione-prova'],
  ['Sundhed og problemer', 'farmacia farmacia-breve medico perso polizia incidente ufficio-oggetti medico-dieta assicurazione diagnosi'],
  ['Venner og naboer', 'vicina weekend da-bambino invito-cena consiglio litigio nostalgia rimpianto amico-in-crisi'],
  ['Arbejde', 'colloquio volontariato riunione-progetto negoziato-lavoro notaio mediazione'],
  ['Meninger og kultur', 'discussione-citta libro intervista-radio film-dibattito tradizioni conferenza ironia dialetto libreria-autore'],
]
export const TOPIC_OF_TALK = new Map(TALK_TOPICS.flatMap(([topic, ids]) => ids.split(' ').map((id) => [id, topic] as const)))
