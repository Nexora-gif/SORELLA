import { m, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { seda } from '../lib/motion'

const viewport = { once: true, amount: 0.2 } as const

/** Entrada suave para bloques de texto y tarjetas. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: seda, delay }}
    >
      {children}
    </m.div>
  )
}

const line: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
}
const word: Variants = {
  hidden: { y: '110%' },
  shown: { y: 0, transition: { duration: 1, ease: seda } },
}

/** Titular cuyas palabras suben desde detrás de una línea invisible. */
export function RevealHeading({
  text,
  className = '',
  as = 'h2',
}: {
  text: string
  className?: string
  as?: 'h2' | 'h3'
}) {
  const Tag = as
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <m.span
        aria-hidden
        className="block"
        variants={line}
        initial="hidden"
        whileInView="shown"
        viewport={viewport}
      >
        {text.split(' ').map((part, index) => (
          <span key={index}>
            <span className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] align-bottom">
              <m.span className="inline-block" variants={word}>
                {part}
              </m.span>
            </span>{' '}
          </span>
        ))}
      </m.span>
    </Tag>
  )
}

const frame: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease: seda } },
}

/** Fotografía que se descubre de abajo hacia arriba. */
export function RevealPhoto({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      <m.div variants={frame} className="size-full">
        {children}
      </m.div>
    </m.div>
  )
}
