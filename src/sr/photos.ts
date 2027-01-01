import type { HeroPhoto } from '../data/heroPhotos'
import type { StoryPhoto } from '../data/storyPhotos'
import type { SrArea } from './data'
import { SR_POOL } from './pool'

// Rigtige fotos fra Serbien, beskåret. Licensen er CC BY 2.0 (Flickr, fundet i Open Images), medmindre `license` siger andet.
// Filerne ligger i src/assets/photos/sr/: hero- (960×738), historie- (960×640), samtale-, omraade- og slut-.
// `page` er den serbiske Wikipedia-side om motivet. Adresserne er fundet via sproglinket på den italienske side.

const FILES = import.meta.glob('../assets/photos/sr/*.webp', { query: '?url', import: 'default', eager: true }) as Record<string, string>
const file = (name: string) => FILES[`../assets/photos/sr/${name}.webp`]

const flickr = (path: string) => `https://www.flickr.com/photos/${path}`
const sr = (title: string) => `https://sr.wikipedia.org/wiki/${encodeURIComponent(title)}`

export const SR_HERO: HeroPhoto[] = [
  { key: 'skadarlija', caption: 'Skadarlija, Beograds gamle kunstnergade', by: 'Erwan Martin', url: flickr('45525217@N02/7902195550'), page: sr('Скадарлија') },
  { key: 'hram', caption: 'Hram Svetog Save', by: 'Npps90', url: 'https://commons.wikimedia.org/wiki/File:Hram_svetog_save_beograd_0002.jpg', page: sr('Храм_Светог_Саве_у_Београду'), license: 'CC BY-SA 4.0' },
  { key: 'sammenloeb', caption: 'Her løber Sava ud i Donau', by: 'Jorge Láscar', url: flickr('jlascar/13808328374'), page: sr('Београдска_тврђава') },
  { key: 'vejskilt', caption: 'Vejskilt med begge alfabeter', by: 'Jeff Attaway', url: flickr('attawayjl/4783052733'), page: sr('Српска_ћирилица') },
  { key: 'ruzica', caption: 'Kirken Ružica ved fæstningen', by: 'sheilapic76', url: flickr('53344659@N05/4979046958'), page: sr('Црква_Ружица') },
  { key: 'despot', caption: 'Broen og porten ind til fæstningen', by: 'Jorge Láscar', url: flickr('jlascar/13808341523'), page: sr('Београдска_тврђава') },
  { key: 'faestning', caption: 'Fæstningen og floden Sava', by: 'andreas_fischler', url: flickr('fischler/14095513901'), page: sr('Београдска_тврђава') },
  { key: 'pobednik', caption: 'Pobednik, sejrsmonumentet', by: 'George M. Groutas', url: flickr('jorge-11/3762898330'), page: sr('Победник_(споменик)') },
  { key: 'skupstina', caption: 'Serbiens parlament', by: 'Jorge Láscar', url: flickr('jlascar/13810513504'), page: sr('Народна_скупштина_Републике_Србије') },
  { key: 'saborna', caption: 'Saborna crkva, domkirken i Beograd', by: 'Jorge Láscar', url: flickr('jlascar/13809774503'), page: sr('Саборна_црква_у_Београду') },
  { key: 'tri-sesira', caption: 'Restauranten Tri šešira i Skadarlija', by: 'Lumen roma', url: 'https://commons.wikimedia.org/wiki/File:Trisesira_Skadarlija.jpg', page: sr('Скадарлија'), license: 'CC BY-SA 3.0' },
  { key: 'petka', caption: 'Kapellet Sveta Petka ved fæstningen', by: 'Matt Zimmerman', url: flickr('16725630@N00/5603000233'), page: sr('Београдска_тврђава') },
  { key: 'udsigt', caption: 'Beograd ved solnedgang', by: 'Jovan Marković', url: flickr('jockeamsterdam/11984121173'), page: sr('Београд') },
  { key: 'nat', caption: 'Beograd om natten', by: 'Jovan Marković', url: flickr('jockeamsterdam/17084429354'), page: sr('Београд') },
  { key: 'strand', caption: 'Liggestole ved floden i Beograd', by: 'andreas_fischler', url: flickr('fischler/13911888648'), page: sr('Београд') },
  { key: 'broed', caption: 'Bageri med kyrillisk skilt: Hleb & kifle', by: 'Daniel Enchev', url: flickr('danielenchev/17398594545'), page: sr('Београд') },
  { key: 'burek', caption: 'Burek', by: 'Tom Anderson', url: flickr('twic/14532861454'), page: sr('Бурек') },
  { key: 'petrovaradin', caption: 'Udsigt over Petrovaradin', by: 'Dejan', url: flickr('serbianmess/4631677774'), page: sr('Петроварадин') },
  { key: 'karlovci', caption: 'Gade i Sremski Karlovci', by: 'amanderson2', url: flickr('amanderson/10123278306'), page: sr('Сремски_Карловци') },
  { key: 'subotica', caption: 'Synagogen i Subotica', by: 'Klovovi', url: flickr('klovovi/7815721284'), page: sr('Суботица') },
]
export const srHeroSrc = (key: string) => file(`hero-${key}`)

