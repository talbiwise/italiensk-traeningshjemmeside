import dialoghi from '../assets/photos/dialoghi.webp'
import katedral from '../assets/photos/katedral.webp'
import letture from '../assets/photos/letture.webp'
import palermo from '../assets/photos/palermo.webp'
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
import type { Area, Item } from '../lib/items'

// Rigtige steder: `palermo`, `katedral` og samtalerne `mercato`, `autobus` og `strada` (se PHOTO_CREDITS).
// Resten er lavet med AI (Recraft, brugerens betalte plan) og er scener inspireret af Palermo, ikke bestemte steder.

export const PHOTO = { palermo, katedral }
export const AREA_PHOTO: Record<Area, string> = { verbi, riflessivi, pronomi, preposizioni, dialoghi, letture }

/** Et billede per samtale (nøglen er samtalens id). */
export const TALK_PHOTO: Record<string, string> = { bar, mercato, casa, autobus, ristorante, farmacia, strada, vicina }

/** Områdernes billeder i bredt format til slutskærmen. */
const END_PHOTO: Record<Area, string> = {
  verbi: slutVerbi, riflessivi: slutRiflessivi, pronomi: slutPronomi,
  preposizioni: slutPreposizioni, dialoghi: slutDialoghi, letture: slutLetture,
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
  { what: 'Quattro Canti', by: 'Verity Cridland', url: 'https://www.flickr.com/photos/58789412@N00/7420320304', changed: 'beskåret' },
  { what: 'Katedralen', by: 'Ulbrecht Hopper', url: 'https://www.flickr.com/photos/125857513@N06/14786296025', changed: 'beskåret' },
  { what: 'Stranden i Mondello', by: 'Brett Neilson', url: 'https://www.flickr.com/photos/brettneilson/2525121914', changed: 'beskåret' },
  { what: 'Markedet Ballarò', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14723671682', changed: 'beskåret og gjort lysere' },
  { what: 'Gade i Palermo', by: 'Mishkabear', url: 'https://www.flickr.com/photos/mishkabear/5385309264', changed: 'beskåret, lys og farver bearbejdet med Recraft-AI' },
]
