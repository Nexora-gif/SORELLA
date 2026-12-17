import type { OrderLine } from '../cart/cart'
import { cakeDesigner, celebrationEvents, celebrationNeeds, store, tasting } from '../config/store'
import { formatDate } from './format'
import { multiplyPrice, priceLabel, sumPrices } from './price'
import { nationalPhone } from './validation'

export interface OrderForm {
  method: 'pickup' | 'delivery'
  name: string
  phone: string
  address: string
  date: string
  notes: string
}

export interface QuoteForm {
  event: string
  needs: string[]
  date: string
  guests: string
  name: string
  phone: string
  details: string
}

export interface TastingRequest {
  date: string
  slot: string
  mode: string
  name: string
  phone: string
  details: string
}

export const METHOD_LABEL: Record<OrderForm['method'], string> = {
  pickup: 'Recoger en establecimiento',
  delivery: 'Entrega a domicilio',
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${store.whatsapp.number}?text=${encodeURIComponent(message)}`

export const totalLabel = (lines: OrderLine[]) =>
  priceLabel(
    sumPrices(lines.map(({ unitPrice, quantity }) => multiplyPrice(unitPrice, quantity))),
    'Por confirmar',
  )

/** Aviso mientras config.js siga con los precios de muestra del diseñador. */
export const examplePricesNote = (lines: OrderLine[]) =>
  cakeDesigner.examplePrices && lines.some(({ design }) => design)
    ? 'El precio del pastel diseñado es un ejemplo; falta la cotización final.'
    : null

export const inspirationPhotos = (lines: OrderLine[]) =>
  lines.flatMap(({ design }) => design?.inspiration || [])

const field = (label: string, value: string) => (value.trim() ? `*${label}:* ${value.trim()}` : null)

const compose = (lines: (string | null)[]) => lines.filter((line) => line !== null).join('\n')

export function orderMessage(lines: OrderLine[], form: OrderForm) {
  const note = examplePricesNote(lines)
  return compose([
    `Hola ${store.name}, quiero hacer un pedido.`,
    '',
    '*Mi pedido*',
    ...lines.flatMap(({ name, quantity, unitPrice, details, design }) => [
      `• ${quantity} x ${name} (${priceLabel(multiplyPrice(unitPrice, quantity))})`,
      ...details.map(({ label, value }) => `   ${label}: ${value}`),
      ...(design?.inspiration
        ? ['   *Imagen de referencia:* adjunté una foto, lista para enviar en este chat']
        : []),
    ]),
    `*Total:* ${totalLabel(lines)}`,
    note && `_${note}_`,
    '',
    '*Mis datos*',
    field('Modalidad', METHOD_LABEL[form.method]),
    field('Nombre', form.name),
    field('Teléfono', nationalPhone(form.phone)),
    form.method === 'delivery' ? field('Dirección', form.address) : null,
    field('Fecha', formatDate(form.date)),
    field('Observaciones', form.notes),
    '',
    `Entiendo que el pedido queda sujeto a confirmación de disponibilidad y cotización por ${store.name}.`,
  ])
}

const nameOf = (options: { id: string; name: string }[], id: string) =>
  options.find((option) => option.id === id)?.name ?? ''

export function quoteMessage(form: QuoteForm) {
  return compose([
    `Hola ${store.name}, quiero cotizar un pedido para evento.`,
    '',
    field('Tipo de evento', nameOf(celebrationEvents, form.event)),
    field('Fecha', formatDate(form.date)),
    field('Invitados', form.guests),
    '',
    '*Necesito*',
    ...celebrationNeeds.filter(({ id }) => form.needs.includes(id)).map(({ name }) => `• ${name}`),
    '',
    field('Nombre', form.name),
    field('WhatsApp', nationalPhone(form.phone)),
    field('Detalles', form.details),
  ])
}

export function tastingMessage(form: TastingRequest) {
  return compose([
    `Hola ${store.name}, quiero agendar una cita de degustación.`,
    '',
    field('Fecha preferida', formatDate(form.date)),
    field('Horario', nameOf(tasting.slots, form.slot)),
    field('Modalidad', nameOf(tasting.modes, form.mode)),
    '',
    field('Nombre', form.name),
    field('WhatsApp', nationalPhone(form.phone)),
    field('Me gustaría probar o platicar', form.details),
    '',
    '¿Tienen disponible ese horario?',
  ])
}
