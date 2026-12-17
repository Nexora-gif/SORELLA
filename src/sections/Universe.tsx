import { linkClass } from '../components/Button'
import { Photo } from '../components/Photo'
import { Reveal, RevealHeading, RevealPhoto } from '../components/Reveal'
import { gallery, store, texts } from '../config/store'

/** Composición de escritorio; en móvil la galería se desliza en horizontal. */
const LAYOUT = [
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-5 lg:row-span-2',
  'lg:col-span-3',
]

export function Universe() {
  return (
    <section aria-label={texts.galleryTitle} className="overflow-hidden pb-20 lg:pb-36">
      <div className="mx-auto max-w-[100rem] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 border-t border-espresso/25 pt-16 lg:flex-row lg:items-end lg:justify-between lg:pt-20">
          <RevealHeading text={texts.galleryTitle} className="titular" />
          <Reveal>
            <p className="lg:text-right">
              {texts.galleryText}
              <br />
              <a
                href={store.instagram.url}
                target="_blank"
                rel="noreferrer"
                className={`mt-1 inline-block font-serif text-3xl italic lg:text-4xl ${linkClass}`}
              >
                {store.instagram.handle}
              </a>
            </p>
          </Reveal>
        </div>

        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-16 lg:grid lg:auto-rows-[min(22vw,20rem)] lg:grid-cols-12 lg:gap-6 lg:overflow-visible lg:px-0">
          {gallery.map((photo, index) => (
            <li
              key={photo.url}
              className={`aspect-[4/5] w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:aspect-auto lg:w-auto ${
                LAYOUT[index] ?? 'lg:hidden'
              }`}
            >
              <a
                href={store.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver Instagram de ${store.name}. ${photo.alt}`}
                className="group block size-full"
              >
                <RevealPhoto className="size-full">
                  <Photo
                    photo={photo}
                    sizes="(min-width: 64rem) 40vw, 72vw"
                    className="size-full"
                    imgClassName="transition-transform duration-[1400ms] ease-seda group-hover:scale-[1.04]"
                  />
                </RevealPhoto>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
