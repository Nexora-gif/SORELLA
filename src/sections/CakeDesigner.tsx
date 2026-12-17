import { AnimatePresence, m } from 'framer-motion'
import { X } from 'lucide-react'
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useCart } from '../cart/cart'
import { Button } from '../components/Button'
import { TextArea, TextField } from '../components/Field'
import { Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { cakeDesigner, store, texts, type CakeOption } from '../config/store'
import {
  designDetails,
  designPhoto,
  designPrice,
  missingChoices,
  NOTES_MAX,
  type CakeDesign,
  type ChoiceKey,
} from '../lib/design'
import { formatPrice } from '../lib/format'
import { seda } from '../lib/motion'
import { priceLabel } from '../lib/price'

const MISSING: Record<ChoiceKey, string> = {
  size: 'Elige un tamaño.',
  flavor: 'Elige el sabor del pan.',
  filling: 'Elige un relleno.',
  coating: 'Elige una cobertura.',
}

const { sizes, flavors, fillings, coatings, dedicationMaxLength } = cakeDesigner

/** Con todos los precios en null no se repite "por confirmar" en cada opción. */
const hasAnyPrice = [...sizes, ...flavors, ...fillings, ...coatings].some(
  ({ price }) => price !== null,
)

function extraLabel(price: number | null) {
  if (price === null) return hasAnyPrice ? 'por confirmar' : null
  return price > 0 ? `+${formatPrice(price)}` : null
}

interface Props {
  open: boolean
  /** id del pastel del pedido que se está editando, o null si es nuevo. */
  editingId: string | null
  design: CakeDesign
  onChange: (design: CakeDesign) => void
  onClose: () => void
  onSaved: () => void
}

export function CakeDesigner({ open, onClose, ...rest }: Props) {
  return (
    <Overlay
      open={open}
      onClose={onClose}
      label={texts.designerTitle}
      hidden={{ y: 48, opacity: 0 }}
      className="absolute inset-0 bg-crema md:m-auto md:h-[min(54rem,92dvh)] md:w-[min(74rem,94vw)]"
    >
      <Designer onClose={onClose} {...rest} />
    </Overlay>
  )
}

function Designer({ editingId, design, onChange, onClose, onSaved }: Omit<Props, 'open'>) {
  const { saveDesign } = useCart()
  const [showMissing, setShowMissing] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const missing = showMissing ? missingChoices(design) : []
  const set = (key: keyof CakeDesign, value: string) => onChange({ ...design, [key]: value })

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const [first] = missingChoices(design)
    if (first) {
      setShowMissing(true)
      form.current?.querySelector<HTMLElement>(`input[name="${first}"]`)?.focus()
      return
    }
    saveDesign(design, editingId)
    onSaved()
  }

  const group = (key: ChoiceKey) => ({
    name: key,
    value: design[key],
    onChange: (id: string) => set(key, id),
  })
  const error = (key: ChoiceKey) => (missing.includes(key) ? MISSING[key] : undefined)

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] md:grid-cols-[5fr_7fr]"
    >
      <Preview design={design} />

      <div className="col-start-1 row-start-1 flex items-start justify-between gap-4 border-b border-espresso/20 py-3 pr-3 pl-5 md:col-start-2 md:pt-6 md:pr-5 md:pl-9">
        <div className="pt-1.5">
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] leading-none tracking-tight">
            {texts.designerTitle}
          </h2>
          <p className="mt-2 text-espresso/80 max-md:text-sm">{texts.designerText}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar diseñador"
          className="grid size-11 shrink-0 place-items-center transition-colors duration-300 hover:bg-rosa"
        >
          <X size={21} strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      <div className="col-start-1 row-start-2 grid content-start gap-10 overflow-y-auto overscroll-contain px-5 py-7 md:col-start-2 md:px-9">
        <Group title="Tamaño" error={error('size')}>
          <div className="grid grid-cols-3 gap-2.5">
            {sizes.map((size) => (
              <Choice
                key={size.id}
                {...group('size')}
                id={size.id}
                className="flex min-h-28 flex-col justify-between p-3 sm:p-4"
              >
                <span className="font-medium">{size.name}</span>
                <span>
                  <span className="block font-serif text-4xl leading-none lining-nums">
                    {size.servings}
                  </span>
                  <span className="mt-1 block text-sm">personas</span>
                  {hasAnyPrice && (
                    <span className="mt-2 block text-sm font-medium">
                      {size.price === null ? 'Por confirmar' : formatPrice(size.price)}
                    </span>
                  )}
                </span>
              </Choice>
            ))}
          </div>
        </Group>

        <Group title="Sabor del pan" error={error('flavor')}>
          <Chips options={flavors} {...group('flavor')} />
        </Group>

        <Group title="Relleno" error={error('filling')}>
          <Chips options={fillings} {...group('filling')} />
        </Group>

        <Group title="Cobertura y estilo" error={error('coating')}>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {coatings.map((coating) => (
              <Choice key={coating.id} {...group('coating')} id={coating.id} className="flex flex-col">
                <Photo
                  photo={coating.photo}
                  sizes="(min-width: 40rem) 10rem, 45vw"
                  className="aspect-[4/3] sm:aspect-square"
                />
                <span className="flex flex-1 flex-col p-3 text-sm leading-snug font-medium">
                  {coating.name}
                  <Extra price={coating.price} />
                </span>
              </Choice>
            ))}
          </div>
        </Group>

        <Group title="Dedicatoria y notas">
          <div className="grid gap-6">
            <TextField
              label="Texto en el pastel"
              name="dedicatoria"
              optional
              maxLength={dedicationMaxLength}
              value={design.dedication}
              hint={`${design.dedication.length} de ${dedicationMaxLength} letras`}
              onChange={(e) => set('dedication', e.target.value)}
            />
            <TextArea
              label="Notas extra"
              name="notas"
              optional
              rows={2}
              maxLength={NOTES_MAX}
              value={design.notes}
              hint="Colores, decoración o alergias"
              onChange={(e) => set('notes', e.target.value)}
            />
          </div>
        </Group>
      </div>

      <div className="col-start-1 row-start-3 grid gap-3 bg-lino px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:col-start-2 md:px-9">
        <Total design={design} />
        <Button type="submit" className="w-full">
          {editingId ? 'Guardar cambios' : 'Agregar pastel diseñado al carrito'}
        </Button>
        <p className="text-xs leading-relaxed text-espresso/80">
          Sujeto a confirmación de disponibilidad y cotización por {store.name}.
        </p>
      </div>
    </form>
  )
}

