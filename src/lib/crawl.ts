// Build-time content for crawlers and AI tools (search, answer engines), all from site.ts.
// Used by vite.config.ts only; the app never imports it.
import { site } from '../data/site.ts'
import type { BusRoute } from '../data/types.ts'
import { formatDate, formatDeadline, formatFee, formatTime } from './format.ts'
import { isPlaceholder } from './placeholder.ts'

const { meta, event, registration, schedule, buses, kit, included, faq } = site
const home = `${meta.url}/`

/** Drops the ** highlight marks used by Rich.tsx. */
const plain = (text: string) => text.replaceAll('**', '')
const esc = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const link = (url: string, label: string) => `<a href="${esc(url)}">${esc(label)}</a>`
const usable = (url: string) => !isPlaceholder(url)
// Readable on the night page background, for the few visitors without JavaScript.
const heading = { h1: 'font-size:1.6rem;font-weight:800', h2: 'font-size:1.2rem;font-weight:700;margin-top:1.25rem', h3: 'font-weight:700;margin-top:0.75rem' }
const card = (html: string) =>
  `<div style="max-width:40rem;margin:1.5rem auto;padding:1.5rem;border-radius:1rem;background:#F6F3EC;color:#16164A;line-height:1.55">${html.replace(
    /<(h[123])>/g,
    (_, tag: keyof typeof heading) => `<${tag} style="${heading[tag]}">`,
  )}</div>`

const when = `${formatDate(event.startsAt, { weekday: true })}, ${formatTime(event.startsAt)} to ${formatTime(event.endsAt)}`
const where = `${event.spot}, ${event.venue}, ${event.city}`
const deadline = `${formatDeadline(registration.closesAt)} (Bangladesh time)`
// No driver names or numbers here: personal phone numbers stay out of crawler text.
const route = (r: BusRoute) => `${r.name}${r.riders ? ` (${r.riders})` : ''}, ${r.time}: ${r.stops.join(', ')}`
const faqAnswer = (item: (typeof faq)[number]) => plain(item.answer) + (item.link && usable(item.link.url) ? ` ${item.link.label}: ${item.link.url}` : '')

/** The page's facts as plain HTML inside <noscript>, for crawlers and visitors without JavaScript. */
export function homeFallback() {
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
  return card([
    `<h1>${esc(`${event.name}, ${event.tagline}`)}</h1>`,
    `<p>${esc(meta.description)}</p>`,
    `<h2>When and where</h2><p>${esc(when)}. ${esc(where)}. ${link(event.mapsUrl, 'Open in Google Maps')}</p>`,
    `<h2>About</h2>${site.about.paragraphs.map((p) => `<p>${esc(plain(p))}</p>`).join('')}`,
    `<h2>How to register</h2><p>Fee: ${esc(formatFee(registration.fee))}. Pay by ${esc(deadline)}.</p>`,
    `<ol>${registration.steps.map((s) => `<li>${esc(`${s.title}. ${plain(s.text)}`)}</li>`).join('')}</ol>`,
    usable(registration.formUrl) ? `<p>${link(registration.formUrl, 'Open the registration form')}. Payment numbers are in the Register section of ${link(`${home}#register`, 'the site')}.</p>` : '',
    `<h2>What is included</h2>${list([...kit.items.map((k) => k.name), kit.extras, ...included.flatMap((g) => [...('highlight' in g && g.highlight ? [g.highlight] : []), ...g.items])])}`,
    `<h2>Schedule</h2>${list(schedule.items.map((i) => `${i.time}: ${i.title}${'detail' in i && i.detail ? ` (${i.detail})` : ''}`))}`,
    `<h2>University buses</h2><p>${esc(plain(buses.note))}</p><h3>To campus</h3>${list(buses.toCampus.map(route))}<h3>Return</h3>${list(buses.fromCampus.map(route))}`,
    `<h2>Questions</h2><dl>${faq.map((f) => `<dt>${esc(f.question)}</dt><dd>${esc(faqAnswer(f))}</dd>`).join('')}</dl>`,
    `<h2>Updates</h2><p>${site.socials.map((s) => link(s.url, s.label)).join(' ')}</p>`,
    '<p>Turn on JavaScript to see the full page.</p>',
  ].join(''))
}

