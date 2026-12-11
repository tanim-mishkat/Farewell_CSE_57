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
const confirmedNote = 'Your details appear in the confirmed list **after the organisers confirm your payment**.'
// Students who want to perform write their name and section under a segment in this sheet.
const culturalSheetUrl = 'https://docs.google.com/spreadsheets/d/1fFAFkCmay6Z7qENjLWFDFas41peNTdAoKKC_LmzwT1I/edit?usp=sharing'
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
const poster = (name: string, alt: string, square = false) => img(name, [600], 600, square ? 600 : 800, alt)
const member = (name: string, section: string, photo?: Image): Member => ({ name, section: `57${section}`, ...(photo && { photo }) })
// Stand-in for each section until its real group photo arrives.
const collage = img('batch-57-collage', [800, 1200, 1600, 2400], 2400, 1600, 'Collage of portrait photos of CSE Batch 57 students.')
// Real group photos. Sections A and B share one photo, as do F and G.
const sectionAB = img('section-ab', [898], 898, 473, 'Group photo of CSE 57 Sections A and B on campus.')
const sectionFG = img('section-fg', [800, 1200, 1600, 2400], 2400, 1600, 'CSE 57 Sections F and G, Metropolitan University, Sylhet: two group photos and portraits of the students.')
const sectionPhotoFiles: Partial<Record<string, Image>> = {
  A: sectionAB,
  B: sectionAB,
  C: img('section-c', [800, 1200, 1600, 2137], 2137, 1220, 'Group photo of CSE 57 Section C on campus.'),
  D: img('section-d', [800, 1200, 1600, 2400], 2400, 1600, 'Group photo of CSE 57 Section D on campus, in front of a brick wall.'),
  E: img('section-e', [800, 1200, 1600, 2400], 2400, 1697, 'CSE 57 Section E (2022 to 2026), Department of CSE, Metropolitan University: a collage of the students.'),
  F: sectionFG,
  G: sectionFG,
}

