import { site } from '../data/site'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const { banners, posters } = site.gallery

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-sky py-20 md:py-28">
      <div className="shell">
        <SectionHeading id="gallery-title">Gallery</SectionHeading>
        <p className="lead mt-4 text-slate">Posters from our farewell campaign.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {banners.map((image) => (
            <Picture key={image.src} image={image} sizes="(min-width: 48rem) 36rem, 92vw" className="block w-full rounded-[4px]" />
          ))}
        </div>
        <div className="mt-4 columns-2 gap-4 md:columns-3 lg:columns-4">
          {posters.map((image) => (
            <Picture
              key={image.src}
              image={image}
              sizes="(min-width: 64rem) 17rem, (min-width: 48rem) 30vw, 45vw"
              className="mb-4 block w-full break-inside-avoid rounded-[4px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
