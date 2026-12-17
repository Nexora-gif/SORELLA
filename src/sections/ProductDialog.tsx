import { X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../cart/cart'
import { Button } from '../components/Button'
import { Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { Quantity } from '../components/Quantity'
import { VariantPicker } from '../components/VariantPicker'
import { categories, texts, type Product } from '../config/store'
import { itemId, variantsOf } from '../lib/products'

export interface Selection {
  product: Product
  /** Versión que ya estaba elegida en el catálogo. */
  variantId: string
}

export function ProductDialog({ selection, onClose }: { selection: Selection | null; onClose: () => void }) {
  return (
    <Overlay
      open={selection !== null}
      onClose={onClose}
      label={selection?.product.name ?? 'Producto'}
      hidden={{ y: 48, opacity: 0 }}
      className="absolute inset-x-0 bottom-0 max-h-[94dvh] overflow-y-auto overscroll-contain bg-crema md:inset-0 md:m-auto md:h-fit md:max-h-[90dvh] md:w-[min(64rem,92vw)]"
    >
      {selection && <Detail {...selection} onClose={onClose} />}
    </Overlay>
  )
}

function Detail({ product, variantId: initial, onClose }: Selection & { onClose: () => void }) {
  const { add, open } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [variantId, setVariantId] = useState(initial)
  const variants = variantsOf(product)
  const variant = variants.find(({ id }) => id === variantId) ?? variants[0]
  const category = categories.find(({ id }) => id === product.category)

  return (
    <div className="md:grid md:grid-cols-2">
      <Photo
        photo={product.photo}
        sizes="(min-width: 48rem) 32rem, 100vw"
        className="aspect-[5/4] md:aspect-auto md:min-h-[min(36rem,90dvh)]"
      />
      <div className="flex flex-col p-6 md:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3 right-3 z-10 grid size-11 place-items-center bg-crema transition-colors duration-300 hover:bg-rosa"
        >
          <X size={20} strokeWidth={1.5} aria-hidden />
        </button>

        <div className="md:my-auto">
          <p className="text-sm text-espresso/80">{category?.name}</p>
          <h2 className="mt-2 text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.98] tracking-tight">{product.name}</h2>
          <p className="mt-4 text-lg leading-relaxed">{product.description}</p>
          <VariantPicker product={product} value={variant.id} onChange={setVariantId} className="mt-6 max-w-sm" />

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Quantity value={quantity} onChange={setQuantity} productName={product.name} />
            <Button
              className="flex-1 whitespace-nowrap"
              onClick={() => {
                add(itemId(product, variant), quantity)
                onClose()
                open()
              }}
            >
              Agregar al pedido
            </Button>
          </div>
          <p className="mt-6 text-sm text-espresso/80">
            {texts.allergyNote}
          </p>
        </div>
      </div>
    </div>
  )
}