function Total({ design }: { design: CakeDesign }) {
  const label =
    hasAnyPrice && !design.size ? 'Elige un tamaño' : priceLabel(designPrice(design))
  return (
    <p className="flex items-baseline justify-between gap-4">
      <span className="font-medium">Total</span>
      <span aria-live="polite" className="text-right font-serif text-2xl leading-none lining-nums">
        <m.span
          key={label}
          className="inline-block"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: seda }}
        >
          {label}
        </m.span>
      </span>
    </p>
  )
}

/** Columna de escritorio: la foto sigue a la cobertura y el resumen se escribe solo. */
function Preview({ design }: { design: CakeDesign }) {
  const photo = designPhoto(design)
  const details = designDetails(design)

  return (
    <div className="col-start-1 row-span-3 row-start-1 hidden min-h-0 flex-col bg-lino md:flex">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false}>
          <m.div
            key={photo.url}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: seda }}
          >
            <Photo photo={photo} sizes="32rem" className="size-full" />
          </m.div>
        </AnimatePresence>
      </div>
      <div className="max-h-[45%] min-h-40 overflow-y-auto px-7 py-6">
        <h3 className="text-2xl leading-none">Así va tu pastel</h3>
        {details.length > 0 ? (
          <dl className="mt-3 text-[0.9375rem]">
            {details.map(({ label, value }) => (
              <div key={label} className="flex gap-4 border-b border-espresso/15 py-1.5 last:border-0">
                <dt className="w-24 shrink-0 text-espresso/80">{label}</dt>
                <dd className="min-w-0 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-3 text-[0.9375rem] text-espresso/80">
            Empieza por el tamaño. Aquí verás el resumen conforme elijas.
          </p>
        )}
      </div>
    </div>
  )
}

function Group({ title, error, children }: { title: string; error?: string; children: ReactNode }) {
  const errorId = useId()
  return (
    <fieldset className="min-w-0" aria-describedby={error ? errorId : undefined}>
      <legend className="font-serif text-2xl leading-none">{title}</legend>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
      <div className="mt-4">{children}</div>
    </fieldset>
  )
}

interface ChoiceGroup {
  name: ChoiceKey
  value: string
  onChange: (id: string) => void
}

function Choice({
  id,
  name,
  value,
  onChange,
  className,
  children,
}: ChoiceGroup & { id: string; className: string; children: ReactNode }) {
  return (
    <label
      className={`relative border border-espresso/55 transition-colors duration-300 hover:border-espresso has-checked:border-espresso has-checked:bg-espresso has-checked:text-crema has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-espresso ${className}`}
    >
      <input
        type="radio"
        name={name}
        value={id}
        checked={value === id}
        onChange={() => onChange(id)}
        className="sr-only"
      />
      {children}
    </label>
  )
}

const Chips = ({ options, ...group }: ChoiceGroup & { options: CakeOption[] }) => (
  <div className="flex flex-wrap gap-2.5">
    {options.map((option) => (
      <Choice
        key={option.id}
        {...group}
        id={option.id}
        className="inline-flex min-h-12 items-center gap-2 px-4 text-[0.9375rem] font-medium"
      >
        {option.name}
        <Extra price={option.price} />
      </Choice>
    ))}
  </div>
)

const Extra = ({ price }: { price: number | null }) => {
  const label = extraLabel(price)
  return label && <span className="text-sm font-normal opacity-80">{label}</span>
}
