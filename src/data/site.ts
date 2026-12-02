// All editable content for the site lives in this file.
// Values written as {Like this} are placeholders. Replace the whole string, braces included.
import type { Image, Site } from './types.ts'
import { formatDate, formatDeadline, formatFee, formatTime } from '../lib/format.ts'

// Key facts. Dates are Bangladesh time (+06:00).
const startsAt = '2027-01-09T12:00:00+06:00'
const endsAt = '2027-01-09T20:00:00+06:00'
const opensAt = '2026-11-21T00:00:00+06:00'
// Registration closes after this moment. Change it to extend or close registration.
const closesAt = '2026-12-15T23:59:59+06:00'
const fee = 1750
const formUrl = 'https://forms.gle/USXEQChahqJgLHnk7'
const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
// Payment reference for bKash and Nagad: prefix + last 3 ID digits + section.
const reference = { prefix: 'farewell', exampleDigits: '190', exampleSection: 'E' }

const sectionRange = `${sections[0]} to ${sections.at(-1)}`
const exampleReference = `${reference.prefix}${reference.exampleDigits}${reference.exampleSection}`

const img = (name: string, widths: number[], width: number, height: number, alt: string): Image => ({
  src: `/images/${name}`,
  widths,
  width,
  height,
  alt,
})
const poster = (n: number, alt: string, square = false) => img(`poster-${n}`, [600], 600, square ? 600 : 800, alt)

