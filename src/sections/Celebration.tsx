import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { Button, linkClass } from '../components/Button'
import { TextArea, TextField } from '../components/Field'
import { Photo } from '../components/Photo'
import { Reveal, RevealHeading } from '../components/Reveal'
import { celebrationEvents, store, texts } from '../config/store'
import { storeNow } from '../lib/hours'
import { seda } from '../lib/motion'
import { useForm } from '../lib/useForm'
import { validateDate, validateName, validatePhone } from '../lib/validation'
import { celebrationMessage, whatsappUrl, type CelebrationForm } from '../lib/whatsapp'

const EMPTY: CelebrationForm = { name: '', phone: '', date: '', guests: '', style: '', details: '' }

const validate = (values: CelebrationForm) => ({
  name: validateName(values.name),
  phone: validatePhone(values.phone),
  // El evento puede ser en lunes aunque la tienda cierre ese día.
  date: validateDate(values.date, { mustBeOpen: false }),
  guests:
    values.guests && !/^[1-9]\d{0,4}$/.test(values.guests) ? 'Escribe solo el número.' : undefined,
})

export function Celebration({ onDesign }: { onDesign: () => void }) {
  const [eventId, setEventId] = useState(celebrationEvents[0].id)
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const { values, errors, set, submit, form } = useForm(EMPTY, validate)
  const event = celebrationEvents.find(({ id }) => id === eventId) ?? celebrationEvents[0]

  const send = submit((valid) => {
    const url = whatsappUrl(celebrationMessage(event.name, valid))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
  })

  return (
    <section
      id="celebraciones"
      tabIndex={-1}
      aria-label={texts.celebrationTitle}
      className="onda-arriba bg-lino [--onda-color:var(--color-lino)]"
    >
      <div className="mx-auto max-w-[100rem] px-5 py-20 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <RevealHeading
            text={texts.celebrationTitle}
            className="titular lg:col-span-8"
          />
          <Reveal className="lg:col-span-4">
            <p className="max-w-[40ch] text-lg leading-relaxed">{texts.celebrationText}</p>
            <button type="button" aria-haspopup="dialog" onClick={onDesign} className="mt-3 min-h-11 text-left">
              <span className={linkClass}>{texts.celebrationSmallCake}</span>
            </button>
          </Reveal>
        </div>

        <form
          ref={form}
          onSubmit={send}
          noValidate
          className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-5">
            <div className="relative aspect-[7/5] overflow-hidden sm:aspect-video lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(48rem,calc(100svh-8rem))]">
              <AnimatePresence initial={false}>
                <m.div
                  key={event.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: seda }}
                >
                  <Photo
                    photo={event.photo}
                    sizes="(min-width: 64rem) 40vw, 100vw"
                    className="size-full"
                  />
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <fieldset>
              <legend className="font-medium">{texts.celebrationQuestion}</legend>
              <div className="mt-4">
                {celebrationEvents.map(({ id, name }) => (
                  <label
                    key={id}
                    className="group flex items-center justify-between gap-4 border-b border-espresso/25 py-2.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
                  >
                    <input
                      type="radio"
                      name="evento"
                      value={id}
                      checked={id === eventId}
                      onChange={() => setEventId(id)}
                      className="peer sr-only"
                    />
                    <span className="font-serif text-[clamp(1.875rem,3.6vw,3.25rem)] leading-tight tracking-tight text-espresso/65 transition-[color,translate] duration-500 ease-seda group-hover:text-espresso peer-checked:translate-x-2 peer-checked:text-espresso peer-checked:italic">
                      {name}
                    </span>
                    <span
                      aria-hidden
                      className="size-3 shrink-0 rounded-full border border-espresso/65 transition-colors duration-300 peer-checked:border-espresso peer-checked:bg-espresso"
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-14 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <TextField
                label="Nombre"
                name="nombre"
                autoComplete="name"
                value={values.name}
                error={errors.name}
                onChange={(e) => set('name', e.target.value)}
              />
              <TextField
                label="WhatsApp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                error={errors.phone}
                hint="10 dígitos"
                onChange={(e) => set('phone', e.target.value)}
              />
              <TextField
                label="Fecha del evento"
                name="fecha"
                type="date"
                min={storeNow().date}
                value={values.date}
                error={errors.date}
                onChange={(e) => set('date', e.target.value)}
              />
              <TextField
                label="Invitados"
                name="invitados"
                inputMode="numeric"
                optional
                value={values.guests}
                error={errors.guests}
                hint="Un aproximado está bien"
                onChange={(e) => set('guests', e.target.value.trim())}
              />
              <div className="sm:col-span-2">
                <TextField
                  label="Estilo"
                  name="estilo"
                  optional
                  value={values.style}
                  hint={texts.styleHint}
                  onChange={(e) => set('style', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <TextArea
                  label="Detalles"
                  name="detalles"
                  optional
                  value={values.details}
                  hint={texts.detailsHint}
                  onChange={(e) => set('details', e.target.value)}
                />
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Button type="submit" className="shrink-0">
                Enviar por WhatsApp
              </Button>
              <p role="status" className="text-sm leading-relaxed text-espresso/80">
                {sentUrl ? (
                  <>
                    Tu mensaje está listo en WhatsApp, solo falta enviarlo.{' '}
                    <a href={sentUrl} target="_blank" rel="noreferrer" className={linkClass}>
                      Abrirlo de nuevo
                    </a>
                  </>
                ) : (
                  `Abriremos WhatsApp con tu solicitud ya escrita. ${store.name} te responde con disponibilidad y cotización.`
                )}
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
