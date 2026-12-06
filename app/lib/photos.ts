// app/lib/photos.ts
//
// Real, openly licensed photographs of the places we work, from Wikimedia
// Commons. Originals and full credit records live in design/photos/.
// These show the area, never a client, an office or our team: caption them
// with the place only. The two panoramas (winter-hill-panorama, rivington-pike)
// are for PanoramaStrip only: too thin to crop into a band. For the Winter
// Hill one, src800/src1400 point at the 1400 and 2400 files. Credits are listed on /credits/ (linked from the footer),
// not on the pages, at the owner's request.

export type Photo = {
  key: string
  src800: string
  src1400: string
  alt: string
  place: string
  w: number
  h: number
  credit: string
  creator: string
  license: string
  licenseUrl: string
  page: string
}

export const PHOTOS: Record<string, Photo> = {
  'swan-lane-mill': {
    key: 'swan-lane-mill', src800: '/images/local/swan-lane-mill-800.webp', src1400: '/images/local/swan-lane-mill-1400.webp',
    alt: "Swan Lane Mills, a red-brick cotton mill on Bridgeman Street, Bolton", place: "Swan Lane Mills, Bolton", w: 1400, h: 982,
    credit: "\"Swan Lane Mill No. 3\" by Alan Murray-Rust, CC BY-SA 2.0, via Wikimedia Commons", creator: "Alan Murray-Rust",
    license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/w/index.php?curid=59528992",
  },
  'man-and-scythe-churchgate': {
    key: 'man-and-scythe-churchgate', src800: '/images/local/man-and-scythe-churchgate-800.webp', src1400: '/images/local/man-and-scythe-churchgate-1400.webp',
    alt: "Ye Olde Man & Scythe, a black-and-white timbered pub on Churchgate, Bolton", place: "Churchgate, Bolton", w: 1400, h: 1050,
    credit: "\"Ye Olde Man & Scythe, Churchgate, Bolton (3)\" by Rept0n1x, CC BY-SA 3.0, via Wikimedia Commons", creator: "Rept0n1x",
    license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/w/index.php?curid=27199758",
  },
  'bolton-market-hall': {
    key: 'bolton-market-hall', src800: '/images/local/bolton-market-hall-800.webp', src1400: '/images/local/bolton-market-hall-1400.webp',
    alt: "Inside Bolton Market Hall, an iron and glass Victorian roof over shops", place: "Bolton Market Hall", w: 1400, h: 935,
    credit: "\"Bolton Market Hall, Bolton (506273) (35973161604)\" by Robert Linsdell from St. Andrews, Canada, CC BY 2.0, via Wikimedia Commons", creator: "Robert Linsdell from St. Andrews, Canada",
    license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/w/index.php?curid=68882079",
  },
  'deansgate-bolton': {
    key: 'deansgate-bolton', src800: '/images/local/deansgate-bolton-800.webp', src1400: '/images/local/deansgate-bolton-1400.webp',
    alt: "Deansgate in Bolton town centre, a red phone box beside a row of shops", place: "Deansgate, Bolton", w: 1400, h: 1050,
    credit: "\"Deansgate, Bolton - geograph.org.uk - 6063529\" by Gary Rogers, CC BY-SA 2.0, via Wikimedia Commons", creator: "Gary Rogers",
    license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/w/index.php?curid=143507028",
  },
  'bolton-town-hall': {
    key: 'bolton-town-hall', src800: '/images/local/bolton-town-hall-800.webp', src1400: '/images/local/bolton-town-hall-1400.webp',
    alt: "Bolton Town Hall clock tower in Victoria Square on a sunny day", place: "Victoria Square, Bolton", w: 1400, h: 1050,
    credit: "\"Bolton Town Hall (21928117529)\" by Alex Liivet from Chester, United Kingdom, CC0, via Wikimedia Commons", creator: "Alex Liivet from Chester, United Kingdom",
    license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en/", page: "https://commons.wikimedia.org/w/index.php?curid=63982751",
  },
  'winter-hill-panorama': {
    key: 'winter-hill-panorama', src800: '/images/local/winter-hill-panorama-1400.webp', src1400: '/images/local/winter-hill-panorama-2400.webp',
    alt: "Panorama of Bolton and the plain beyond, seen from Winter Hill", place: "Bolton from Winter Hill", w: 2400, h: 243,
    credit: "\"Bolton from Winter Hill\" by Francis Franklin, CC BY-SA 4.0, via Wikimedia Commons", creator: "Francis Franklin",
    license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Bolton_from_Winter_Hill.jpg",
  },
  'rivington-pike': {
    key: 'rivington-pike', src800: '/images/local/rivington-pike-800.webp', src1400: '/images/local/rivington-pike-1400.webp',
    alt: "Fields towards Horwich with the stadium and Rivington Pike on the moors behind", place: "Horwich and Rivington Pike", w: 1400, h: 400,
    credit: "\"Reebok stadium with Rivington Pike in background - panoramio\" by Centre Channel, CC BY-SA 3.0, via Wikimedia Commons", creator: "Centre Channel",
    license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Reebok_stadium_with_Rivington_Pike_in_background_-_panoramio.jpg",
  },
  'market-place-bolton': {
    key: 'market-place-bolton', src800: '/images/local/market-place-bolton-800.webp', src1400: '/images/local/market-place-bolton-1400.webp',
    alt: "Inside the Market Place shopping centre in Bolton, an iron and glass Victorian roof over two floors of shops", place: "Market Place, Bolton", w: 1400, h: 937,
    credit: "\"Market Place, Bolton - geograph.org.uk - 3138427\" by Bill Boaden, CC BY-SA 2.0, via Wikimedia Commons", creator: "Bill Boaden",
    license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Market_Place,_Bolton_-_geograph.org.uk_-_3138427.jpg",
  },
  'bolton-outdoor-market': {
    key: 'bolton-outdoor-market', src800: '/images/local/bolton-outdoor-market-800.webp', src1400: '/images/local/bolton-outdoor-market-1400.webp',
    alt: "Bolton's outdoor market, with flower and clothes stalls in front of red-brick buildings", place: "Bolton outdoor market", w: 1400, h: 1050,
    credit: "\"Bolton Market (1)\" by Rept0n1x, CC BY-SA 3.0, via Wikimedia Commons", creator: "Rept0n1x",
    license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Bolton_Market_(1).JPG",
  },
  'octagon-theatre': {
    key: 'octagon-theatre', src800: '/images/local/octagon-theatre-800.webp', src1400: '/images/local/octagon-theatre-1400.webp',
    alt: "The glass front of the Octagon Theatre on Howell Croft, Bolton", place: "Octagon Theatre, Bolton", w: 1400, h: 932,
    credit: "\"Octagon Theatre Bolton Front Sidewalk\" by University of Salford, CC BY 2.0, via Wikimedia Commons", creator: "University of Salford",
    license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Octagon_Theatre_Bolton_Front_Sidewalk.jpg",
  },
  'bolton-interchange': {
    key: 'bolton-interchange', src800: '/images/local/bolton-interchange-800.webp', src1400: '/images/local/bolton-interchange-1400.webp',
    alt: "Bolton Interchange, the town's bus and rail hub, with buses at the stands", place: "Bolton Interchange", w: 1400, h: 959,
    credit: "\"Bolton Interchange 2026\" by UK bus Image, CC0, via Wikimedia Commons", creator: "UK bus Image",
    license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", page: "https://commons.wikimedia.org/wiki/File:Bolton_Interchange_2026.jpg",
  },
  'farnworth-library': {
    key: 'farnworth-library', src800: '/images/local/farnworth-library-800.webp', src1400: '/images/local/farnworth-library-1400.webp',
    alt: "Farnworth Library, a domed red-brick building in Farnworth, Bolton", place: "Farnworth, Bolton", w: 1400, h: 1050,
    credit: "\"Farnworth Branch Library\" by Terry Whalebone from Bolton, UK, CC BY 2.0, via Wikimedia Commons", creator: "Terry Whalebone from Bolton, UK",
    license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Farnworth_Branch_Library.jpg",
  },
  'trafford-park-shops': {
    key: 'trafford-park-shops', src800: '/images/local/trafford-park-shops-800.webp', src1400: '/images/local/trafford-park-shops-1400.webp',
    alt: "A parade of shops and a newsagent on Third Avenue, Trafford Park", place: "Trafford Park, Greater Manchester", w: 1400, h: 933,
    credit: "\"Trafford park third avenue\" by Parrot of Doom, CC BY-SA 3.0, via Wikimedia Commons", creator: "Parrot of Doom",
    license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Trafford_park_third_avenue.jpg",
  },
}
