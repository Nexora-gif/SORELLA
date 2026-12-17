import { Check } from 'lucide-react'
import { useState } from 'react'
import { Choice } from '../components/Choice'
import { TextArea, TextField } from '../components/Field'
import { ContactFields, Question, RequestForm, SendRow } from '../components/RequestForm'
import { celebrationEvents, celebrationNeeds, texts } from '../config/store'
import { storeNow } from '../lib/hours'
import { useForm } from '../lib/useForm'
import { validateDate, validateName, validatePhone } from '../lib/validation'
import { quoteMessage, whatsappUrl, type QuoteForm } from '../lib/whatsapp'

const EMPTY: QuoteForm = {
  event: celebrationEvents[0].id,
  needs: [],
  date: '',
  guests: '',
  name: '',
  phone: '',
  details: '',
}

const validate = (values: QuoteForm) => ({
  needs: values.needs.length === 0 ? 'Marca al menos una opción.' : undefined,
  // El evento puede ser en un día en que la tienda cierra.
  date: validateDate(values.date, { mustBeOpen: false }),
  guests: /^[1-9]\d{0,4}$/.test(values.guests) ? undefined : 'Escribe cuántos serán, solo el número.',
  name: validateName(values.name),
  phone: validatePhone(values.phone),
})

export function EventQuote() {
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const { values, errors, set, submit, form } = useForm(EMPTY, validate)
  const event = celebrationEvents.find(({ id }) => id === values.event) ?? celebrationEvents[0]

  const send = submit((valid) => {
    const url = whatsappUrl(quoteMessage(valid))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
  })

  const toggleNeed = (id: string) =>
    set(
      'needs',
      values.needs.includes(id) ? values.needs.filter((need) => need !== id) : [...values.needs, id],
    )

  return (
    <RequestForm ref={form} onSubmit={send} photo={event.photo}>
      <Question title="¿Qué vamos a celebrar?">
        <div className="grid grid-cols-2 gap-2.5">
          {celebrationEvents.map(({ id, name }) => (
            <Choice
              key={id}
              name="evento"
              value={id}
              checked={id === values.event}
              onChange={() => set('event', id)}
              className="flex min-h-14 items-center px-4 py-2 font-medium"
            >
              {name}
            </Choice>
          ))}
        </div>
      </Question>

      <Question title="¿Qué necesitas?" note="Marca todo lo que quieras cotizar." error={errors.needs}>
        <div className="grid gap-2.5">
          {celebrationNeeds.map(({ id, name }) => {
            const checked = values.needs.includes(id)
            return (
              <Choice
                key={id}
                type="checkbox"
                name="necesidades"
                value={id}
                checked={checked}
                invalid={Boolean(errors.needs)}
                onChange={() => toggleNeed(id)}
                className="flex min-h-14 items-center gap-3.5 px-4 py-2 font-medium"
              >
                <span aria-hidden className="grid size-5 shrink-0 place-items-center border border-current">
                  {checked && <Check size={14} strokeWidth={2.25} />}
                </span>
                {name}
              </Choice>
            )
          })}
        </div>
      </Question>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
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
          label="Número de invitados"
          name="invitados"
          inputMode="numeric"
          value={values.guests}
          error={errors.guests}
          hint="Un aproximado está bien"
          onChange={(e) => set('guests', e.target.value.trim())}
        />
        <ContactFields values={values} errors={errors} onChange={set} />
        <div className="sm:col-span-2">
          <TextArea
            label="Detalles"
            name="detalles"
            optional
            rows={2}
            value={values.details}
            hint={texts.detailsHint}
            onChange={(e) => set('details', e.target.value)}
          />
        </div>
      </div>

      <SendRow label="Pedir cotización por WhatsApp" sentUrl={sentUrl} />
    </RequestForm>
  )
}
