export interface Image {
  /** Path without the "-<width>.webp" ending, e.g. "/images/kit-bottle". */
  src: string
  /** Widths that exist on disk. */
  widths: readonly number[]
  /** Size of the largest file, used to reserve space. */
  width: number
  height: number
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
    commitLine: string
    startsAt: string
    endsAt: string
    venue: string
    city: string
    mapsUrl: string
  }
  about: { statement: readonly string[]; facts: readonly { label: string; value: string }[] }
  registration: {
    fee: number
    opensAt: string
    closesAt: string
    formUrl: string
    reference: { prefix: string; exampleDigits: string; exampleSection: string }
    steps: readonly { title: string; text: string }[]
    cashNote: string
  }
  sections: readonly string[]
  wallets: readonly Wallet[]
  bank: Bank
  kit: { items: readonly KitItem[]; extras: string; lead: string }
  numbers: readonly { value: number; label: string; note: string }[]
  /** highlight: one item shown large on the card. */
  included: readonly { title: string; highlight?: string; items: readonly string[] }[]
  schedule: { note: string; items: readonly { time: string; title: string }[] }
  buses: { note: string; stops: readonly { name: string; time: string }[] }
  gallery: { lead: string; banners: readonly Image[]; posters: readonly Image[] }
  committee: readonly { name: string; role: string }[]
  crs: readonly { section: string; name: string; phone: string }[]
  socials: readonly { label: string; url: string }[]
  faq: readonly { question: string; answer: string }[]
  credit: string
  /** campus.sizes is shared by the hero image and its preload tag. */
  images: { logo: Image; campus: Image & { sizes: string }; bus: Image; sticker: Image }
}
