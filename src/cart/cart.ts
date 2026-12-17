import { createContext, useContext } from 'react'
import { store, texts, type Photo } from '../config/store'
import {
  designDetails,
  designPrice,
  parseDesign,
  type CakeDesign,
} from '../lib/design'
import { normalize } from '../lib/format'
import { toPrice, type Price } from '../lib/price'
import { findItem, itemName } from '../lib/products'

export const MAX_QUANTITY = 99

/** Propia de cada negocio, para no mezclar pedidos entre sitios del mismo dominio. */
export const STORAGE_KEY = `${normalize(store.name).replace(/\W+/g, '-')}:pedido:v1`

export interface CartState {
  /** id de producto (con su versión, "latte:frio") o de pastel diseñado → cantidad */
  items: Record<string, number>
  /** id de pastel diseñado → elecciones del cliente */
  designs: Record<string, CakeDesign>
}

export interface OrderLine {
  id: string
  name: string
  /** Los pasteles diseñados no llevan foto: se dibujan con sus elecciones. */
  photo?: Photo
  unitPrice: Price
  quantity: number
  details: { label: string; value: string }[]
  /** Solo en pasteles diseñados: permite volver a editarlos. */
  design?: CakeDesign
}

export type CartAction =
  | { type: 'add'; id: string; quantity: number }
  | { type: 'set'; id: string; quantity: number }
  | { type: 'saveDesign'; id: string; design: CakeDesign }
  | { type: 'remove'; id: string }
  | { type: 'clear' }
  | { type: 'replace'; state: CartState }

export const EMPTY_CART: CartState = { items: {}, designs: {} }

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)))

const without = <T,>(record: Record<string, T>, id: string) =>
  Object.fromEntries(Object.entries(record).filter(([key]) => key !== id))

export function cartReducer(state: CartState, action: CartAction): CartState {
  const { items, designs } = state
  switch (action.type) {
    case 'add':
      return {
        items: { ...items, [action.id]: clamp((items[action.id] ?? 0) + action.quantity) },
        designs,
      }
    case 'set':
      return { items: { ...items, [action.id]: clamp(action.quantity) }, designs }
    case 'saveDesign':
      return {
        items: { ...items, [action.id]: items[action.id] ?? 1 },
        designs: { ...designs, [action.id]: action.design },
      }
    case 'remove':
      return { items: without(items, action.id), designs: without(designs, action.id) }
    case 'clear':
      return EMPTY_CART
    case 'replace':
      return action.state
  }
}

const isRecord = (data: unknown): data is Record<string, unknown> =>
  typeof data === 'object' && data !== null && !Array.isArray(data)

/** Lee el pedido guardado y descarta datos dañados o productos que ya no existen. */
export function parseCart(raw: string | null): CartState {
  if (!raw) return EMPTY_CART
  try {
    const data: unknown = JSON.parse(raw)
    if (!isRecord(data)) return EMPTY_CART
    // Los pedidos guardados antes del diseñador de pasteles eran solo { id: cantidad }.
    const savedItems = isRecord(data.items) ? data.items : data
    const savedDesigns = isRecord(data.designs) ? data.designs : {}

    const state: CartState = { items: {}, designs: {} }
    for (const [id, quantity] of Object.entries(savedItems)) {
      if (typeof quantity !== 'number' || !(quantity >= 1)) continue
      const design = parseDesign(savedDesigns[id])
      if (!design && !findItem(id)) continue
      state.items[id] = clamp(quantity)
      if (design) state.designs[id] = design
    }
    return state
  } catch {
    return EMPTY_CART
  }
}

export function cartLines({ items, designs }: CartState): OrderLine[] {
  return Object.entries(items).flatMap(([id, quantity]): OrderLine[] => {
    const design = designs[id]
    if (design) {
      return [
        {
          id,
          name: texts.designerProductName,
          unitPrice: designPrice(design),
          quantity,
          details: designDetails(design),
          design,
        },
      ]
    }
    const item = findItem(id)
    if (!item) return []
    const { product, variant } = item
    return [
      {
        id,
        name: itemName(product, variant),
        photo: product.photo,
        unitPrice: toPrice(variant.price),
        quantity,
        details: [],
      },
    ]
  })
}

export interface CartContextValue {
  lines: OrderLine[]
  count: number
  add: (id: string, quantity?: number) => void
  /** Guarda un pastel nuevo, o reemplaza el que se está editando. */
  saveDesign: (design: CakeDesign, id?: string | null) => void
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