/** The photo card page in plain HTML, for crawlers and visitors without JavaScript. */
export const cardFallback = () =>
  card(`<h1>${esc(site.card.title)}</h1><p>${esc(site.card.lead)}</p><p>${esc(site.card.privacy)}</p><p>Turn on JavaScript to make your card. ${link(home, `${event.name}, ${event.tagline}`)}</p>`)

/** The CR page in plain HTML. No names or phone numbers: the page is noindex. */
export const crFallback = () =>
  card(`<h1>${esc(site.crPage.title)}</h1><p>${esc(site.crPage.lead)}</p><p>Turn on JavaScript to see the contacts. ${link(home, `${event.name}, ${event.tagline}`)}</p>`)

/** schema.org JSON-LD for the home page: the site (its name in Google), the event and the FAQ. */
export function homeData(image: string) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: meta.siteName, alternateName: event.tagline, url: home, inLanguage: 'en' },
      {
        '@type': 'Event',
        name: `${event.name}, ${event.tagline}`,
        description: meta.description,
        url: home,
        image: [image],
        startDate: event.startsAt,
        endDate: event.endsAt,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: `${event.spot}, ${event.venue}`,
          address: { '@type': 'PostalAddress', addressLocality: event.city, addressCountry: 'BD' },
        },
        organizer: { '@type': 'Organization', name: 'CSE Batch 57, Metropolitan University', url: home },
        offers: {
          '@type': 'Offer',
          price: registration.fee,
          priceCurrency: 'BDT',
          url: `${home}#register`,
          validFrom: registration.opensAt,
          validThrough: registration.closesAt,
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: faqAnswer(f) } })),
      },
    ],
  }
  // "<" escaped so no string can close the script tag.
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

/** /llms.txt (llmstxt.org): a short Markdown summary for AI tools. */
export function llmsTxt() {
  const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n')
  return `# ${event.name}, ${event.tagline}

> ${meta.description}

${site.about.paragraphs.map(plain).join('\n\n')}

## Key facts

${bullets([
    `When: ${when} (Bangladesh time).`,
    `Where: ${where}.`,
    `Who registers: CSE Batch 57 students, Sections ${site.sections[0]} to ${site.sections.at(-1)}. Guests do not register.`,
    `Fee: ${formatFee(registration.fee)}. Pay by ${deadline}.`,
    `How to register: ${registration.steps.map((s) => plain(s.text)).join(' ')}`,
    `Included: ${[...kit.items.map((k) => k.name), kit.extras, ...included.flatMap((g) => [...('highlight' in g && g.highlight ? [g.highlight] : []), ...g.items])].join('; ')}.`,
  ])}

## Schedule

${bullets(schedule.items.map((i) => `${i.time}: ${i.title}`))}

## University buses (${plain(buses.note)})

${bullets([...buses.toCampus.map((r) => `To campus, ${route(r)}`), ...buses.fromCampus.map((r) => `Return, ${route(r)}`)])}

## Questions

${faq.map((f) => `### ${f.question}\n\n${faqAnswer(f)}`).join('\n\n')}

## Links

${bullets([
    `[The Last Commit](${home}): the programme, fee, payment, schedule, buses and FAQ`,
    `[Photo card](${meta.url}/card/): make a shareable "I'm going" card; the photo stays on the phone`,
    ...(usable(registration.formUrl) ? [`[Registration form](${registration.formUrl}): submit the payment details`] : []),
    ...site.socials.map((s) => `[${s.label}](${s.url}): official updates`),
  ])}
`
}
