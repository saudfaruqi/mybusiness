// app/lib/photos.ts
//
// Real, openly licensed photographs of the places we work, from Wikimedia
// Commons. Originals and full credit records live in design/photos/.
// These show the area, never a client, an office or our team: caption them
// with the place only. Credits are listed on /credits/ (linked from the footer),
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
}
