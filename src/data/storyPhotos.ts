// Billeder til historierne. Filerne ligger i `src/assets/photos/storie/<nøgle>.webp` (960×640).
// `by` og `url` står på rigtige fotos (CC BY 2.0 fra Flickr, fundet i Open Images, medmindre `license` siger andet; alle beskåret). Fotografen vises under billedet.
// Uden `by` er billedet lavet med AI (Recraft, brugerens betalte plan). De må ikke kaldes fotos af bestemte steder.
// Listen er også et lager til de daglige Palermo-kapitler, så ikke alle billeder er i brug endnu.

export interface StoryPhoto {
  /** Dansk billedtekst. Bruges også som beskrivelse for skærmlæsere. */
  caption: string
  by?: string
  url?: string
  /** Kun når licensen ikke er CC BY 2.0. */
  license?: 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0' | 'CC0' | 'offentlig ejendom'
  /** Andre ændringer end beskæring. */
  changed?: string
}

export const STORY_PHOTOS: Record<string, StoryPhoto> = {
  // Rigtige fotos
  'monte-pellegrino': { caption: 'Monte Pellegrino i baggrunden, set over Palermo', by: 'Veselina Dzhingarova', url: 'https://www.flickr.com/photos/99852712@N04/9448373309' },
  'ballaro': { caption: 'Frugt på markedet Ballarò', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14723671682' },
  'ballaro-gade': { caption: 'En gade ved markedet Ballarò', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14537317010' },
  'cappella-palatina': { caption: 'Mosaik med Noa i Cappella Palatina', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3411803521' },
  'monreale-domkirke': { caption: 'Domkirken i Monreale udefra', by: 'Carnaval.com Studios', url: 'https://www.flickr.com/photos/aforum/17319281226' },
  'monreale-apsis': { caption: 'Mosaikkerne over alteret i domkirken i Monreale', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3412984140' },
  'monreale-kloster': { caption: 'Klostergården ved domkirken i Monreale', by: 'Jean-Pierre Dalbéra', url: 'https://www.flickr.com/photos/dalbera/6890517222' },
  'monreale-udsigt': { caption: 'Udsigten fra Monreale ned mod Palermo og havet', by: 'Leandro Neumann Ciuffo', url: 'https://www.flickr.com/photos/leandrociuffo/1039399381' },
  'teatro-massimo': { caption: 'Teatro Massimo', by: 'vic15', url: 'https://www.flickr.com/photos/vic15/5115622' },
  'teatro-massimo-aften': { caption: 'Teatro Massimo om aftenen', by: 'gnuckx', url: 'https://www.flickr.com/photos/gnuckx/5063991426' },
  'politeama': { caption: 'Teatro Politeama Garibaldi og pladsen foran', by: 'Veselina Dzhingarova', url: 'https://www.flickr.com/photos/99852712@N04/9458429102' },
  'zisa': { caption: 'Slottet la Zisa', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3411944781/in/set-72157616342361752/' },
  'san-cataldo': { caption: 'Kirken San Cataldo med de røde kupler', by: 'Traveltipy', url: 'https://www.flickr.com/photos/53113704@N03/16982551088' },
  'martorana': { caption: 'Kirken Santa Maria dell’Ammiraglio, kaldet la Martorana', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3411363979' },
  'martorana-mosaik': { caption: 'Mosaik i kirken la Martorana', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3411426741' },
  'quattro-canti': { caption: 'Quattro Canti, hvor byens to gamle hovedgader mødes', by: 'Veselina Dzhingarova', url: 'https://www.flickr.com/photos/99852712@N04/9458260910' },
  'fontana-pretoria': { caption: 'Piazza Pretoria med springvandet', by: 'Dimitry B.', url: 'https://www.flickr.com/photos/ru_boff/6695991111' },
  'orto-botanico': { caption: 'Det store figentræ i Orto Botanico, byens botaniske have', by: 'Maria Izzo', url: 'https://www.flickr.com/photos/mariaizzo/7041744699' },
  'orto-botanico-kaktus': { caption: 'Kaktusser i Orto Botanico, byens botaniske have', by: 'freshcreator', url: 'https://www.flickr.com/photos/freshcreator/5417628681' },
  'mondello': { caption: 'Stranden i Mondello med det gamle badeanlæg', by: 'Brett Neilson', url: 'https://www.flickr.com/photos/brettneilson/2525121914' },
  'la-cala': { caption: 'Lystbåde i havnen La Cala om aftenen', by: 'Veselina Dzhingarova', url: 'https://www.flickr.com/photos/99852712@N04/9455367105' },
  'villa-giulia': { caption: 'Parken Villa Giulia', by: 'Veselina Dzhingarova', url: 'https://www.flickr.com/photos/99852712@N04/9455655801' },
  'san-giovanni-eremiti': { caption: 'Kirken San Giovanni degli Eremiti', by: 'Allie_Caulfield', url: 'https://www.flickr.com/photos/wm_archiv/3412537920' },
  'san-domenico': { caption: 'Kirken San Domenico', by: 'yeowatzup', url: 'https://www.flickr.com/photos/yeowatzup/16498065687' },
  'katedral': { caption: 'Palermos katedral', by: 'freshcreator', url: 'https://www.flickr.com/photos/freshcreator/5418313516' },
  'katedral-indgang': { caption: 'Indgangen til Palermos katedral', by: 'Mishkabear', url: 'https://www.flickr.com/photos/mishkabear/5385324436' },
  'posthus': { caption: 'Trappen til posthuset Palazzo delle Poste', by: 'seier+seier', url: 'https://www.flickr.com/photos/seier/3661979013' },
  'pupi': { caption: 'Marionetter på museet for marionetter i Palermo', by: 'Dan Bock', url: 'https://www.flickr.com/photos/91828644@N00/2626321253' },
  'san-lorenzo': {
    caption: 'Oratorio di San Lorenzo i 2009, da rammen over alteret stadig var tom', by: 'Amrita',
    url: 'https://commons.wikimedia.org/wiki/File:Oratorio_di_San_Lorenzo.JPG', license: 'offentlig ejendom',
  },
  'arancine': { caption: 'Arancine med ris, kødsauce og ærter', by: 'Francesco Zaia', url: 'https://www.flickr.com/photos/rohypnol/3525951155' },
  'panelle': {
    caption: 'Brød med panelle, tynde stykker friturestegt kikærtedej, fra Palermo', by: 'Dedda71',
    url: 'https://commons.wikimedia.org/wiki/File:Pane_e_panelle.jpg', license: 'CC BY 3.0', changed: 'gjort skarpere med Recraft-AI',
  },
  'cannoli': { caption: 'Cannoli siciliani', by: 'Stefano Mortellaro', url: 'https://www.flickr.com/photos/fazen/4397582' },
  'cassata': { caption: 'Cassata siciliana', by: 'Kimberly Vardeman', url: 'https://www.flickr.com/photos/kimberlykv/3163357645' },
  'zisa-djaevle': { caption: 'I diavoli della Zisa, malet over indgangen til springvandssalen', by: 'Miceli vincenzo', url: 'https://commons.wikimedia.org/wiki/File:La_Zisa_I_diavoli.jpg', license: 'CC BY-SA 4.0' },
  'caravaggio-foedsel': { caption: 'Udsnit af det stjålne maleri: Jesu fødsel, malet af Caravaggio', by: 'ukendt (Wikimedia Commons)', url: 'https://commons.wikimedia.org/wiki/File:Caravaggio-Nativity(1600).jpg', license: 'offentlig ejendom' },
  'santa-rosalia': { caption: 'Statuen af santa Rosalia i grotten på Monte Pellegrino', by: 'Gaetano Ceravolo', url: 'https://commons.wikimedia.org/wiki/File:Statua_di_Santa_Rosalia_di_Gregorio_Tedeschi_(1625).jpg', license: 'CC BY-SA 4.0' },
  'frutta-martorana': { caption: 'Frutta martorana i et konditori på Sicilien', by: 'OppidumNissenae', url: 'https://commons.wikimedia.org/wiki/File:Frutta_martorana_2024_CL_08.jpg', license: 'CC BY-SA 4.0' },
  'frutta-martorana-taet': { caption: 'Frutta martorana: en figen, en mandarin og to kirsebær af mandler og sukker', by: 'Auregann', url: 'https://commons.wikimedia.org/wiki/File:Frutta_martorana_1.jpg', license: 'CC BY-SA 4.0' },
  'kapuciner-gang': { caption: 'En gang i kapucinernes katakomber', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14743643113' },
  'kapuciner-munke': { caption: 'Munkenes gang i kapucinernes katakomber', by: 'Gmihail', url: 'https://commons.wikimedia.org/wiki/File:Catacombe_dei_Cappuccini_Corridoio_Frati_Cappucini.jpg', license: 'CC BY-SA 3.0' },
  'kapuciner-hylder': { caption: 'Mumier i nicher og på hylder i kapucinernes katakomber', by: 'Juan Antonio F. Segal', url: 'https://www.flickr.com/photos/jafsegal/14723761545', changed: 'gjort skarpere med Recraft-AI' },
  'gade-aften': { caption: 'En gade i Palermo om aftenen', by: 'Mishkabear', url: 'https://www.flickr.com/photos/mishkabear/5385309264' },
  'bologna-tage': { caption: 'Bolognas røde tage', by: 'Elizabeth LoNigro', url: 'https://www.flickr.com/photos/lizeist/13709942715' },

  // Lavet med AI
  'pestskib': { caption: 'Et sejlskib på vej ind i havnen' },
  'fiskebod': { caption: 'Rejer og guldbrasener på en fiskebod' },
  'anna-ankomst': { caption: 'Anna står foran porten med sine to kufferter' },
  'cornetto': { caption: 'Marco lægger en cornetto i en pose' },
  'anna-skrivebord': { caption: 'Annas skrivebord ved vinduet' },
  'fest-terrasse': { caption: 'Kagen med de tændte lys på terrassen' },
  'gave': { caption: 'Gaven i rødt papir' },
  'gul-konvolut': { caption: 'Den gule konvolut og det gamle foto' },
  'villa-rosa': { caption: 'Villa Rosa bag den rustne port' },
  'villa-korridor': { caption: 'Den gamle kvinde i villaens korridor' },
  'villa-loft': { caption: 'Kassen med notesbogen under gulvbrættet på loftet' },
  'klokketaarn': { caption: 'Maleriet bag den gamle klokke' },
  'landsbyfest': { caption: 'Tre glas vin på pladsen, og villaen oppe på bakken' },
  'sofie-pietro': { caption: 'Sofie og Pietro går gennem kvarteret' },
  'familiemiddag': { caption: 'Middag med fisk, brød og appelsiner' },
  'kaffe-plads': { caption: 'To kopper espresso på en plads' },
}

const FILES = import.meta.glob('../assets/photos/storie/*.webp', { query: '?url', import: 'default', eager: true }) as Record<string, string>

export function storyPhotoSrc(key: string): string | undefined {
  return FILES[`../assets/photos/storie/${key}.webp`]
}
