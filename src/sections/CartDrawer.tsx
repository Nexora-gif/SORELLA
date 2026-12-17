import { ArrowLeft, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useCart } from '../cart/cart'
import { Button, ButtonLink, linkClass } from '../components/Button'
import { CakePreview } from '../components/CakePreview'
import { TextArea, TextField } from '../components/Field'
import { Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { Quantity } from '../components/Quantity'
import { store, texts } from '../config/store'
import { designLook, type CakeDesign } from '../lib/design'
import { closedDaysHint, storeNow } from '../lib/hours'
import { multiplyPrice, priceLabel } from '../lib/price'
import { goTo } from '../lib/scroll'
import { useForm } from '../lib/useForm'
import { validateDate, validateName, validatePhone } from '../lib/validation'
import {
  examplePricesNote,
  inspirationPhotos,
  METHOD_LABEL,
  orderMessage,
  totalLabel,
  whatsappUrl,
  type OrderForm,
} from '../lib/whatsapp'

type Step = 'cart' | 'checkout' | 'sent'

const EMPTY: OrderForm = {
  method: 'pickup',
  name: '',
  phone: '',
  address: '',
  date: '',
  notes: '',
}

const validate = (values: OrderForm) => ({
  name: validateName(values.name),
  phone: validatePhone(values.phone),
  address:
    values.method === 'delivery' && values.address.trim().length < 8
      ? 'Escribe la dirección completa para la entrega.'
      : undefined,
  date: validateDate(values.date, { mustBeOpen: true }),
})

const TITLES: Record<Step, string> = {
  cart: 'Tu pedido',
  checkout: 'Tus datos',
  sent: 'Casi listo',
}

interface Props {
  onEditDesign: (id: string, design: CakeDesign) => void
}

export function CartDrawer({ onEditDesign }: Props) {
  const cart = useCart()
  const [step, setStep] = useState<Step>('cart')
  const [sentUrl, setSentUrl] = useState('')
  const { values, errors, set, submit, form } = useForm(EMPTY, validate)

  // Un pedido vacío siempre vuelve al primer paso (p. ej. si se vació en otra pestaña).
  const isEmpty = cart.lines.length === 0
  const current: Step = isEmpty ? 'cart' : step
  const inspiration = inspirationPhotos(cart.lines)
  const priceNote = examplePricesNote(cart.lines)

  const close = () => {
    cart.close()
    if (step === 'sent') setStep('cart')
  }

  const send = submit((valid) => {
    const url = whatsappUrl(orderMessage(cart.lines, valid))
    window.open(url, '_blank', 'noopener')
    setSentUrl(url)
    setStep('sent')
  })

  return (
    <Overlay
      open={cart.isOpen}
      onClose={close}
      label={TITLES[current]}
      hidden={{ x: '100%' }}
      className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-crema"
    >
      <div className="flex h-18 shrink-0 items-center gap-1 border-b border-espresso/20 pr-3 pl-5 sm:pl-7">
        {current !== 'cart' && (
          <button
            type="button"
            onClick={() => setStep('cart')}
            aria-label="Volver al pedido"
            className="-ml-3 grid size-11 place-items-center"
          >
            <ArrowLeft size={20} strokeWidth={1.5} aria-hidden />
          </button>
        )}
        <h2 className="text-[2rem] leading-none tracking-tight">{TITLES[current]}</h2>
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar pedido"
          className="ml-auto grid size-11 place-items-center transition-colors duration-300 hover:bg-rosa"
        >
          <X size={21} strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      {isEmpty && (
        <div className="flex flex-1 flex-col items-start justify-center px-5 sm:px-7">
          <p className="font-serif text-4xl leading-tight tracking-tight">
            {texts.emptyCartTitle}
          </p>
          <p className="mt-3">Agrega algo del catálogo y aquí armamos tu pedido.</p>
          <Button
            className="mt-7"
            onClick={() => {
              close()
              goTo('catalogo')
            }}
          >
            {texts.heroPrimaryButton}
          </Button>
        </div>
      )}

      {!isEmpty && current === 'cart' && (
        <>
          <Body>
            <ul>
              {cart.lines.map(({ id, name, photo, quantity, unitPrice, details, design }) => (
                <li key={id} className="flex gap-4 border-b border-espresso/15 py-5">
                  {photo && (
                    <Photo photo={photo} sizes="88px" tag={false} className="h-28 w-22 shrink-0" />
                  )}
                  {design && (
                    <CakePreview still {...designLook(design)} className="h-28 w-22 shrink-0 bg-lino p-1" />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="text-[1.375rem] leading-tight font-medium">{name}</h3>
                    <p className="text-sm text-espresso/80">
                      {priceLabel(multiplyPrice(unitPrice, quantity))}
                    </p>
                    {details.length > 0 && (
                      <dl className="mt-2 text-sm leading-relaxed">
                        {details.map(({ label, value }) => (
                          <div key={label}>
                            <dt className="inline text-espresso/80">{label}: </dt>
                            <dd className="inline break-words">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {design?.inspiration && (
                      <p className="mt-2 flex items-center gap-2 text-sm">
                        <img src={design.inspiration} alt="" className="size-10 object-cover" />
                        Con foto de inspiración
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-3">
                      <Quantity
                        value={quantity}
                        productName={name}
                        onChange={(next) => cart.setQuantity(id, next)}
                      />
                      <div className="flex gap-3">
                        {design && (
                          <button
                            type="button"
                            onClick={() => onEditDesign(id, design)}
                            aria-label={`Editar ${name}`}
                            className="min-h-11 px-1 text-sm"
                          >
                            <span className={linkClass}>Editar</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => cart.remove(id)}
                          aria-label={`Quitar ${name}`}
                          className="min-h-11 px-1 text-sm"
                        >
                          <span className={linkClass}>Quitar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" onClick={cart.clear} className="my-3 min-h-11 text-sm">
              <span className={linkClass}>Vaciar pedido</span>
            </button>
          </Body>
          <Foot>
            <p className="flex items-baseline justify-between gap-4 font-medium">
              <span>Total</span>
              <span className="text-right">{totalLabel(cart.lines)}</span>
            </p>
            {priceNote && <p className="text-sm">{priceNote}</p>}
            <Notice />
            <Button className="w-full" onClick={() => setStep('checkout')}>
              Continuar
            </Button>
          </Foot>
        </>
      )}

      {current === 'checkout' && (
        <form ref={form} onSubmit={send} noValidate className="flex min-h-0 flex-1 flex-col">
          <Body>
            <fieldset className="pt-6">
              <legend className="sr-only">Modalidad</legend>
              <div className="grid grid-cols-2 border border-espresso/55">
                {(Object.keys(METHOD_LABEL) as OrderForm['method'][]).map((method) => (
                  <label
                    key={method}
                    className="grid min-h-14 place-items-center px-3 py-2 text-center text-sm leading-tight font-medium transition-colors duration-300 has-checked:bg-espresso has-checked:text-crema has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-espresso"
                  >
                    <input
                      type="radio"
                      name="modalidad"
                      value={method}
                      checked={values.method === method}
                      onChange={() => set('method', method)}
                      className="sr-only"
                    />
                    {METHOD_LABEL[method]}
                  </label>
                ))}
              </div>
              {values.method === 'pickup' && (
                <p className="mt-3 text-sm text-espresso/80">
                  Te esperamos en {store.address.street}, {store.address.neighborhood}.
                </p>
              )}
            </fieldset>

            <div className="mt-7 grid gap-6 pb-8">
              <TextField
                label="Nombre"
                name="nombre"
                autoComplete="name"
                value={values.name}
                error={errors.name}
                onChange={(e) => set('name', e.target.value)}
              />
              <TextField
                label="Teléfono"
                name="telefono"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                error={errors.phone}
                hint="10 dígitos"
                onChange={(e) => set('phone', e.target.value)}
              />
              {values.method === 'delivery' && (
                <TextArea
                  label="Dirección de entrega"
                  name="direccion"
                  autoComplete="street-address"
                  rows={2}
                  value={values.address}
                  error={errors.address}
                  hint="Calle, número, colonia y una referencia"
                  onChange={(e) => set('address', e.target.value)}
                />
              )}
              <TextField
                label={values.method === 'delivery' ? 'Fecha de entrega' : 'Fecha para recoger'}
                name="fecha"
                type="date"
                min={storeNow().date}
                value={values.date}
                error={errors.date}
                hint={closedDaysHint()}
                onChange={(e) => set('date', e.target.value)}
              />
              <TextArea
                label="Observaciones"
                name="observaciones"
                optional
                rows={2}
                value={values.notes}
                hint={texts.orderNotesHint}
                onChange={(e) => set('notes', e.target.value)}
              />
            </div>
          </Body>
          <Foot>
            <Notice />
            <Button type="submit" className="w-full">
              Enviar pedido por WhatsApp
            </Button>
          </Foot>
        </form>
      )}

      {current === 'sent' && (
        <div className="flex flex-1 flex-col justify-center overflow-y-auto px-5 py-8 sm:px-7">
          <p className="font-serif text-4xl leading-tight tracking-tight" role="status">
            Tu pedido está escrito en WhatsApp. Solo falta que lo envíes.
          </p>
          <p className="mt-4">
            {store.name} te responde por ahí para confirmar disponibilidad y cotización.
          </p>
          {inspiration.length > 0 && (
            <div className="mt-6 flex items-center gap-4 bg-lino p-4">
              <div className="flex shrink-0 gap-1.5">
                {inspiration.slice(0, 2).map((image, i) => (
                  <img key={i} src={image} alt="" className="size-16 object-cover" />
                ))}
              </div>
              <p className="text-sm leading-relaxed">
                <strong className="font-medium">Adjunta tu foto en el chat.</strong> WhatsApp no deja
                que la página la envíe por ti.
              </p>
            </div>
          )}
          <div className="mt-8 grid gap-3">
            <ButtonLink href={sentUrl} target="_blank" rel="noreferrer">
              Abrir WhatsApp de nuevo
            </ButtonLink>
            <Button
              variant="outline"
              onClick={() => {
                close()
                cart.clear()
              }}
            >
              Ya lo envié, vaciar pedido
            </Button>
          </div>
        </div>
      )}
    </Overlay>
  )
}

const Notice = () => (
  <p className="text-sm leading-relaxed text-espresso/80">
    Tu pedido queda sujeto a confirmación de disponibilidad y cotización por {store.name}.
  </p>
)

const Body = ({ children }: { children: ReactNode }) => (
  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7">{children}</div>
)

const Foot = ({ children }: { children: ReactNode }) => (
  <div className="grid shrink-0 gap-3 bg-lino px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
    {children}
  </div>
)
