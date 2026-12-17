import type { ReactNode } from 'react'

interface Props {
  type?: 'radio' | 'checkbox'
  name: string
  value: string
  checked: boolean
  onChange: () => void
  invalid?: boolean
  className?: string
  children: ReactNode
}

/** Opción con forma de botón: se rellena al elegirla y se maneja con teclado. */
export const Choice = ({
  type = 'radio',
  name,
  value,
  checked,
  onChange,
  invalid,
  className = '',
  children,
}: Props) => (
  <label
    className={`relative border border-espresso/55 transition-colors duration-300 hover:border-espresso has-checked:border-espresso has-checked:bg-espresso has-checked:text-crema has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-espresso has-aria-invalid:border-error ${className}`}
  >
    <input
      type={type}
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      aria-invalid={invalid || undefined}
      className="sr-only"
    />
    {children}
  </label>
)
