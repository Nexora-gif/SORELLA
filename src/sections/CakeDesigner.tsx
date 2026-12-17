import { AnimatePresence, m } from 'framer-motion'
import { ImagePlus, X } from 'lucide-react'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react'
import { useCart } from '../cart/cart'
import { Button, linkClass } from '../components/Button'
import { CakePreview } from '../components/CakePreview'
import { Choice } from '../components/Choice'
import { TextArea, TextField } from '../components/Field'
import { Overlay } from '../components/Overlay'
import { cakeDesigner, store, texts, type CakeOption } from '../config/store'
import {
  designBreakdown,
  designCaption,
  designLook,
  designPrice,
  missingChoices,
  NOTES_MAX,
  tiersFor,
  type CakeDesign,
  type ChoiceKey,
} from '../lib/design'
import { formatPrice } from '../lib/format'
import { toThumbnail } from '../lib/image'
import { seda } from '../lib/motion'
import { priceLabel } from '../lib/price'

const MISSING: Partial<Record<ChoiceKey, string>> = {
  flavor: 'Elige el sabor del pan.',
  filling: 'Elige un relleno.',
}

const {
  themes,
  sizes,
  tiers,
  colors,
  decorations,
  flavors,
  fillings,
  coatings,
  dedicationPlaces,
  dedicationMaxLength,
  examplePrices,
} = cakeDesigner

/** Con todos los precios en null no se repite "por confirmar" en cada opción. */
const hasAnyPrice = [sizes, tiers, colors, decorations, flavors, fillings, coatings].some(
  (options: CakeOption[]) => options.some(({ price }) => price !== null),
)

function extraLabel(price: number | null) {
  if (!hasAnyPrice) return null
  if (price === null) return 'por confirmar'
  return price > 0 ? `+${formatPrice(price)}` : 'incluido'
}

type Patch = Partial<CakeDesign>

