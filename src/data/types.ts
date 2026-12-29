export interface Image {
  /** Path without the "-<width>.webp" ending, e.g. "/images/kit-bottle". */
  src: string
  /** Widths that exist on disk. */
  widths: readonly number[]
  /** Size of the largest file, used to reserve space. */
  width: number
  height: number
  /** Empty for decorative images. */
  alt: string
}

export interface Wallet {
  provider: string
  accountType: string
  number: string
  holder: string
}

export interface Bank {
  bank: string
  accountTitle: string
  accountNumber: string
  branch: string
  routingNumber: string
}

export interface KitItem {
  name: string
  image: Image
  /** Small label on the photo, e.g. "Sample image". */
  note?: string
}

export interface Bus {
  name: string
  /** Who the bus is for, when it is not for everyone, e.g. "Teachers' bus". */
  riders?: string
  plate: string
  driver: { name: string; phone: string }
}

export interface BusRoute extends Bus {
  time: string
  /** In travel order, campus included as the first or last stop. */
  stops: readonly string[]
}

export interface Member {
  name: string
  /** e.g. "57A" */
  section: string
  /** A square portrait. Until it arrives the site shows the person's initials. */
  photo?: Image
}

export type CardPhase = 'registering' | 'countdown' | 'today' | 'after'

export interface CardBadge {
  above?: string
  big: string
  below?: string
  /** below, when the count is 1. */
  belowOne?: string
}

export type StatIcon = 'batch' | 'sections' | 'hours' | 'fee'

export interface Link {
  label: string
  url: string
}

export interface Site {
  meta: {
    title: string
    description: string
    /** Live address of the site, no trailing slash. */
    url: string
    siteName: string
    locale: string
    ogImage: { path: string; width: number; height: number; alt: string }
  }
  event: {
    name: string
    tagline: string
    startsAt: string
    endsAt: string
    venue: string
    /** The exact place on campus. */
    spot: string
    city: string
    mapsUrl: string
  }
  /** The opening screen: hint shown while it waits for a tap. */
  intro: { hint: string }
  /** statement: the large opening line. paragraphs: the body, two or three short ones. */
  about: { statement: string; paragraphs: readonly string[] }
  /** Short lines for the moving band under the hero. */
  ticker: readonly string[]
  registration: {
    fee: number
    opensAt: string
    closesAt: string
    formUrl: string
    /** Sheet where organisers list confirmed payments. */
    confirmedListUrl: string
    confirmedNote: string
    reference: { prefix: string; exampleDigits: string; exampleSection: string }
    steps: readonly { title: string; text: string }[]
    cashNote: string
  }
  sections: readonly string[]
  wallets: readonly Wallet[]
  bank: Bank
  kit: { items: readonly KitItem[]; extras: string; lead: string }
  numbers: readonly { value: number; label: string; icon: StatIcon }[]
  /** highlight: one item shown large on the card. */
  included: readonly { title: string; highlight?: string; items: readonly string[] }[]
  schedule: {
    calendar: { title: string; location: string; details: string }
    items: readonly { time: string; title: string; detail?: string }[]
  }
  buses: { note: string; updatesUrl: string; toCampus: readonly BusRoute[]; fromCampus: readonly BusRoute[] }
  /** One group photo per section. note: small label on the photo, e.g. "Sample image". */
  sectionPhotos: { lead: string; items: readonly { sections: readonly string[]; image: Image; note?: string }[] }
  gallery: { lead: string; banners: readonly Image[]; posters: readonly Image[] }
  committee: { lead: string; teams: readonly { name: string; members: readonly Member[] }[] }
  crs: readonly { section: string; name: string; phone: string }[]
  socials: readonly Link[]
  share: string
  /** The photo card page. badge: the round sticker on the photo; big is the large word ({days} is the day count). */
  card: {
    title: string
    lead: string
    privacy: string
    phases: Record<CardPhase, { badge: CardBadge; line: string }>
  }
  /** The section CR page. It lists personal phone numbers, so it is noindex and kept out of the sitemap. */
  crPage: { title: string; lead: string }
  faq: readonly { question: string; answer: string; link?: Link }[]
  /** Footer sign-off line, above the university logo. */
  department: string
  copyright: string
  credits: { title: string; people: { name: string; url: string }[] }
  /** campus.sizes: the sizes attribute for the hero drawing. logo: the logo's own colours on a transparent background; logoWhite: the same in white. muLogo: the English university logo, reversed for the night footer. campusNegative: the drawing as white lines. */
  images: {
    logo: Image
    logoWhite: Image
    muLogo: Image
    campus: Image & { sizes: string }
    campusNegative: Image
    campusBuilding: Image
    sticker: Image
    /** The Batch 57 collage: the Photography card and the stand-in for sections without a photo. */
    collage: Image
  }
}
