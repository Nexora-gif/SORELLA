import { useRef, useState, type KeyboardEvent } from 'react'
import { linkClass } from '../components/Button'
import { Reveal, RevealHeading } from '../components/Reveal'
import { texts } from '../config/store'
import { EventQuote } from './EventQuote'
import { TastingForm } from './TastingForm'

const TABS = [
  { id: 'cotizar', title: texts.quoteTab, text: texts.quoteTabText, Panel: EventQuote },
  { id: 'degustacion', title: texts.tastingTab, text: texts.tastingTabText, Panel: TastingForm },
]

export function Celebration({ onDesign }: { onDesign: () => void }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + TABS.length) % TABS.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section
      id="celebraciones"
      tabIndex={-1}
      aria-label={texts.celebrationTitle}
      className="onda-arriba bg-lino [--onda-color:var(--color-lino)]"
    >
      <div className="mx-auto max-w-[100rem] px-5 py-20 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <RevealHeading text={texts.celebrationTitle} className="titular lg:col-span-8" />
          <Reveal className="lg:col-span-4">
            <p className="max-w-[40ch] text-lg leading-relaxed">{texts.celebrationText}</p>
            <button type="button" aria-haspopup="dialog" onClick={onDesign} className="mt-3 min-h-11 text-left">
              <span className={linkClass}>{texts.celebrationSmallCake}</span>
            </button>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label={texts.celebrationTitle}
          onKeyDown={onKeyDown}
          className="mt-12 grid grid-cols-2 border border-espresso lg:mt-16"
        >
          {TABS.map(({ id, title, text }, index) => (
            <button
              key={id}
              ref={(element) => {
                tabs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`pestana-${id}`}
              aria-selected={index === active}
              aria-controls={`panel-${id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className="flex flex-col justify-center px-4 py-4 text-left transition-colors duration-300 hover:bg-rosa focus-visible:-outline-offset-6 aria-selected:bg-espresso aria-selected:text-crema sm:px-7 sm:py-6"
            >
              <span className="font-serif text-[clamp(1.375rem,2.6vw,2.25rem)] leading-[1.05] tracking-tight">
                {title}
              </span>
              <span className="mt-2 text-sm opacity-85 max-sm:hidden">{text}</span>
            </button>
          ))}
        </div>

        {/* Los dos formularios siguen montados para no perder lo escrito al cambiar de pestaña. */}
        {TABS.map(({ id, Panel }, index) => (
          <div
            key={id}
            role="tabpanel"
            id={`panel-${id}`}
            aria-labelledby={`pestana-${id}`}
            hidden={index !== active}
            className="pt-10 lg:pt-14"
          >
            <Panel />
          </div>
        ))}
      </div>
    </section>
  )
}