interface Props {
  open: boolean
  /** id del pastel del pedido que se está editando, o null si es nuevo. */
  editingId: string | null
  design: CakeDesign
  onChange: (patch: Patch) => void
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
      className="absolute inset-0 bg-crema md:m-auto md:h-[min(56rem,94dvh)] md:w-[min(80rem,95vw)]"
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
    onChange: (id: string) => onChange({ [key]: id }),
  })
  const error = (key: ChoiceKey) => (missing.includes(key) ? MISSING[key] : undefined)
  const look = designLook(design)
  const availableTiers = tiersFor(design)
  const sizeName = sizes.find(({ id }) => id === design.size)?.name.toLowerCase()
  const color = colors.find(({ id }) => id === design.color)

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="grid h-full min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_minmax(0,1fr)_auto] md:grid-cols-[minmax(0,11fr)_minmax(0,13fr)] md:grid-rows-[auto_minmax(0,1fr)_auto]"
    >
      <div className="flex items-center justify-between gap-4 py-1.5 pr-3 pl-5 md:col-start-2 md:row-start-1 md:items-start md:border-b md:border-espresso/20 md:py-5 md:pl-9 md:bajo:py-2">
        <div className="md:pt-1.5">
          <h2 className="text-[clamp(1.75rem,3.6vw,3rem)] leading-none tracking-tight">
            {texts.designerTitle}
          </h2>
          <p className="mt-2 text-espresso/80 max-md:sr-only bajo:sr-only">{texts.designerText}</p>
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

      <div className="flex min-h-0 flex-col bg-lino md:col-start-1 md:row-span-3 md:row-start-1">
        <div className="relative h-[min(36svh,21rem)] bg-[radial-gradient(circle_at_42%_38%,var(--color-crema),transparent_68%)] md:h-auto md:min-h-0 md:flex-1 max-md:bajo:h-[30svh]">
          <CakePreview
            {...look}
            label={`Vista previa. ${designCaption(design)}`}
            className="absolute inset-0 size-full md:p-5"
          />
          <AnimatePresence>
            {design.inspiration && (
              <m.figure
                className="absolute top-3 left-3 w-16 -rotate-3 bg-crema p-1 pb-1.5 shadow-[0_6px_18px_-6px] shadow-espresso/45 md:top-6 md:left-6 md:w-28 md:p-1.5"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: seda }}
              >
                <img src={design.inspiration} alt="" className="aspect-square w-full object-cover" />
                <figcaption className="mt-1 text-center text-[0.625rem] leading-tight md:text-xs">
                  Inspiración
                </figcaption>
              </m.figure>
            )}
          </AnimatePresence>
        </div>
        <div className="hidden max-h-[34%] shrink-0 overflow-y-auto border-t border-espresso/15 px-9 py-5 md:block md:bajo:hidden">
          <p className="font-serif text-2xl leading-tight lining-nums">{designCaption(design)}</p>
          <Breakdown design={design} />
        </div>
      </div>

      <div className="grid min-h-0 content-start gap-10 overflow-y-auto overscroll-contain px-5 py-7 md:col-start-2 md:row-start-2 md:px-9">
        <Group title="Elige un estilo" note="Cambia color y decoración al instante. Después ajusta lo que quieras.">
          <div className="flex flex-wrap gap-2.5">
            {themes.map((theme) => {
              const active = design.theme === theme.id
              return (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onChange(
                      active
                        ? { theme: '' }
                        : { theme: theme.id, color: theme.color, decoration: theme.decoration },
                    )
                  }
                  className="inline-flex min-h-12 items-center gap-2.5 border border-espresso/55 px-4 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-espresso aria-pressed:border-espresso aria-pressed:bg-espresso aria-pressed:text-crema"
                >
                  <span
                    aria-hidden
                    className="size-4 rounded-full border border-espresso/30"
                    style={{ background: colors.find(({ id }) => id === theme.color)?.hex }}
                  />
                  {theme.name}
                </button>
              )
            })}
          </div>
        </Group>

        <Group title="Tamaño">
          <div className="grid grid-cols-3 gap-2.5">
            {sizes.map((size) => (
              <Option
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
              </Option>
            ))}
          </div>
        </Group>

        <Group
          title="Pisos"
          note={
            availableTiers.length < tiers.length &&
            `El tamaño ${sizeName} admite hasta ${availableTiers[availableTiers.length - 1].name}.`
          }
        >
          <div className="grid grid-cols-3 gap-2.5">
            {availableTiers.map((option) => (
              <Option
                key={option.id}
                {...group('tiers')}
                id={option.id}
                className="flex min-h-12 flex-col justify-center px-3 py-2 text-[0.9375rem] font-medium sm:px-4"
              >
                {option.name}
                <Extra price={option.price} />
              </Option>
            ))}
          </div>
        </Group>

        <Group
          title="Color del betún"
          note={
            color && (
              <>
                {color.name} <Extra price={color.price} />
              </>
            )
          }
        >
          <div className="flex flex-wrap gap-3">
            {colors.map(({ id, name, hex }) => (
              <label
                key={id}
                title={name}
                className="relative size-11 rounded-full border border-espresso/30 ring-espresso ring-offset-3 ring-offset-crema transition-shadow duration-300 hover:ring-1 has-checked:ring-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-7 has-focus-visible:outline-espresso"
                style={{ background: hex }}
              >
                <input
                  type="radio"
                  name="color"
                  value={id}
                  aria-label={name}
                  checked={design.color === id}
                  onChange={() => onChange({ color: id })}
                  className="sr-only"
                />
              </label>
            ))}
          </div>
        </Group>

        <Group title="Decoración">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {decorations.map((decoration) => (
              <Option
                key={decoration.id}
                {...group('decoration')}
                id={decoration.id}
                className="flex flex-col"
              >
                <span className="grid bg-lino px-2 pt-2">
                  <CakePreview still tiers={1} color={look.color} look={decoration.look} className="aspect-[6/5] w-full" />
                </span>
                <span className="flex flex-1 flex-col justify-between p-3 text-sm leading-snug font-medium">
                  {decoration.name}
                  <Extra price={decoration.price} />
                </span>
              </Option>
            ))}
          </div>
        </Group>

        <Group title="Sabor del pan" error={error('flavor')}>
          <Chips options={flavors} {...group('flavor')} />
        </Group>

        <Group title="Relleno" error={error('filling')}>
          <Chips options={fillings} {...group('filling')} />
        </Group>

        <Group title="Cobertura">
          <Chips options={coatings} {...group('coating')} />
        </Group>

        <Group title="Dedicatoria">
          <TextField
            label="Tu mensaje"
            name="dedicatoria"
            optional
            maxLength={dedicationMaxLength}
            value={design.dedication}
            hint={`${design.dedication.length} de ${dedicationMaxLength} letras`}
            onChange={(e) => onChange({ dedication: e.target.value })}
          />
          <div className="mt-5">
            <Chips options={dedicationPlaces} {...group('dedicationPlace')} />
          </div>
        </Group>

        <Inspiration image={design.inspiration} onChange={(inspiration) => onChange({ inspiration })} />

        <TextArea
          label="Notas extra"
          name="notas"
          optional
          rows={2}
          maxLength={NOTES_MAX}
          value={design.notes}
          hint="Alergias, detalles de la decoración o lo que debamos saber"
          onChange={(e) => onChange({ notes: e.target.value })}
        />

        <div className="bg-lino px-5 py-4 md:hidden">
          <p className="font-serif text-2xl leading-tight lining-nums">{designCaption(design)}</p>
          <Breakdown design={design} />
        </div>

        <p className="text-sm leading-relaxed text-espresso/80">
          {examplePrices && 'Los precios son de ejemplo. '}
          {store.name} te confirma disponibilidad y cotización por WhatsApp.
        </p>
      </div>

      <div className="grid gap-3 border-t border-espresso/15 px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] md:col-start-2 md:row-start-3 md:px-9 md:pb-5 bajo:gap-2 bajo:pt-2.5 bajo:pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <Total design={design} />
        <Button type="submit" className="w-full">
          {editingId ? 'Guardar cambios' : 'Agregar pastel diseñado al carrito'}
        </Button>
      </div>
    </form>
  )
}

