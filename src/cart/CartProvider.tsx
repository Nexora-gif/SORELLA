import { useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { products } from '../config/store'
import { CartContext, cartReducer, parseCart, STORAGE_KEY, type CartContextValue } from './cart'

const readStorage = () => {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    return {} // almacenamiento bloqueado: el pedido vive solo en memoria
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, readStorage)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // sin almacenamiento disponible
    }
  }, [items])

  // Mantiene el mismo pedido si el sitio está abierto en varias pestañas.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue !== event.oldValue) {
        dispatch({ type: 'replace', items: parseCart(event.newValue) })
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(items).flatMap(([id, quantity]) => {
      const product = products.find((candidate) => candidate.id === id)
      return product ? [{ product, quantity }] : []
    })
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      add: (id, quantity = 1) => dispatch({ type: 'add', id, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: 'set', id, quantity }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }
  }, [items, isOpen])

  return <CartContext value={value}>{children}</CartContext>
}
