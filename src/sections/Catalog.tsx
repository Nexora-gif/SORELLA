import { AnimatePresence, m } from 'framer-motion'
import { Check, Plus, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/cart'
import { Button } from '../components/Button'
import { Photo } from '../components/Photo'
import { RevealHeading } from '../components/Reveal'
import { VariantPicker } from '../components/VariantPicker'
import { categories, products, texts, type Product } from '../config/store'
import { normalize, plural } from '../lib/format'
import { seda } from '../lib/motion'
import { itemId, itemName, variantsOf } from '../lib/products'

/** id de una categoría, o 'todos'. */
export type CategoryFilter = string

const FILTERS: { id: CategoryFilter; name: string }[] = [{ id: 'todos', name: 'Todos' }, ...categories]

const searchable = new Map(
  products.map((product) => {
    const category = categories.find(({ id }) => id === product.category)
    const variants = variantsOf(product).map(({ name }) => name)
    return [
      product.id,
      normalize([product.name, product.description, category?.name, ...variants].join(' ')),
    ]
  }),
)

interface Props {
  category: CategoryFilter
  onCategory: (category: CategoryFilter) => void
  onSelect: (product: Product, variantId: string) => void
  onDesign: () => void
}

export function Catalog({ category, onCategory, onSelect, onDesign }: Props) {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const terms = normalize(query).split(/\s+/).filter(Boolean)
  const results = products.filter(
    (product) =>
      (category === 'todos' || product.category === category) &&
      terms.every((term) => searchable.get(product.id)?.includes(term)),
  )

  const groups = categories
    .map(({ id, name }) => ({ id, name, items: results.filter((product) => product.category === id) }))
    .filter(({ items }) => items.length > 0)

  const reset = () => {
    setQuery('')
    onCategory('todos')
    input.current?.focus()
  }

  return (
    <section
      id="catalogo"
      tabIndex={-1}
      aria-label="Catálogo"
      className="mx-auto max-w-[100rem] px-5 pb-28 sm:px-6 lg:px-10 lg:pb-40"
    >
      <div className="border-t border-espresso/25 pt-16 lg:pt-20">
        <RevealHeading text={texts.catalogTitle} className="titular" />

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar por categoría"
            className="-mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {FILTERS.map((filter) => {
              const active = filter.id === category
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategory(filter.id)}
                  className={`min-h-11 shrink-0 border-b-2 whitespace-nowrap transition-colors duration-300 focus-visible:outline-offset-[-2px] ${
                    active ? 'border-champagne font-medium' : 'border-transparent text-espresso/80 hover:border-rosa hover:text-espresso'
                  }`}
                >
                  {filter.name}
                </button>
              )
            })}
          </div>

          <div className="relative lg:w-80">
            <Search size={18} strokeWidth={1.5} aria-hidden className="absolute top-1/2 left-0 -translate-y-1/2" />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Buscar en el catálogo"
              placeholder={texts.searchPlaceholder}
              className="h-12 w-full rounded-none border-b border-espresso/55 bg-transparent pr-11 pl-8 placeholder:text-espresso/70 focus:border-espresso focus:shadow-[0_1px_0_0_var(--color-espresso)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Borrar búsqueda"
                onClick={() => {
                  setQuery('')
                  input.current?.focus()
                }}
                className="absolute top-0.5 right-0 grid size-11 place-items-center"
              >
                <X size={18} strokeWidth={1.5} aria-hidden />
              </button>
            )}
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          {plural(results.length, 'producto encontrado', 'productos encontrados')}
        </p>

        {results.length > 0 ? (
          <>
            {groups.map(({ id, name, items }) => (
              <div key={id} className="mt-12 lg:mt-16">
                {/* Con una sola categoría elegida, el filtro ya dice cuál es. */}
                <h3
                  className={
                    category === 'todos'
                      ? 'mb-7 border-b border-espresso/25 pb-3 text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-tight'
                      : 'sr-only'
                  }
                >
                  {name}
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:gap-y-14 xl:grid-cols-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {items.map((product) => (
                      <m.li
                        key={product.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.6, ease: seda }}
                      >
                        <ProductCard product={product} onSelect={(variantId) => onSelect(product, variantId)} />
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            ))}
            {terms.length === 0 && (
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={onDesign}
                className="mt-14 flex w-full flex-wrap items-end justify-between gap-x-10 gap-y-6 bg-rosa p-6 text-left transition-colors duration-500 hover:bg-espresso hover:text-crema sm:p-10 lg:mt-20"
              >
                <span className="max-w-[16ch] font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-tight">
                  {texts.customTileTitle}
                </span>
                <span className="font-medium underline underline-offset-4">{texts.customTileLink}</span>
              </button>
            )}
          </>
        ) : (
          <div className="mt-16 max-w-xl">
            <p className="font-serif text-4xl leading-tight">No encontramos “{query.trim()}” en esta selección.</p>
            <p className="mt-3">Prueba con otra palabra, o diseña un pastel a tu gusto.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={reset}>Ver todo el catálogo</Button>
              <Button variant="outline" aria-haspopup="dialog" onClick={onDesign}>
                {texts.heroSecondaryButton}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({ product, onSelect }: { product: Product; onSelect: (variantId: string) => void }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const variants = variantsOf(product)
  const [variantId, setVariantId] = useState(variants[0].id)
  const variant = variants.find(({ id }) => id === variantId) ?? variants[0]
  const name = itemName(product, variant)

  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(timer)
  }, [added])

  return (
    <article className="group relative flex h-full flex-col">
      <Photo
        photo={product.photo}
        sizes="(min-width: 80rem) 24vw, (min-width: 48rem) 32vw, 48vw"
        className="aspect-[4/5]"
        imgClassName="transition-transform duration-[1400ms] ease-seda group-hover:scale-[1.04]"
      />
      <h4 className="mt-4 font-serif text-[clamp(1.375rem,1.9vw,1.75rem)] leading-[1.1] font-medium tracking-tight">
        {/* El enlace cubre toda la tarjeta; el botón de agregar queda por encima. */}
        <button type="button" onClick={() => onSelect(variant.id)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0">
          {product.name}
        </button>
      </h4>
      <div className="mt-auto pt-3">
        <VariantPicker
          product={product}
          value={variant.id}
          onChange={setVariantId}
          className={variants.length > 1 ? 'relative z-10 mb-2.5' : 'mb-3'}
        />
        <button
          type="button"
          onClick={() => {
            add(itemId(product, variant))
            setAdded(true)
          }}
          aria-label={`Agregar ${name} al pedido`}
          className={`relative z-10 flex min-h-11 w-full items-center justify-center gap-2 border px-2 text-sm font-medium transition-colors duration-300 ${
            added ? 'border-rosa bg-rosa' : 'border-espresso/55 hover:border-espresso hover:bg-espresso hover:text-crema'
          }`}
        >
          {added ? <Check size={16} strokeWidth={1.75} aria-hidden /> : <Plus size={16} strokeWidth={1.75} aria-hidden className="max-sm:hidden" />}
          {added ? 'Agregado' : 'Agregar al pedido'}
        </button>
        <span role="status" className="sr-only">
          {added ? `${name} agregado al pedido` : ''}
        </span>
      </div>
    </article>
  )
}
