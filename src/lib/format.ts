import { store } from '../config/store'

export const PRICE_PENDING = 'Precio por confirmar'

const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: store.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export const formatPrice = (price: number | null) =>
  price === null ? PRICE_PENDING : currency.format(price)

/** "2026-12-19" → "sábado, 19 de diciembre de 2026" (sin desfases de zona horaria). */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  )

/** Texto comparable: sin acentos ni mayúsculas. */
export const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
