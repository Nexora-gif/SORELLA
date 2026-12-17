import { useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import {
  CartContext,
  cartLines,
  cartReducer,
  EMPTY_CART,
  parseCart,
  STORAGE_KEY,
  type CartContextValue,
} from './cart'

const readStorage = () => {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    return EMPTY_CART // almacenamiento bloqueado: el pedido vive solo en memoria
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, readStorage)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Sin espacio: se guarda el pedido sin las fotos de inspiración, que son lo que más pesa.
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(state, (key, value) => (key === 'inspiration' ? '' : value)),
        )
      } catch {
        // almacenamiento bloqueado
      }
    }
  }, [state])

  // Mantiene el mismo pedido si el sitio está abierto en varias pestañas.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue !== event.oldValue) {
        dispatch({ type: 'replace', state: parseCart(event.newValue) })
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const value = useMemo<CartContextValue>(() => {
    const lines = cartLines(state)
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      add: (id, quantity = 1) => dispatch({ type: 'add', id, quantity }),
      saveDesign: (design, id) =>
        dispatch({ type: 'saveDesign', id: id ?? `pastel-${Date.now().toString(36)}`, design }),
      setQuantity: (id, quantity) => dispatch({ type: 'set', id, quantity }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }
  }, [state, isOpen])

  return <CartContext value={value}>{children}</CartContext>
}