export const site = {
  meta: {
    title: 'The Last Commit | CSE 57 Farewell',
    description: `The farewell programme of CSE Batch 57, Metropolitan University, Sylhet. ${formatDate(startsAt)} on campus. Fee, payment and registration details.`,
    url: 'https://the-last-commit-cse57.netlify.app',
    siteName: 'The Last Commit',
    locale: 'en_GB',
    ogImage: {
      path: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Farewell Party, The Last Commit, CSE 57, with the campus building and a university bus.',
    },
  },

  event: {
    name: 'The Last Commit',
    tagline: 'CSE 57 Farewell Programme',
    commitLine: 'git commit -m "farewell, batch 57"',
    startsAt,
    endsAt,
    venue: 'Metropolitan University campus',
    city: 'Sylhet',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Metropolitan+University+Sylhet',
  },

  // A quick introduction for anyone new to the event.
  about: {
    statement: [
      'The Last Commit is the farewell party of CSE Batch 57 at Metropolitan University, Sylhet.',
      `Every graduating student of Sections ${sectionRange} can join.`,
      `It takes place on ${formatDate(startsAt, { weekday: true })}, from ${formatTime(startsAt)} to ${formatTime(endsAt)}, on the university campus.`,
    ],
    facts: [
      { label: 'Who', value: `All graduating students of CSE Batch 57, Sections ${sectionRange}` },
      { label: 'When', value: `${formatDate(startsAt, { weekday: true })}, ${formatTime(startsAt)} to ${formatTime(endsAt)}` },
      { label: 'Where', value: 'Metropolitan University campus, Sylhet' },
      { label: 'Register by', value: formatDeadline(closesAt) },
    ],
  },

  registration: {
    fee,
    opensAt,
    closesAt,
    formUrl,
    reference,
    steps: [
      { title: 'Pay the fee', text: `Send ${formatFee(fee)} by bKash, Nagad, bank transfer, or in cash to your section CR.` },
      {
        title: 'Write your reference',
        text: `For bKash and Nagad, write ${reference.prefix} + the last 3 digits of your ID + your section.`,
      },
      { title: 'Submit the form', text: 'Fill in the Google Form with your transaction details before the deadline.' },
    ],
    cashNote: 'Pay cash to your section CR.',
  },

  sections,

  wallets: [
    { provider: 'bKash', accountType: 'Personal', number: '01314728637', holder: 'Ahmed, 57E' },
    { provider: 'Nagad', accountType: 'Personal', number: '01312672210', holder: 'Subroto, 57E' },
  ],

  bank: {
    bank: 'Islami Bank Bangladesh PLC',
    accountTitle: 'AHMED',
    accountNumber: '20507776702282770',
    branch: 'Agent Banking',
    routingNumber: '125270607',
  },

  kit: {
    items: [
      { name: 'Custom T-shirt, for signing', image: img('kit-tshirt', [700, 1400], 1400, 743, 'White CSE 57 T-shirt, front and back, with the logo and campus print.') },
      { name: 'Water bottle', image: img('kit-bottle', [400, 800], 800, 1000, 'White water bottle with the CSE 57 logo.') },
      { name: 'Keychain', image: img('kit-keychain', [400, 800], 800, 1000, 'Round keychain with the CSE 57 logo.') },
      { name: 'Photo frame', image: img('kit-frame', [400, 800], 800, 1000, 'Photo frame with the CSE 57 logo inside.'), note: 'Sample image' },
    ],
    extras: 'Chocolates and other souvenirs',
    lead: 'Every registration comes with this farewell kit, plus chocolates and other souvenirs.',
  },

  numbers: [
    { value: 57, label: 'Batch', note: 'CSE, Metropolitan University' },
    { value: sections.length, label: 'Sections', note: `${sectionRange}` },
    { value: Math.round((Date.parse(endsAt) - Date.parse(startsAt)) / 3_600_000), label: 'Hours', note: `${formatTime(startsAt)} to ${formatTime(endsAt)}` },
    { value: fee, label: 'BDT fee', note: 'Kit, food, photos and transport' },
  ],

  included: [
    { title: 'Food', highlight: 'A special 5-pound farewell cake', items: ['Lunch', 'Snacks and refreshments'] },
    { title: 'Celebration', items: ['Cultural programme and special performances', 'Full event decoration'] },
    { title: 'Photography', items: ['Individual photos', 'Batch-wise photos', 'Full batch group photos'] },
    { title: 'Transport', items: ['Dedicated university buses for participants'] },
  ],

  // Draft. Replace with the real plan.
  schedule: {
    note: 'This is a draft. Times will change.',
    items: [
      { time: '12:00 PM', title: 'Arrival and welcome' },
      { time: '12:30 PM', title: 'Opening' },
      { time: '1:30 PM', title: 'Lunch' },
      { time: '2:30 PM', title: 'Photo session' },
      { time: '4:00 PM', title: 'Cultural programme' },
      { time: '6:30 PM', title: 'Snacks and cake cutting' },
      { time: '7:30 PM', title: 'Group photo and goodbye' },
    ],
  },

  buses: {
    note: 'Pickup times will be added later.',
    stops: [
      { name: 'Humayun Roshid Chottor', time: '{time}' },
      { name: 'Tilagor', time: '{time}' },
      { name: 'Noyashorok', time: '{time}' },
      { name: 'Rikabi Bazar', time: '{time}' },
      { name: 'Subhanigat', time: '{time}' },
      { name: 'Madina Market', time: '{time}' },
    ],
  },

  gallery: {
    lead: 'Posters from the farewell campaign.',
    banners: [
      img('banner-2', [800, 1600], 1600, 600, 'Banner: Farewell Party, The Last Commit, 2022-26, CSE 57, with the campus and a university bus.'),
      img('banner-15', [800, 1600], 1600, 600, 'Banner: Farewell Party 2027, CSE 57, with the campus and a university bus.'),
    ],
    posters: [
      poster(3, 'Sticker: Farewell Party, The Last Commit, 2022-26, Metropolitan University CSE 57.', true),
      poster(8, 'Poster: Farewell Party, The Last Commit, coming soon.'),
      poster(19, 'Poster: Farewell Party, coming soon.'),
      poster(14, 'Poster: Farewell Party, The Last Commit, 9 January.'),
      poster(10, 'Poster: Attention please. Registration going on. Join us.'),
      poster(12, 'Poster: two warning signs. Farewell mode on. Mental health off.'),
      poster(13, 'Poster: farewell sign, time to move on.'),
      poster(5, 'Poster: a note to self that says do not quit.'),
      poster(6, 'Poster in Bangla: breaking news, the whole of Batch 57 is waiting for news about the farewell.'),
      poster(11, 'Poster: stage curtains opening on the farewell poster and the campus.'),
      poster(16, 'Poster: Farewell Party 2027 with the CSE 57 logo, campus and bus.', true),
      poster(18, 'Sticker: Farewell Party 2027, Metropolitan University CSE 57.', true),
      poster(17, 'The CSE 57 logo with the campus building and a university bus.', true),
      poster(20, 'Poster: Farewell Party in green, with the CSE 57 logo, campus and bus.'),
    ],
  },

  committee: [
    { name: '{Name}', role: '{Role}' },
    { name: '{Name}', role: '{Role}' },
    { name: '{Name}', role: '{Role}' },
    { name: '{Name}', role: '{Role}' },
  ],

  // Section CRs take cash payments.
  crs: sections.map((section) => ({
    section,
    name: '{CR name}',
    phone: '{CR phone}',
  })),

  socials: [
    { label: 'Facebook page', url: '{Facebook page link}' },
    { label: 'Facebook group', url: '{Facebook group link}' },
  ],

  faq: [
    { question: 'Who can join?', answer: `Graduating students of CSE Batch 57, Sections ${sectionRange}.` },
    { question: 'How much is the registration fee?', answer: `${formatFee(fee)}.` },
    { question: 'What is the last date to pay?', answer: `${formatDeadline(closesAt)}, Bangladesh time.` },
    { question: 'How can I pay?', answer: 'By bKash, Nagad, bank transfer, or in cash through your section CR.' },
    {
      question: 'What do I write as the payment reference?',
      answer: `For bKash and Nagad, write ${reference.prefix}, then the last 3 digits of your ID, then your section. Example: ${exampleReference}.`,
    },
    { question: 'What do I do after I pay?', answer: 'Submit your transaction details in the Google Form before the deadline.' },
    { question: 'How will I know my registration is confirmed?', answer: '{answer}' },
    {
      question: 'When and where is the programme?',
      answer: `${formatDate(startsAt)}, ${formatTime(startsAt)} to ${formatTime(endsAt)}, at the Metropolitan University campus.`,
    },
    {
      question: 'Is there transport?',
      answer: 'Yes. Dedicated university buses run for participants. See the pickup points under Getting there.',
    },
  ],

  credit: 'Built by CSE 57',

  images: {
    logo: img('logo', [320, 640], 640, 143, 'CSE 57, Metropolitan University'),
    campus: {
      ...img('campus', [1280, 2560], 2560, 814, 'Drawing of the Metropolitan University building with a university bus in front.'),
      sizes: '(min-width: 76rem) 70rem, 100vw',
    },
    bus: img('bus', [640, 1280], 1280, 471, 'Drawing of a Metropolitan University bus.'),
    sticker: img('sticker', [360, 720], 720, 635, 'Farewell Party sticker: The Last Commit, 2022-26, Metropolitan University CSE 57.'),
  },
} satisfies Site
