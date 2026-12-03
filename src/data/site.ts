// All editable content for the site lives in this file.
// Values written as {Like this} are placeholders. Replace the whole string, braces included.
import type { Image, Member, Site } from './types.ts'
import { formatDate, formatDeadline, formatFee, formatTime } from '../lib/format.ts'

// Key facts. Dates are Bangladesh time (+06:00).
const startsAt = '2027-01-09T11:00:00+06:00'
const endsAt = '2027-01-09T19:30:00+06:00'
const opensAt = '2026-11-21T00:00:00+06:00'
// Registration closes after this moment. Change it to extend or close registration.
const closesAt = '2026-12-15T23:59:59+06:00'
const fee = 1750
const formUrl = 'https://forms.gle/USXEQChahqJgLHnk7'
// Organisers add each participant here once their payment is confirmed.
const confirmedListUrl = 'https://docs.google.com/spreadsheets/d/1JZQJwH_5_n22PXvIz6FemRFkfUT029oMMt7F2WEgXXE/edit?usp=sharing'
const confirmedNote = 'Your details appear in the confirmed list after the organisers confirm your payment.'
const facebookPage = 'https://www.facebook.com/mucse57'
const spot = 'Front area of the Academic Building and Extension Room-1'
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
const member = (name: string, section: string, phone?: string): Member => ({ name, section: `57${section}`, phone })

