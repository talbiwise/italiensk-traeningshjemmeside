import dialoghi from '../assets/photos/dialoghi.webp'
import katedral from '../assets/photos/katedral.webp'
import letture from '../assets/photos/letture.webp'
import preposizioni from '../assets/photos/preposizioni.webp'
import pronomi from '../assets/photos/pronomi.webp'
import riflessivi from '../assets/photos/riflessivi.webp'
import rigatoni from '../assets/photos/rigatoni.webp'
import autobus from '../assets/photos/samtale-autobus.webp'
import bar from '../assets/photos/samtale-bar.webp'
import casa from '../assets/photos/samtale-casa.webp'
import farmacia from '../assets/photos/samtale-farmacia.webp'
import mercato from '../assets/photos/samtale-mercato.webp'
import ristorante from '../assets/photos/samtale-ristorante.webp'
import strada from '../assets/photos/samtale-strada.webp'
import vicina from '../assets/photos/samtale-vicina.webp'
import slutDialoghi from '../assets/photos/slut-dialoghi.webp'
import slutLetture from '../assets/photos/slut-letture.webp'
import slutPreposizioni from '../assets/photos/slut-preposizioni.webp'
import slutPronomi from '../assets/photos/slut-pronomi.webp'
import slutRiflessivi from '../assets/photos/slut-riflessivi.webp'
import slutVerbi from '../assets/photos/slut-verbi.webp'
import verbi from '../assets/photos/verbi.webp'
import grammatica from '../assets/photos/grammatica.webp'
import lessico from '../assets/photos/lessico.webp'
import slutGrammatica from '../assets/photos/slut-grammatica.webp'
import slutLessico from '../assets/photos/slut-lessico.webp'
import aeroporto from '../assets/photos/tema-aeroporto.webp'
import autobusstop from '../assets/photos/tema-autobusstop.webp'
import famiglia from '../assets/photos/tema-famiglia.webp'
import festa from '../assets/photos/tema-festa.webp'
import gelato from '../assets/photos/tema-gelato.webp'
import hotel from '../assets/photos/tema-hotel.webp'
import incontro from '../assets/photos/tema-incontro.webp'
import koekken from '../assets/photos/tema-koekken.webp'
import kontor from '../assets/photos/tema-kontor.webp'
import laege from '../assets/photos/tema-laege.webp'
import museo from '../assets/photos/tema-museo.webp'
import panificio from '../assets/photos/tema-panificio.webp'
import parrucchiere from '../assets/photos/tema-parrucchiere.webp'
import pizzeria from '../assets/photos/tema-pizzeria.webp'
import portone from '../assets/photos/tema-portone.webp'
import posta from '../assets/photos/tema-posta.webp'
import scooter from '../assets/photos/tema-scooter.webp'
import stazione from '../assets/photos/tema-stazione.webp'
import supermercato from '../assets/photos/tema-supermercato.webp'
import tabaccheria from '../assets/photos/tema-tabaccheria.webp'
import taxi from '../assets/photos/tema-taxi.webp'
import telefono from '../assets/photos/tema-telefono.webp'
import toejbutik from '../assets/photos/tema-toejbutik.webp'
import { TALKS } from './talks'
import type { Area, Item } from '../lib/items'

// Rigtige steder: `katedral` og samtalerne `mercato`, `autobus` og `strada` (se PHOTO_CREDITS).
// Resten er lavet med AI (Recraft, brugerens betalte plan) og er scener inspireret af Palermo, ikke bestemte steder.

export const PHOTO = { katedral }
export const AREA_PHOTO: Record<Area, string> = { verbi, riflessivi, pronomi, preposizioni, grammatica, lessico, ascolto: telefono, dialoghi, letture }

/** Lageret til samtalerne: en samtale vælger sit billede med `photo`. Mondello er det rigtige foto af stranden. */
export const TALK_PHOTOS: Record<string, string> = {
  bar, mercato, farmacia, mondello: autobus,
  aeroporto, autobusstop, famiglia, festa, gelato, hotel, incontro, koekken,
  kontor, laege, museo, panificio, parrucchiere, pizzeria, portone, posta,
  scooter, stazione, supermercato, tabaccheria, taxi, telefono, toejbutik,
}

/** Et billede per samtale (nøglen er samtalens id). */
export const TALK_PHOTO: Record<string, string> = {
  bar, mercato, casa, autobus, ristorante, farmacia, strada, vicina,
  ...Object.fromEntries(TALKS.map((t) => [t.id, TALK_PHOTOS[t.photo]])),
}

/** Områdernes billeder i bredt format til slutskærmen. */
const END_PHOTO: Record<Area, string> = {
  verbi: slutVerbi, riflessivi: slutRiflessivi, pronomi: slutPronomi,
  preposizioni: slutPreposizioni, grammatica: slutGrammatica, lessico: slutLessico, ascolto: telefono, dialoghi: slutDialoghi, letture: slutLetture,
}

/** Billedet på slutskærmen: samtalens eget, ellers områdets. En blandet runde får rigatonien. */
export function endPhoto(items: Pick<Item, 'area' | 'sub'>[]): string {
  const [first] = items
  if (!first || items.some((i) => i.area !== first.area)) return rigatoni
  if (first.area === 'dialoghi' && items.every((i) => i.sub === first.sub)) return TALK_PHOTO[first.sub] ?? slutDialoghi
  return END_PHOTO[first.area]
}

/** CC BY 2.0 fra Flickr (fundet i Open Images). Licensen kræver, at fotografen nævnes, og at ændringer fremgår. */
export const PHOTO_CREDITS: { what: string; by: string; url: string; changed: string }[] = [
  { what: 'Katedralen', by: 'Ulbrecht Hopper', url: 'https://www.flickr.com/photos/125857513@N06/14786296025', changed: 'beskåret' },
  { what: 'Stranden i Mondello', by: 'Brett Neilson', url: 'https://www.flickr.com/photos/brettneilson/2525121914', changed: 'beskåret' },
  { what: 'Markedet Ballarò', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14723671682', changed: 'beskåret og gjort lysere' },
  { what: 'Gade i Palermo', by: 'Mishkabear', url: 'https://www.flickr.com/photos/mishkabear/5385309264', changed: 'beskåret, lys og farver bearbejdet med Recraft-AI' },
]