const STORY: Record<string, StoryPhoto> = {
  'skadarlija': { caption: 'Gaden Skadarlija', by: 'Erwan Martin', url: flickr('45525217@N02/7902195550') },
  'tri-sesira': { caption: 'En restaurant i Skadarlija', by: 'Lumen roma', url: 'https://commons.wikimedia.org/wiki/File:Trisesira_Skadarlija.jpg', license: 'CC BY-SA 3.0' },
  'tvrdjava': { caption: 'Broen ind til fæstningen', by: 'Jorge Láscar', url: flickr('jlascar/13808341523') },
  'usce': { caption: 'Udsigten fra fæstningen, hvor de to floder mødes', by: 'Jorge Láscar', url: flickr('jlascar/13808328374') },
  'ruzica': { caption: 'Kirken Ružica med de grønne mure', by: 'sheilapic76', url: flickr('53344659@N05/4979046958') },
  'kafic': { caption: 'Café i Beograd', by: 'Chris Shervey', url: flickr('34179117@N00/9309833096') },
  'hram': { caption: 'Hram Svetog Save', by: 'Npps90', url: 'https://commons.wikimedia.org/wiki/File:Hram_svetog_save_beograd_0002.jpg', license: 'CC BY-SA 4.0' },
  'pijaca': { caption: 'Tomater på et marked i Beograd', by: 'Luigi Guarino', url: flickr('luigi_and_linda/6349286711') },
  'pekara': { caption: 'Et bageri. På skiltet står der Хлеб & кифле, brød og gifler', by: 'Daniel Enchev', url: flickr('danielenchev/17398594545') },
  'burek': { caption: 'Burek', by: 'Tom Anderson', url: flickr('twic/14532861454') },
}
export const srStoryPhoto = (key: string) => STORY[key] ? { photo: STORY[key], src: file(`historie-${key}`) } : { photo: SR_POOL[key], src: file(`lager-${key}`) }

/** Samtalens billede: fra lageret, eller de tre første samtalers egne filer. */
export const srTalkPhoto = (key: string) => file(`samtale-${key}`) ?? file(`lager-${key}`) ?? file(`historie-${key}`)
export const srAreaPhoto = (id: SrArea) => file(`omraade-${id}`)
/** Slutskærmen: områdets billede, eller Skadarlija efter en blandet runde. */
export const srEndPhoto = (items: { area: SrArea }[]) => file(`slut-${items[0] && items.every((i) => i.area === items[0].area) ? items[0].area : 'citanje'}`)

/** Fotos ud over dem i galleriet og historierne. */
export const SR_CREDITS = [
  ...Object.values(SR_POOL).map((p) => ({ what: p.caption, by: p.by, url: p.url })),
  { what: 'Trappe mellem husene i Beograd', by: 'andreas_fischler', url: flickr('fischler/13912113538') },
  { what: 'Fæstningen med udsigt over floden', by: 'Jorge Láscar', url: flickr('jlascar/13807712985') },
  { what: 'Café i Beograd', by: 'Chris Shervey', url: flickr('34179117@N00/9309833096') },
  { what: 'Fodgængere i Beograd', by: 'belgraded.com', url: flickr('beograd/265200955') },
]
