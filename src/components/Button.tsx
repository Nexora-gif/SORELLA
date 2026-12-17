import type { ComponentProps } from 'react'

const base =
  'group/boton relative isolate inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden px-7 py-3 text-[0.9375rem] font-medium transition-[color,scale] duration-500 ease-seda active:scale-[0.98] disabled:opacity-50 ' +
  // El color nuevo sube como un telón al pasar el cursor.
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-seda before:content-[''] hover:before:scale-y-100"

const variants = {
  solid: 'bg-espresso text-crema before:bg-rosa hover:text-espresso',
  light: 'bg-crema text-espresso before:bg-rosa',
  outline: 'border border-espresso text-espresso before:bg-espresso hover:text-crema',
  ghostLight: 'border border-crema/70 text-crema before:bg-crema hover:text-espresso',
}

type Variant = keyof typeof variants

export const Button = ({
  variant = 'solid',
  className = '',
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) => (
  <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props} />
)

export const ButtonLink = ({
  variant = 'solid',
  className = '',
  ...props
}: ComponentProps<'a'> & { variant?: Variant }) => (
  <a className={`${base} ${variants[variant]} ${className}`} {...props} />
)

/** Enlace de texto con subrayado que se vuelve a trazar al pasar el cursor. */
export const linkClass =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-seda hover:bg-[length:0%_1px] hover:bg-[position:100%_100%]'
