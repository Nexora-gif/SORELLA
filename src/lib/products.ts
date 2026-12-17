import { products, type Product, type ProductVariant } from '../config/store'

/** Versiones de un producto; si no tiene, una sola sin nombre con su precio. */
export const variantsOf = (product: Product): ProductVariant[] =>
  product.variants ?? [{ id: '', name: '', price: product.price ?? null }]

/** Identifica en el pedido a un producto y su versión: "latte:frio". */
export const itemId = (product: Product, variant: ProductVariant) =>
  variant.id ? `${product.id}:${variant.id}` : product.id

const items = new Map(
  products.flatMap((product) =>
    variantsOf(product).map((variant) => [itemId(product, variant), { product, variant }] as const),
  ),
)

export const findItem = (id: string) => items.get(id)

/** "Latte, frío" o solo el nombre si no hay versiones. */
export const itemName = (product: Product, variant: ProductVariant) =>
  variant.name ? `${product.name}, ${variant.name.toLowerCase()}` : product.name
