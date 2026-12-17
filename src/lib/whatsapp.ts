import type { OrderLine } from '../cart/cart'
import { cakeDesigner, store } from '../config/store'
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

export interface CelebrationForm {
  name: string
  phone: string
  date: string
  guests: string
  style: string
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

export function celebrationMessage(eventName: string, form: CelebrationForm) {
  return compose([
    `Hola ${store.name}, quiero cotizar algo especial.`,
    '',
    field('Celebración', eventName),
    field('Nombre', form.name),
    field('WhatsApp', nationalPhone(form.phone)),
    field('Fecha', formatDate(form.date)),
    field('Invitados', form.guests),
    field('Estilo', form.style),
    field('Detalles', form.details),
  ])
}
