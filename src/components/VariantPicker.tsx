import { useId } from 'react'
import type { Product } from '../config/store'
import { formatPrice } from '../lib/format'
import { variantsOf } from '../lib/products'
import { Choice } from './Choice'

interface Props {
  product: Product
  value: string
  onChange: (variantId: string) => void
  className?: string
}

/** Precio del producto o, si hay varias versiones, el selector con el precio de cada una. */
export function VariantPicker({ product, value, onChange, className = '' }: Props) {
  const name = useId()
  const variants = variantsOf(product)

  if (variants.length === 1) {
    const [{ name: only, price }] = variants
    return (
      <p className={`text-[0.9375rem] font-medium ${className}`}>
        {formatPrice(price)}
        {only && <span className="font-normal text-espresso/80">, {only.toLowerCase()}</span>}
      </p>
    )
  }

  return (
    <fieldset className={`min-w-0 ${className}`}>
      <legend className="sr-only">Elige cómo quieres {product.name}</legend>
      <div className="flex">
        {variants.map((variant) => (
          <Choice
            key={variant.id}
            name={name}
            value={variant.id}
            checked={variant.id === value}
            onChange={() => onChange(variant.id)}
            className="-ml-px flex min-h-12 min-w-0 flex-1 flex-col justify-center px-2.5 py-1.5 text-sm leading-tight first:ml-0"
          >
            <span>{variant.name}</span>
            <span className="font-medium">{formatPrice(variant.price)}</span>
          </Choice>
        ))}
      </div>
    </fieldset>
  )
}