export const site = {
  meta: {
    title: 'The Last Commit | CSE 57 Farewell',
    description: `The farewell programme of CSE Batch 57, Metropolitan University, Sylhet. ${formatDate(startsAt)} on campus. Fee, payment and registration details.`,
    url: 'https://mucse57.com',
    siteName: 'The Last Commit',
    locale: 'en_GB',
    ogImage: {
      path: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'The Last Commit, Farewell Party 2022-26, CSE 57, with the campus building and a university bus.',
    },
  },

  event: {
    name: 'The Last Commit',
    tagline: 'CSE 57 Farewell Programme',
    startsAt,
    endsAt,
    venue: 'Metropolitan University campus',
    spot,
    city: 'Sylhet',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Metropolitan+University+Sylhet',
  },

  intro: { hint: 'Tap to open' },

  // Who it is for and why it matters. Date, place and fee have their own sections.
  about: {
    statement: 'Years of classes, labs, late nights and friendships come down to one last day together.',
    paragraphs: [
      `The Last Commit is the farewell of **CSE Batch 57, Sections ${sectionRange}**, at Metropolitan University, Sylhet. Teachers share their words. Friends share a meal and sign each other's T-shirts. The day ends with photos and performances to remember.`,
      '**Everyone is invited.** Teachers, officials, seniors, juniors and friends from every department, come and give Batch 57 a big goodbye. Only Batch 57 students register and pay. Everyone else, **no form, no fee, just come**.',
    ],
  },

  ticker: ['The Last Commit', 'CSE Batch 57', `Sections ${sectionRange}`, 'Everyone is welcome', 'Metropolitan University, Sylhet', `Farewell ${startsAt.slice(0, 4)}`],

  registration: {
    fee,
    opensAt,
    closesAt,
    formUrl,
    confirmedListUrl,
    confirmedNote,
    reference,
    steps: [
      { title: 'Pay the fee', text: `Send **${formatFee(fee)}** by bKash, Nagad, bank transfer, or in cash to your section CR.` },
      {
        title: 'Write your reference',
        text: `For bKash and Nagad, write **${reference.prefix} + the last 3 digits of your ID + your section**.`,
      },
      { title: 'Submit the form', text: 'Fill in the Google Form with your transaction details **before the deadline**.' },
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
      { name: 'Custom T-shirt, for signing', image: img('kit-tshirt-the-last-commit', [700, 960], 960, 509, 'White T-shirt, front and back: the CSE 57 logo on the front, The Last Commit print on the back.') },
      { name: 'Water bottle', image: img('kit-bottle-the-last-commit', [400, 520], 520, 650, 'White water bottle, two sides: the CSE 57 logo and The Last Commit logo.') },
      { name: 'Keychain', image: img('kit-keychain-the-last-commit', [400, 520], 520, 650, 'Round keychain, two sides: the CSE 57 logo and The Last Commit logo.') },
      { name: 'Photo frame', image: img('kit-photo-frame', [400, 800], 800, 1000, 'Photo frame holding a Batch 57 group photo.'), note: 'Sample image' },
    ],
    extras: 'Chocolates and other souvenirs',
    lead: 'Every registration comes with this farewell kit, plus chocolates and other souvenirs.',
  },

  numbers: [
    { value: 57, label: 'CSE batch', icon: 'batch' },
    { value: sections.length, label: 'Sections', icon: 'sections' },
    { value: (Date.parse(endsAt) - Date.parse(startsAt)) / 3_600_000, label: 'Hours', icon: 'hours' },
    { value: fee, label: 'BDT fee', icon: 'fee' },
  ],

  included: [
    { title: 'Food', highlight: 'A special 5-pound farewell cake', items: ['Lunch', 'Snacks and refreshments'] },
    { title: 'Celebration', items: ['Cultural programme and special performances', 'Full event decoration'] },
    { title: 'Photography', items: ['Individual photos', 'Batch-wise photos', 'Full batch group photos'] },
    { title: 'Transport', items: ['Dedicated university buses for participants'] },
  ],

  // Final programme plan from the organisers.
  schedule: {
    // Add to calendar: one entry for the whole day, with a reminder the day before.
    calendar: {
      title: 'The Last Commit, CSE 57 Farewell Programme',
      location: `${spot}, Metropolitan University campus, Sylhet`,
      details: 'Farewell programme of CSE Batch 57, Metropolitan University. Plan, buses and FAQ:',
    },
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
    note: 'These routes are **proposed**. Stops and times may change.',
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

  sectionPhotos: {
    lead: 'Group photos of each section of Batch 57.',
    // Sections that share one photo share one tab.
    items: sections.reduce<{ sections: string[]; image: Image; note?: string }[]>((items, section) => {
      const image = sectionPhotoFiles[section]
      const last = items.at(-1)
      if (image && last?.image === image) last.sections.push(section)
      else items.push(image ? { sections: [section], image } : { sections: [section], image: collage, note: 'Sample image' })
      return items
    }, []),
  },

  gallery: {
    lead: 'Posters from the farewell campaign.',
    banners: [
      img('banner-the-last-commit-2022-26', [800, 1280], 1280, 480, 'Banner: The Last Commit, Farewell Party 2022-26, CSE 57, with the campus and a university bus.'),
      img('banner-farewell-party-2027', [800, 1600], 1600, 600, 'Banner: Farewell Party 2027, CSE 57, with the campus and a university bus.'),
    ],
    posters: [
      poster('poster-the-last-commit-2022-26', 'Sticker: The Last Commit, Farewell Party 2022-26, Metropolitan University CSE 57.', true),
      poster('poster-the-last-commit-coming-soon', 'Poster: The Last Commit, Farewell Party 2022-26, coming soon.'),
      poster('poster-the-last-commit-register-now', 'Poster: The Last Commit, Farewell Party 2022-26. Register now.'),
      poster('poster-coming-soon-ribbon', 'Poster: Farewell Party, coming soon.'),
      poster('poster-the-last-commit-9-january', 'Poster: The Last Commit, Farewell Party 2022-26, 9 January.'),
      poster('poster-registration-going-on', 'Poster: Attention please. Registration going on. Join us.'),
      poster('poster-warning-signs', 'Poster: two warning signs. Farewell mode on. Mental health off.'),
      poster('poster-time-to-move-on', 'Poster: farewell sign, time to move on.'),
      poster('poster-note-to-self', 'Poster: a note to self that says do not quit.'),
      poster('poster-breaking-news', 'Poster in Bangla: breaking news, the whole of Batch 57 is waiting for news about the farewell.'),
      poster('poster-curtain-reveal', 'Poster: stage curtains opening on the farewell poster and the campus.'),
      poster('poster-cse57-2027-square', 'Poster: Farewell Party 2027 with the CSE 57 logo, campus and bus.', true),
      poster('poster-farewell-party-2027-square', 'Sticker: Farewell Party 2027, Metropolitan University CSE 57.', true),
      poster('poster-cse57-campus-square', 'The CSE 57 logo with the campus building and a university bus.', true),
      poster('poster-farewell-party-green', 'Poster: Farewell Party in green, with the CSE 57 logo, campus and bus.'),
    ],
  },

  // From the organisers' committee list. Names and sections only; phone numbers are for section CRs.
  committee: {
    lead: 'Coordinators of each team, all from Batch 57.',
    teams: [
      { name: 'Treasurer', members: [member('Ahmed', 'E'), member('Subroto Chanda Shuvo', 'E')] },
      {
        name: 'Registration',
        members: [
          member('Md. Tahmid Ahmed Habib', 'D'),
          member('Mostafizur Rahman', 'C'),
          member('Sudipto Dey Himel', 'F'),
          member('Aninda Paul Joy', 'B'),
          member('Shabbir Rahman', 'B'),
        ],
      },
      {
        name: 'Programme',
        members: [member('Mahinur Rahman Pamel', 'D'), member('Fatema Zinnah Orpa', 'B'), member('Asad Rahman', 'A')],
      },
      {
        name: 'Cultural',
        members: [
          member('Ihfaz Ahmed', 'A'),
          member('Priom Chowdhury', 'E'),
          member('Sajib Purno', 'E'),
          member('Rajarshi Das Rachi', 'F'),
        ],
      },
      { name: 'Media and documentation', members: [member('Junak', 'C'), member('Sajib Purno', 'E'), member('Jahid Hasan', 'C'), member('Md. Tanimur Rahman Mishkat', 'F')] },
      {
        name: 'Stage and decoration',
        members: [member('Junak', 'C'), member('Joynal Abedin Qureshi', 'E'), member('Asad Rahman', 'A')],
      },
      {
        name: 'Food and hospitality',
        members: [member('Tahria Jannath Chowdhury', 'F'), member('Abu Sufian', 'E'), member('Jahid Hasan', 'C')],
      },
      {
        name: 'Kit arrangement',
        members: [member('Tahria Jannath Chowdhury', 'F'), member('Sarwar Ahmed Emran', 'E'), member('Sajib Purno', 'E')],
      },
      {
        name: 'Discipline and management',
        members: [member('Md. Tanimur Rahman Mishkat', 'F'), member('Abdur Razzak', 'F'), member('Md. Tahmid Ahmed Habib', 'D')],
      },
      { name: 'Transport and logistics', members: [member('Shifat Md. Muhtamim Rahman', 'D')] },
      {
        name: 'Invitation and guest management',
        members: [member('Khubayeb Ahmed Sahil', 'C'), member('Shifat Md. Muhtamim Rahman', 'D')],
      },
      { name: 'Design', members: [member('Tanoy Acharjee', 'C')] },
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

  // The only official channel.
  socials: [{ label: 'Facebook page', url: facebookPage }],
  // Message for the share button in the footer. The site address is added after it.
  share: 'The Last Commit, the CSE 57 farewell programme. Plan, fee and registration:',

  // The photo card page (/card/). Its message changes by date on its own: until registration closes,
  // then a countdown, then the event day, then after the event.
  card: {
    title: 'Make your photo card',
    lead: 'Add your photo, name and section, then share the card. The card changes as the programme gets closer.',
    privacy: 'Your photo stays on your phone. Nothing is uploaded or stored.',
    phases: {
      registering: { badge: { above: "I'm", big: 'going' }, line: `Registration closes ${formatDate(closesAt, { year: false })}` },
      countdown: { badge: { big: '{days}', below: 'days to go', belowOne: 'day to go' }, line: `See you on ${formatDate(startsAt, { year: false })}` },
      today: { badge: { big: 'Today' }, line: 'See you on campus' },
      after: { badge: { above: 'I was', big: 'there' }, line: 'Thank you, CSE 57.' },
    },
  },

  // The section CR page (/cr-information/). It is the only page with CR phone numbers.
  crPage: {
    title: 'Section CR contacts',
    lead: 'Pay the fee in cash or ask a question through your section CR.',
  },

  faq: [
    {
      question: 'Who can join?',
      answer: `**Everyone from the university is welcome**: teachers, officials, seniors, juniors and students of other departments. Only CSE Batch 57 students, Sections ${sectionRange}, register and pay. Guests do not register. They just come.`,
    },
    { question: 'How much is the registration fee?', answer: `**${formatFee(fee)}**. It covers the farewell kit, food, photos and transport.` },
    { question: 'What is the last date to pay?', answer: `**${formatDeadline(closesAt)}**, Bangladesh time.` },
    { question: 'How can I pay?', answer: 'By **bKash, Nagad, bank transfer, or in cash** through your section CR.' },
    {
      question: 'What do I write as the payment reference?',
      answer: `For bKash and Nagad, write ${reference.prefix}, then the last 3 digits of your ID, then your section. Example: **${exampleReference}**.`,
    },
    { question: 'What do I do after I pay?', answer: '**Submit your transaction details** in the Google Form before the deadline.' },
    {
      question: 'How will I know my registration is confirmed?',
      answer: confirmedNote,
      link: { label: 'Open the confirmed list', url: confirmedListUrl },
    },
    { question: 'What is in the farewell kit?', answer: 'A custom T-shirt for signing, a water bottle, a keychain, a photo frame, chocolates and other souvenirs.' },
    {
      question: 'When and where is the programme?',
      answer: `**${formatDate(startsAt, { weekday: true })}, ${formatTime(startsAt)} to ${formatTime(endsAt)}**. Place: **${spot}**, Metropolitan University campus, Sylhet.`,
    },
    {
      question: 'Is there transport?',
      answer: 'Yes. University buses run to campus and back. See the proposed routes and times under Venue.',
    },
    {
      question: 'How can I perform in the cultural segment?',
      answer: 'Open the cultural sheet. Write your **name and section** under the segment you want to join.',
      link: { label: 'Open the cultural sheet', url: culturalSheetUrl },
    },
    {
      question: 'Where can I get updates?',
      answer: 'The organisers post updates on the Facebook page.',
      link: { label: 'Open the Facebook page', url: facebookPage },
    },
  ],

  department: 'Department of CSE, Metropolitan University, Sylhet',
  copyright: '© 2026 CSE Batch 57',
  // The people who designed and built the site, each linked to their Facebook profile.
  credits: {
    title: 'Designed and developed by',
    people: [
      { name: 'Tanimur Rahman Mishkat', url: 'https://www.facebook.com/share/1VjBu96pS6/' },
      { name: 'Jahid Hasan', url: 'https://www.facebook.com/jahidjubaer17/' },
      { name: 'Tanoy Acharjee', url: 'https://www.facebook.com/tanoyacharjee.dhrubo' },
    ],
  },

  images: {
    logo: img('logo-cse57', [320, 640], 640, 143, 'CSE 57, Metropolitan University'),
    logoWhite: img('logo-cse57-white', [320, 640], 640, 143, 'CSE 57, Metropolitan University'),
    // Decorative: the department line above it names the university.
    muLogo: img('mu-logo-english', [960, 1920, 2880], 2880, 422, ''),
    campus: {
      ...img('campus-drawing', [1280, 2304], 2304, 733, 'Drawing of the Metropolitan University building with a university bus in front.'),
      sizes: '(min-width: 76rem) 70rem, 100vw',
    },
    campusNegative: img('campus-drawing-negative', [1280, 2304], 2304, 733, ''),
    campusBuilding: img('campus-building', [800, 1600], 1600, 947, 'Metropolitan University campus building'),
    sticker: img('farewell-poster', [360, 720, 1080], 1080, 993, 'Farewell Party poster: The Last Commit, 2022-26, Metropolitan University CSE 57.'),
    collage,
  },
} satisfies Site
