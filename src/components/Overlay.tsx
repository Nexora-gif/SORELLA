import { AnimatePresence, m, type TargetAndTransition } from 'framer-motion'
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { seda } from '../lib/motion'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  /** Clases del panel: posición, tamaño y color. */
  className: string
  /** Estado del panel fuera de pantalla. */
  hidden: TargetAndTransition
}

/** Panel modal accesible: atrapa el foco, cierra con Escape y bloquea el scroll. */
export function Overlay({ open, onClose, label, children, className, hidden }: Props) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    const root = document.documentElement
    // Compensa la barra de scroll para que la página no salte al bloquearla.
    root.style.setProperty('--barra', `${window.innerWidth - root.clientWidth}px`)
    root.style.overflow = 'hidden'
    panel.current?.focus({ preventScroll: true })

    return () => {
      root.style.overflow = ''
      root.style.removeProperty('--barra')
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open])

  // Si el botón con el foco desaparece (quitar, vaciar, cambiar de paso), el foco vuelve al panel.
  useEffect(() => {
    if (open && document.activeElement === document.body) {
      panel.current?.focus({ preventScroll: true })
    }
  })

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !panel.current) return

    const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (element) => element.getClientRects().length > 0,
    )
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || active === panel.current)) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" onKeyDown={onKeyDown}>
          <m.div
            className="absolute inset-0 bg-espresso/55"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <m.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            className={`outline-none ${className}`}
            initial={hidden}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={{ ...hidden, transition: { duration: 0.35, ease: seda } }}
            transition={{ duration: 0.6, ease: seda }}
          >
            {children}
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
