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

// Writes title, description, link-preview tags and event data into index.html from site.ts,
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
    transformIndexHtml: () => [
      { tag: 'title', children: title, injectTo: 'head' },
      meta('name', 'description', description),
      { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', siteName),
      meta('property', 'og:locale', locale),
      meta('property', 'og:url', `${url}/`),
      meta('property', 'og:title', title),
      meta('property', 'og:description', description),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', String(ogImage.width)),
      meta('property', 'og:image:height', String(ogImage.height)),
      meta('property', 'og:image:alt', ogImage.alt),
      meta('name', 'twitter:card', 'summary_large_image'),
      meta('name', 'twitter:title', title),
      meta('name', 'twitter:description', description),
      meta('name', 'twitter:image', image),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: eventData(image), injectTo: 'head' },
      {
        tag: 'noscript',
        children: `${event.name}, ${event.tagline}, ${formatDate(event.startsAt)}. Please turn on JavaScript to see this page.`,
        injectTo: 'body',
      },
    ],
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
  <url><loc>${url}/</loc></url>
</urlset>
`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
})
