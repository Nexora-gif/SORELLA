import { formatPrice, PRICE_PENDING } from './format'

/** Lo que ya se puede sumar y si todavía falta algo por cotizar. */
export interface Price {
  known: number
  pending: boolean
}

export const toPrice = (amount: number | null): Price => ({
  known: amount ?? 0,
  pending: amount === null,
})

export const sumPrices = (prices: Price[]): Price => ({
  known: prices.reduce((total, price) => total + price.known, 0),
  pending: prices.some((price) => price.pending),
})

export const multiplyPrice = ({ known, pending }: Price, quantity: number): Price => ({
  known: known * quantity,
  pending,
})

export function priceLabel({ known, pending }: Price, whenPending = PRICE_PENDING) {
  if (!pending) return formatPrice(known)
  return known > 0 ? `${formatPrice(known)} + por confirmar` : whenPending
}