export const site = {
  meta: {
    title: 'The Last Commit | CSE 57 Farewell',
    description: `The farewell programme of CSE Batch 57, Metropolitan University, Sylhet. ${formatDate(startsAt)} on campus. Fee, payment and registration details.`,
    url: 'https://lastcommit.netlify.app',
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
    spot,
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
    confirmedListUrl,
    confirmedNote,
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
    { value: (Date.parse(endsAt) - Date.parse(startsAt)) / 3_600_000, label: 'Hours', note: `${formatTime(startsAt)} to ${formatTime(endsAt)}` },
    { value: fee, label: 'BDT fee', note: 'Kit, food, photos and transport' },
  ],

  included: [
    { title: 'Food', highlight: 'A special 5-pound farewell cake', items: ['Lunch', 'Snacks and refreshments'] },
    { title: 'Celebration', items: ['Cultural programme and special performances', 'Full event decoration'] },
    { title: 'Photography', items: ['Individual photos', 'Batch-wise photos', 'Full batch group photos'] },
    { title: 'Transport', items: ['Dedicated university buses for participants'] },
  ],

  // Final programme plan from the organisers.
  schedule: {
    items: [
      { time: '11:00 AM', title: 'Reporting and arrival' },
      { time: '11:20 AM', title: 'Farewell kit distribution' },
      { time: '12:00 PM', title: 'Sign-out segment' },
      { time: '1:30 PM', title: 'Prayer break' },
      { time: '2:00 PM', title: 'Lunch and food distribution' },
      { time: '3:00 PM', title: 'Formal segment', detail: 'Welcome, speeches and addresses by teachers and the administration' },
      { time: '4:00 PM', title: 'Photo session', detail: 'Individual, batch-wise and full batch group photos' },
      { time: '5:00 PM', title: 'First university bus leaves' },
      { time: '5:30 PM', title: 'Cultural segment', detail: 'Performances by Batch 57 students and the CSE Society cultural team' },
      { time: '7:30 PM', title: 'Closing' },
    ],
  },

  // Proposed transport plan. Stop names follow the organisers' document.
  buses: {
    note: 'These routes are proposed. Stops and times may change.',
    updatesUrl: facebookPage,
    toCampus: [
      { name: 'Bus 01', time: '10:20 AM', stops: ['Temukhi', 'Madina Market', 'Amberkhana', 'Shahidghah', 'Tilagor', 'Campus'] },
      { name: 'Bus 02', time: '10:20 AM', stops: ['Humayun Rashid Chattar', 'Uposhohor', 'Niorpool', 'Shibganj', 'Tilagor', 'Campus'] },
      { name: 'Bus 03', time: '10:20 AM', stops: ['Kazir Bazar', 'Rikabibazar', 'Chouhatta', 'Niorpool', 'Shibganj', 'Tilagor', 'Campus'] },
      { name: 'Bus 04', time: '2:00 PM', stops: ['Pathantula', 'Rikabibazar', 'Chouhatta', 'Niorpool', 'Shahidghah', 'Tilagor', 'Campus'] },
    ],
    fromCampus: [
      { name: 'Bus 01', time: '5:00 PM', stops: ['Campus', 'Tilagor', 'Shahidghah', 'Niorpool', 'Chouhatta', 'Rikabibazar', 'Subidbazar', 'Pathantula', 'Madina Market'] },
      { name: 'Bus 02', time: '7:45 PM', stops: ['Campus', 'Tilagor', 'Shahidghah', 'Amberkhana', 'Subidbazar', 'Pathantula', 'Madina Market', 'Temukhi'] },
      { name: 'Bus 03', time: '7:45 PM', stops: ['Campus', 'Tilagor', 'Shibganj', 'Niorpool', 'Uposhohor', 'Humayun Rashid Chattar'] },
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

  // From the organisers' committee list. The owner confirmed these phone numbers are public.
  committee: {
    lead: 'Batch 57 students organise the programme. These are the coordinators of each team.',
    teams: [
      { name: 'Treasurer', members: [member('Ahmed', 'E', '01314728637'), member('Subroto Chanda Shuvo', 'E', '01312672210')] },
      {
        name: 'Registration',
        members: [
          member('Md. Tahmid Ahmed Habib', 'D', '01784662469'),
          member('Mostafizur Rahman', 'C', '01774500252'),
          member('Sudipto Dey Himel', 'F', '01304823505'),
          member('Aninda Paul Joy', 'B', '01795924826'),
          member('Shabbir Rahman', 'B', '01782469481'),
        ],
      },
      {
        name: 'Programme',
        members: [member('Mahinur Rahman Pamel', 'D', '01728641748'), member('Fatema Zinnah Orpa', 'B', '01327057750'), member('Asad Rahman', 'A', '01911956501')],
      },
      {
        name: 'Cultural',
        members: [
          member('Ihfaz Ahmed', 'A', '01776494264'),
          member('Priom Chowdhury', 'E', '01795165023'),
          member('Sajib Purno', 'E', '01306909153'),
          member('Rajarshi Das Rachi', 'F', '01312512277'),
        ],
      },
      { name: 'Media and documentation', members: [member('Junak', 'C', '01765216832'), member('Sajib Purno', 'E', '01306909153')] },
      {
        name: 'Stage and decoration',
        members: [member('Junak', 'C', '01765216832'), member('Joynal Abedin Qureshi', 'E', '01772280698'), member('Asad Rahman', 'A', '01911956501')],
      },
      {
        name: 'Food and hospitality',
        members: [member('Tahria Jannath Chowdhury', 'F', '01301733145'), member('Abu Sufian', 'E', '01741197388'), member('Jahid Hasan', 'C', '01779481868')],
      },
      {
        name: 'Kit arrangement',
        members: [member('Tahria Jannath Chowdhury', 'F', '01301733145'), member('Sarwar Ahmed Emran', 'E', '01936931401'), member('Sajib Purno', 'E', '01306909153')],
      },
      {
        name: 'Discipline and management',
        members: [member('Md. Tanimur Rahman Mishkat', 'F', '01748022270'), member('Abdur Razzak', 'F', '01309621207'), member('Md. Tahmid Ahmed Habib', 'D', '01784662469')],
      },
      // The list gives Shifat two different numbers. Waiting on the right one (see HANDOVER).
      { name: 'Transport and logistics', members: [member('Shifat Md. Muhtamim Rahman', 'D', '{phone}')] },
      {
        name: 'Invitation and guest management',
        members: [member('Khubayeb Ahmed Sahil', 'C', '01689857910'), member('Shifat Md. Muhtamim Rahman', 'D', '{phone}')],
      },
      { name: 'Design', members: [member('Tanoy Acharjee', 'C', '01788715732')] },
    ],
  },

  // Section CRs take cash payments. All are committee members; one CR serves both F and G.
  crs: [
    { section: 'A', name: 'Ihfaz Ahmed', phone: '01776494264' },
    { section: 'B', name: 'Aninda Paul Joy', phone: '01795924826' },
    { section: 'C', name: 'Mostafizur Rahman', phone: '01774500252' },
    { section: 'D', name: 'Mahinur Rahman Pamel', phone: '01728641748' },
    { section: 'E', name: 'Ahmed', phone: '01314728637' },
    { section: 'F', name: 'Md. Tanimur Rahman Mishkat', phone: '01748022270' },
    { section: 'G', name: 'Md. Tanimur Rahman Mishkat', phone: '01748022270' },
  ],

  socials: [
    { label: 'Facebook page', url: facebookPage },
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
    {
      question: 'How will I know my registration is confirmed?',
      answer: confirmedNote,
      link: { label: 'Open the confirmed list', url: confirmedListUrl },
    },
    {
      question: 'When and where is the programme?',
      answer: `${formatDate(startsAt)}, ${formatTime(startsAt)} to ${formatTime(endsAt)}, on the Metropolitan University campus. Place: ${spot}.`,
    },
    {
      question: 'Is there transport?',
      answer: 'Yes. University buses run to campus and back. See the proposed routes and times under Getting there.',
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
