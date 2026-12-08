import { fileURLToPath } from 'node:url'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/data/site.ts'
import { ICS_FILE, icsFile, programme } from './src/lib/calendar.ts'
import { cardFallback, crFallback, homeData, homeFallback, llmsTxt } from './src/lib/crawl.ts'

// The pages of the sitemap: the programme, and the photo card maker. The CR page is left out on purpose.
const PAGES = ['/', '/card/']

// Writes title, description, link-preview tags, structured data and a no-JavaScript fallback into each page's HTML
// from site.ts, and robots.txt, sitemap.xml and llms.txt into the build.
// Crawlers (Facebook, Google, AI tools) read the static HTML, so these cannot be added by React.
function siteMeta(): Plugin {
  const { title, description, url, siteName, locale, ogImage } = site.meta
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
      const isCr = ctx.path.startsWith('/cr-information/')
      const page = isCard
        ? { path: '/card/', title: `${site.card.title} | ${siteName}`, description: site.card.lead }
        : isCr
          ? { path: '/cr-information/', title: `${site.crPage.title} | ${siteName}`, description: site.crPage.lead }
          : { path: '/', title, description }
      return [
      { tag: 'title', children: page.title, injectTo: 'head' },
      meta('name', 'description', page.description),
      // The CR page lists personal phone numbers: kept out of search results and the sitemap.
      meta('name', 'robots', isCr ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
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
      ...(isCard || isCr ? [] : [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: homeData(image), injectTo: 'head' } as const]),
      // Only shown without JavaScript; crawlers that do not run scripts read the facts here.
      { tag: 'noscript', children: isCard ? cardFallback() : isCr ? crFallback() : homeFallback(), injectTo: 'body' },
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
      // Build day in Dhaka time, as YYYY-MM-DD.
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date())
      this.emitFile({ type: 'asset', fileName: ICS_FILE, source: icsFile(programme) })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((path) => `  <url><loc>${url}${path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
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
        cr: fileURLToPath(new URL('cr-information/index.html', import.meta.url)),
      },
    },
  },
})
