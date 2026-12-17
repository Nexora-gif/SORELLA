import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CreditCard, PawPrint } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '../components/Button'
import { Photo } from '../components/Photo'
import { Reveal, RevealHeading, RevealPhoto } from '../components/Reveal'
import { mapsUrl, photos, store, texts } from '../config/store'
import { openStatus } from '../lib/hours'

function useOpenStatus() {
  const [status, setStatus] = useState(() => openStatus())
  useEffect(() => {
    const timer = window.setInterval(() => setStatus(openStatus()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return status
}

export function House() {
  const status = useOpenStatus()
  const frame = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const detailY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [50, -50])

  return (
    <section
      id="casa"
      tabIndex={-1}
      aria-label={texts.houseTitle}
      className="onda-arriba bg-crema [--onda-color:var(--color-crema)]"
    >
      <div className="mx-auto grid max-w-[100rem] gap-16 px-5 py-20 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-36">
        <div ref={frame} className="relative pb-16 lg:col-span-7 lg:self-start lg:pb-24">
          <RevealPhoto className="mr-[14%]">
            <Photo
              photo={photos.house}
              sizes="(min-width: 64rem) 50vw, 86vw"
              className="aspect-[4/5]"
            />
          </RevealPhoto>
          <m.div
            style={{ y: detailY }}
            className="absolute right-0 bottom-0 w-[44%] border-8 border-crema lg:border-[14px]"
          >
            <Photo
              photo={photos.houseDetail}
              sizes="(min-width: 64rem) 26vw, 44vw"
              className="aspect-[4/5]"
            />
          </m.div>
        </div>

        <div className="lg:col-span-5 lg:self-center lg:pl-8 xl:pl-16">
          <RevealHeading text={texts.houseTitle} className="titular" />
          <Reveal>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">
              {texts.houseText} Estamos en {store.address.street},{' '}
              {store.address.city}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {store.petFriendly && (
                <p className="inline-flex items-center gap-2.5 bg-rosa px-4 py-2.5 text-[0.9375rem] font-medium">
                  <PawPrint size={18} strokeWidth={1.5} aria-hidden />
                  Pet-friendly
                </p>
              )}
              {store.acceptsCards && (
                <p className="inline-flex items-center gap-2.5 border border-espresso/35 px-4 py-2.5 text-[0.9375rem]">
                  <CreditCard size={18} strokeWidth={1.5} aria-hidden />
                  Aceptamos tarjetas
                </p>
              )}
            </div>

            <h3 className="mt-12 text-3xl">Horario</h3>
            <p className="mt-1 text-sm text-espresso/80">{status.text}</p>
            <dl className="mt-4">
              {store.hours.map((entry) => {
                const isToday = entry.days.includes(status.today)
                return (
                  <div
                    key={entry.label}
                    className={`flex justify-between gap-4 border-b border-espresso/20 py-3 ${
                      isToday ? 'font-medium' : ''
                    }`}
                  >
                    <dt>
                      {entry.label}
                      {isToday && (
                        <span className="ml-2 bg-champagne/45 px-1.5 py-0.5 text-xs">Hoy</span>
                      )}
                    </dt>
                    <dd className="tabular-nums">
                      {entry.hours ? `${entry.hours.open} a ${entry.hours.close}` : 'Cerrado'}
                    </dd>
                  </div>
                )
              })}
            </dl>

            <h3 className="mt-10 text-3xl">Cómo llegar</h3>
            <address className="mt-2 leading-relaxed not-italic">
              {store.address.street}, {store.address.neighborhood}
              <br />
              {store.address.postalCode} {store.address.city}, {store.address.state}
            </address>
            <ButtonLink href={mapsUrl} target="_blank" rel="noreferrer" className="mt-6">
              Abrir en Google Maps
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
