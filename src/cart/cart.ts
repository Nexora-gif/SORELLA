import { createContext, useContext } from 'react'
import { products, store } from '../config/store'
import { normalize } from '../lib/format'
import type { OrderLine } from '../lib/whatsapp'

export const MAX_QUANTITY = 99
/** Propia de cada negocio, para no mezclar pedidos entre sitios del mismo dominio. */
export const STORAGE_KEY = `${normalize(store.name).replace(/\W+/g, '-')}:pedido:v1`

/** id de producto → cantidad */
export type CartItems = Record<string, number>

export type CartAction =
  | { type: 'add'; id: string; quantity: number }
  | { type: 'set'; id: string; quantity: number }
  | { type: 'remove'; id: string }
  | { type: 'clear' }
  | { type: 'replace'; items: CartItems }

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)))

export function cartReducer(items: CartItems, action: CartAction): CartItems {
  switch (action.type) {
    case 'add':
      return { ...items, [action.id]: clamp((items[action.id] ?? 0) + action.quantity) }
    case 'set':
      return { ...items, [action.id]: clamp(action.quantity) }
    case 'remove': {
      const next = { ...items }
      delete next[action.id]
      return next
    }
    case 'clear':
      return {}
    case 'replace':
      return action.items
  }
}

/** Lee el pedido guardado y descarta datos dañados o productos que ya no existen. */
export function parseCart(raw: string | null): CartItems {
  if (!raw) return {}
  try {
    const data: unknown = JSON.parse(raw)
    if (typeof data !== 'object' || data === null) return {}
    const known = new Set(products.map((product) => product.id))
    return Object.fromEntries(
      Object.entries(data)
        .filter(
          (entry): entry is [string, number] =>
            known.has(entry[0]) && Number.isFinite(entry[1]) && entry[1] >= 1,
        )
        .map(([id, quantity]) => [id, clamp(quantity)]),
    )
  } catch {
    return {}
  }
}

export interface CartContextValue {
  lines: OrderLine[]
  count: number
  add: (id: string, quantity?: number) => void
  setQuantity: (id: string, quantity: number) => void
  remove: (id: string) => void
  clear: () => void
  isOpen: boolean
  open: () => void
  close: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return cart
}
