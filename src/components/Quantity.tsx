import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '../cart/cart'

interface Props {
  value: number
  onChange: (value: number) => void
  productName: string
}

const button =
  'grid size-11 place-items-center transition-colors duration-300 hover:bg-rosa disabled:opacity-35 disabled:hover:bg-transparent'

export const Quantity = ({ value, onChange, productName }: Props) => (
  <div className="inline-flex items-center border border-espresso/55" role="group" aria-label={`Cantidad de ${productName}`}>
    <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Quitar uno">
      <Minus size={16} strokeWidth={1.5} aria-hidden />
    </button>
    <span className="w-8 text-center tabular-nums" aria-live="polite">
      {value}
    </span>
    <button type="button" className={button} disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)} aria-label="Agregar uno">
      <Plus size={16} strokeWidth={1.5} aria-hidden />
    </button>
  </div>
)
