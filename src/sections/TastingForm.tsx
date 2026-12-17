import { useState } from 'react'
import { Choice } from '../components/Choice'
import { TextArea, TextField } from '../components/Field'
import { ContactFields, Question, RequestForm, SendRow } from '../components/RequestForm'
import { store, tasting, texts } from '../config/store'
import { closedDaysHint, storeNow } from '../lib/hours'
import { useForm } from '../lib/useForm'
import { validateDate, validateName, validatePhone } from '../lib/validation'
import { tastingMessage, whatsappUrl, type TastingRequest } from '../lib/whatsapp'

const EMPTY: TastingRequest = { date: '', slot: '', mode: '', name: '', phone: '', details: '' }

function validateSlot({ slot, date }: TastingRequest) {
  const chosen = tasting.slots.find(({ id }) => id === slot)
  if (!chosen) return 'Elige un horario.'
  const now = storeNow()
  if (date === now.date && now.time >= chosen.until) return 'Ese horario de hoy ya pasó. Elige otro.'
  return undefined
}

const validate = (values: TastingRequest) => ({
  date: validateDate(values.date, { mustBeOpen: true }),
  slot: validateSlot(values),
  mode: values.mode ? undefined : 'Elige cómo prefieres la cita.',
  name: validateName(values.name),
  phone: validatePhone(values.phone),
})

export function TastingForm() {
  const [sentUrl, setSentUrl] = useState<string | null>(null)
  const { values, errors, set, submit, form } = useForm(EMPTY, validate)

  const send = submit((valid) => {
    const url = whatsappUrl(tastingMessage(valid))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
  })

  const choices = (key: 'slot' | 'mode', options: { id: string; name: string }[]) => (
    <div className="grid grid-cols-2 gap-2.5">
      {options.map(({ id, name }) => (
        <Choice
          key={id}
          name={key === 'slot' ? 'horario' : 'modalidad-cita'}
          value={id}
          checked={values[key] === id}
          invalid={Boolean(errors[key])}
          onChange={() => set(key, id)}
          className="flex min-h-14 items-center px-4 py-2 leading-snug font-medium"
        >
          {name}
        </Choice>
      ))}
    </div>
  )

  return (
    <RequestForm ref={form} onSubmit={send} photo={tasting.photo}>
      <Question title="¿Cuándo te gustaría venir o platicar?">
        <TextField
          label="Fecha preferida"
          name="fecha"
          type="date"
          min={storeNow().date}
          value={values.date}
          error={errors.date}
          hint={closedDaysHint()}
          onChange={(e) => set('date', e.target.value)}
        />
      </Question>

      <Question title="Horario" error={errors.slot}>
        {choices('slot', tasting.slots)}
      </Question>

      <Question title="Modalidad" error={errors.mode}>
        {choices('mode', tasting.modes)}
        {values.mode === 'presencial' && (
          <p className="mt-3 text-sm text-espresso/80">
            Te esperamos en {store.address.street}, {store.address.neighborhood}.
          </p>
        )}
      </Question>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <ContactFields values={values} errors={errors} onChange={set} />
        <div className="sm:col-span-2">
          <TextArea
            label="¿Qué te gustaría probar o platicar?"
            name="detalles"
            optional
            rows={2}
            value={values.details}
            hint={texts.tastingHint}
            onChange={(e) => set('details', e.target.value)}
          />
        </div>
      </div>

      <SendRow label="Solicitar cita por WhatsApp" sentUrl={sentUrl} />
    </RequestForm>
  )
}