function Total({ design }: { design: CakeDesign }) {
  const label = priceLabel(designPrice(design))
  return (
    <p className="flex items-baseline justify-between gap-4">
      <span className="font-medium">{examplePrices ? 'Total de ejemplo' : 'Total'}</span>
      <span aria-live="polite" className="text-right font-serif text-3xl leading-none lining-nums">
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

/** De dónde sale el total: el tamaño y cada extra que suma. */
const Breakdown = ({ design }: { design: CakeDesign }) =>
  hasAnyPrice && (
    <dl className="mt-2 text-sm">
      {designBreakdown(design).map(({ key, name, price }) => (
        <div key={key} className="flex justify-between gap-4 py-0.5">
          <dt className="min-w-0">{name}</dt>
          <dd className="shrink-0 tabular-nums">
            {key !== 'size' && !price.pending && '+'}
            {priceLabel(price, 'por confirmar')}
          </dd>
        </div>
      ))}
    </dl>
  )

function Inspiration({ image, onChange }: { image: string; onChange: (image: string) => void }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const input = useRef<HTMLInputElement>(null)
  const noteId = useId()

  // Si el diseñador se cierra mientras se abre la foto, ya no hay dónde ponerla.
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  const pick = async (event: ChangeEvent<HTMLInputElement>) => {
    const { files } = event.target
    const file = files?.[0]
    if (!file) return
    setStatus('loading')
    try {
      const thumbnail = await toThumbnail(file)
      if (!mounted.current) return
      onChange(thumbnail)
      setStatus('idle')
    } catch {
      if (mounted.current) setStatus('error')
    }
    // Permite volver a elegir el mismo archivo.
    if (input.current) input.current.value = ''
  }

  const prompt = status === 'loading' ? 'Preparando tu foto…' : image ? 'Cambiar foto' : 'Subir foto desde mi galería'

  return (
    <Group
      title="Foto de inspiración"
      error={status === 'error' ? 'No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.' : undefined}
    >
      <div className="flex items-stretch gap-3">
        {image && (
          <img
            src={image}
            alt="Tu foto de inspiración"
            className="size-28 shrink-0 border border-espresso/20 object-cover"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <label className="relative flex min-h-28 flex-1 flex-col items-center justify-center gap-2 border border-dashed border-espresso/60 px-4 py-4 text-center text-[0.9375rem] font-medium transition-colors duration-300 hover:border-espresso hover:bg-lino has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-espresso">
            <input
              ref={input}
              type="file"
              accept="image/*"
              name="inspiracion"
              aria-describedby={noteId}
              onChange={pick}
              className="sr-only"
            />
            <ImagePlus size={24} strokeWidth={1.4} aria-hidden />
            <span aria-live="polite">{prompt}</span>
          </label>
          {image && (
            <button type="button" onClick={() => onChange('')} className="min-h-11 self-start text-sm">
              <span className={linkClass}>Quitar foto</span>
            </button>
          )}
        </div>
      </div>
      <p id={noteId} className="mt-3 text-sm text-espresso/80">
        Tu pedido avisará que tienes una foto de referencia. Al abrir WhatsApp, adjúntala en el chat.
      </p>
    </Group>
  )
}

interface GroupProps {
  title: string
  note?: ReactNode
  error?: string
  children: ReactNode
}

function Group({ title, note, error, children }: GroupProps) {
  const errorId = useId()
  return (
    <fieldset className="min-w-0" aria-describedby={error ? errorId : undefined}>
      <legend className="font-serif text-2xl leading-none">{title}</legend>
      {note && <p className="mt-2 text-sm text-espresso/80">{note}</p>}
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

/** Opción del diseñador; `Choice` pone el estilo y el control accesible. */
const Option = ({
  id,
  value,
  onChange,
  ...props
}: ChoiceGroup & { id: string; className: string; children: ReactNode }) => (
  <Choice {...props} value={id} checked={value === id} onChange={() => onChange(id)} />
)

const Chips = ({ options, ...group }: ChoiceGroup & { options: CakeOption[] }) => (
  <div className="flex flex-wrap gap-2.5">
    {options.map((option) => (
      <Option
        key={option.id}
        {...group}
        id={option.id}
        className="inline-flex min-h-12 items-center gap-2 px-4 text-[0.9375rem] font-medium"
      >
        {option.name}
        <Extra price={option.price} />
      </Option>
    ))}
  </div>
)

const Extra = ({ price }: { price: number | null }) => {
  const label = extraLabel(price)
  return label && <span className="text-sm font-normal opacity-80">{label}</span>
}
