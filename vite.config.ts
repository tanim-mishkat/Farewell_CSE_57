import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/data/site.ts'
import { formatDate } from './src/lib/format.ts'

// Must match the sizes on the hero image in src/components/Hero.tsx.
const HERO_SIZES = '(min-width: 76rem) 70rem, 100vw'

// Writes title, description and link-preview tags into index.html from site.ts.
// Crawlers (Facebook, Google) read the static HTML, so these cannot be added by React.
function siteMeta(): Plugin {
  const { title, description, url, siteName, locale, ogImage } = site.meta
  const { event, images } = site
  const hero = images.campus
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
      {
        tag: 'link',
        attrs: {
          rel: 'preload',
          as: 'image',
          type: 'image/webp',
          href: `${hero.src}-${hero.widths[0]}.webp`,
          imagesrcset: hero.widths.map((w) => `${hero.src}-${w}.webp ${w}w`).join(', '),
          imagesizes: HERO_SIZES,
          fetchpriority: 'high',
        },
        injectTo: 'head',
      },
      {
        tag: 'noscript',
        children: `${event.name}, ${event.tagline}, ${formatDate(event.startsAt)}. Please turn on JavaScript to see this page.`,
        injectTo: 'body',
      },
    ],
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
})
