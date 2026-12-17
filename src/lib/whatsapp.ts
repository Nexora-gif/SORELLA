import { store, type Product } from '../config/store'
import { formatDate, formatPrice } from './format'
import { nationalPhone } from './validation'

export interface OrderLine {
  product: Product
  quantity: number
}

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

/** Suma solo lo que ya tiene precio e indica si falta algo por cotizar. */
export function orderTotal(lines: OrderLine[]) {
  const priced = lines.filter((line) => line.product.price !== null)
  return {
    subtotal: priced.reduce((sum, line) => sum + (line.product.price ?? 0) * line.quantity, 0),
    hasPriced: priced.length > 0,
    hasPending: priced.length < lines.length,
  }
}

export function totalLabel(lines: OrderLine[]) {
  const { subtotal, hasPriced, hasPending } = orderTotal(lines)
  if (!hasPriced) return 'Por confirmar'
  return hasPending ? `${formatPrice(subtotal)} + productos por confirmar` : formatPrice(subtotal)
}

const field = (label: string, value: string) => (value.trim() ? `*${label}:* ${value.trim()}` : null)

const compose = (lines: (string | null)[]) => lines.filter((line) => line !== null).join('\n')

export function orderMessage(lines: OrderLine[], form: OrderForm) {
  return compose([
    `Hola ${store.name}, quiero hacer un pedido.`,
    '',
    '*Mi pedido*',
    ...lines.map(({ product, quantity }) => {
      const price =
        product.price === null ? formatPrice(null) : formatPrice(product.price * quantity)
      return `• ${quantity} x ${product.name} (${price})`
    }),
    `*Total:* ${totalLabel(lines)}`,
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
