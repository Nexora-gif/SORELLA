import { ArrowRight } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Reveal, RevealHeading, RevealPhoto } from '../components/Reveal'
import { categories, products, texts } from '../config/store'
import { plural } from '../lib/format'

/** Tres fotografías de tamaños distintos, escalonadas como en una página de revista. */
const LAYOUT = [
  { frame: 'lg:col-span-5', ratio: 'aspect-[4/5]', sizes: '(min-width: 64rem) 40vw, 100vw' },
  { frame: 'lg:col-span-4 lg:mt-40', ratio: 'aspect-[4/5] lg:aspect-[3/4]', sizes: '(min-width: 64rem) 32vw, 100vw' },
  { frame: 'lg:col-span-3 lg:mt-16', ratio: 'aspect-[4/5] lg:aspect-[2/3]', sizes: '(min-width: 64rem) 24vw, 100vw' },
]

export function Creations({ onChoose }: { onChoose: (category: string) => void }) {
  return (
    <section
      id="creaciones"
      tabIndex={-1}
      aria-label={texts.creationsTitle}
      className="onda-arriba bg-crema pt-24 pb-24 [--onda-color:var(--color-crema)] lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <RevealHeading text={texts.creationsTitle} className="titular lg:col-span-7" />
          <Reveal className="max-w-[46ch] lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed">{texts.creationsText}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-8">
          {categories.map((category, index) => {
            const { frame, ratio, sizes } = LAYOUT[index % LAYOUT.length]
            const total = products.filter((product) => product.category === category.id).length
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onChoose(category.id)}
                aria-label={`${category.name}, ver ${plural(total, 'opción', 'opciones')} en el catálogo`}
                className={`group block text-left ${frame}`}
              >
                <RevealPhoto>
                  <Photo
                    photo={category.photo}
                    sizes={sizes}
                    className={ratio}
                    imgClassName="transition-transform duration-[1400ms] ease-seda group-hover:scale-[1.04]"
                  />
                </RevealPhoto>
                <span className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="font-serif text-[clamp(2rem,2.8vw,2.75rem)] leading-none tracking-tight">
                    {category.name}
                  </span>
                  <ArrowRight
                    size={22}
                    strokeWidth={1.25}
                    aria-hidden
                    className="shrink-0 transition-transform duration-500 ease-seda group-hover:translate-x-1.5"
                  />
                </span>
                <span className="mt-2 block text-espresso/80">{plural(total, 'opción', 'opciones')} en el catálogo</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
