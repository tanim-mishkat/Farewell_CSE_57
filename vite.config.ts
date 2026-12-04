import { fileURLToPath } from 'node:url'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/data/site.ts'
import { formatDate } from './src/lib/format.ts'
import { ICS_FILE, icsFile, programme } from './src/lib/calendar.ts'

// Event details for search engines (schema.org JSON-LD), from site.ts.
function eventData(image: string) {
  const { meta, event, registration } = site
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${event.name}, ${event.tagline}`,
    description: meta.description,
    url: `${meta.url}/`,
    image: [image],
    startDate: event.startsAt,
    endDate: event.endsAt,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.venue,
      address: { '@type': 'PostalAddress', addressLocality: event.city, addressCountry: 'BD' },
    },
    organizer: { '@type': 'Organization', name: 'CSE Batch 57, Metropolitan University', url: `${meta.url}/` },
    offers: {
      '@type': 'Offer',
      price: registration.fee,
      priceCurrency: 'BDT',
      url: `${meta.url}/#register`,
      validFrom: registration.opensAt,
      validThrough: registration.closesAt,
      availability: 'https://schema.org/InStock',
    },
  }
  // "<" escaped so no string can close the script tag.
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

// The pages of the site: the programme, and the photo card maker.
const PAGES = ['/', '/card/']

// Writes title, description, link-preview tags and event data into each page's HTML from site.ts,
// and robots.txt and sitemap.xml into the build.
// Crawlers (Facebook, Google) read the static HTML, so these cannot be added by React.
function siteMeta(): Plugin {
  const { title, description, url, siteName, locale, ogImage } = site.meta
  const { event } = site
  const image = new URL(ogImage.path, url).href
  const meta = (key: 'name' | 'property', value: string, content: string): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs: { [key]: value, content },
    injectTo: 'head',
  })

  return {
    name: 'site-meta',
    transformIndexHtml: (_html, ctx) => {
      const isCard = ctx.path.startsWith('/card/')
      const page = isCard
        ? { path: '/card/', title: `${site.card.title} | ${siteName}`, description: site.card.lead }
        : { path: '/', title, description }
      return [
      { tag: 'title', children: page.title, injectTo: 'head' },
      meta('name', 'description', page.description),
      { tag: 'link', attrs: { rel: 'canonical', href: `${url}${page.path}` }, injectTo: 'head' },
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', siteName),
      meta('property', 'og:locale', locale),
      meta('property', 'og:url', `${url}${page.path}`),
      meta('property', 'og:title', page.title),
      meta('property', 'og:description', page.description),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', String(ogImage.width)),
      meta('property', 'og:image:height', String(ogImage.height)),
      meta('property', 'og:image:alt', ogImage.alt),
      meta('name', 'twitter:card', 'summary_large_image'),
      meta('name', 'twitter:title', page.title),
      meta('name', 'twitter:description', page.description),
      meta('name', 'twitter:image', image),
      ...(isCard ? [] : [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: eventData(image), injectTo: 'head' } as const]),
      {
        tag: 'noscript',
        children: `${event.name}, ${event.tagline}, ${formatDate(event.startsAt)}. Please turn on JavaScript to see this page.`,
        injectTo: 'body',
      },
      ]
    },
    // The dev server has no build output, so it makes the calendar file on request.
    configureServer(server) {
      server.middlewares.use(`/${ICS_FILE}`, (_req, res) => {
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8')
        res.end(icsFile(programme))
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: ICS_FILE, source: icsFile(programme) })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((path) => `  <url><loc>${url}${path}</loc></url>`).join('\n')}
</urlset>
`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('index.html', import.meta.url)),
        card: fileURLToPath(new URL('card/index.html', import.meta.url)),
      },
    },
  },
})
