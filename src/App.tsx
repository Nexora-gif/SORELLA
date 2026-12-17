import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { useCart } from './cart/cart'
import { CartProvider } from './cart/CartProvider'
import { EMPTY_DESIGN, fitTiers, type CakeDesign } from './lib/design'
import { goTo } from './lib/scroll'
import { structuredData } from './lib/structuredData'
import { CakeDesigner } from './sections/CakeDesigner'
import { CartDrawer } from './sections/CartDrawer'
import { Catalog, type CategoryFilter } from './sections/Catalog'
import { Celebration } from './sections/Celebration'
import { Creations } from './sections/Creations'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { House } from './sections/House'
import { ProductDialog, type Selection } from './sections/ProductDialog'
import { Universe } from './sections/Universe'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <CartProvider>
          <Site />
          <script type="application/ld+json">{structuredData}</script>
        </CartProvider>
      </MotionConfig>
    </LazyMotion>
  )
}

interface DesignerState {
  open: boolean
  /** id del pastel del pedido que se edita; null si es uno nuevo. */
  editingId: string | null
  design: CakeDesign
}

function Site() {
  const cart = useCart()
  const [category, setCategory] = useState<CategoryFilter>('todos')
  const [selection, setSelection] = useState<Selection | null>(null)
  const [designer, setDesigner] = useState<DesignerState>({
    open: false,
    editingId: null,
    design: EMPTY_DESIGN,
  })

  // Si se cerró a medias, el pastel nuevo sigue como se quedó.
  const startDesign = () =>
    setDesigner((current) => ({
      open: true,
      editingId: null,
      design: current.editingId ? EMPTY_DESIGN : current.design,
    }))

  return (
    <>
      <a
        href="#catalogo"
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-crema px-4 py-3 text-espresso focus:translate-y-0"
      >
        Saltar al catálogo
      </a>
      <Header />
      <main>
        <Hero onDesign={startDesign} />
        <Creations
          onChoose={(id) => {
            setCategory(id)
            goTo('catalogo')
          }}
        />
        <Catalog
          category={category}
          onCategory={setCategory}
          onSelect={(product, variantId) => setSelection({ product, variantId })}
          onDesign={startDesign}
        />
        <Celebration onDesign={startDesign} />
        <House />
        <Universe />
      </main>
      <Footer />

      <ProductDialog selection={selection} onClose={() => setSelection(null)} />
      <CakeDesigner
        {...designer}
        onChange={(patch) =>
          setDesigner((current) => ({ ...current, design: fitTiers({ ...current.design, ...patch }) }))
        }
        onClose={() => setDesigner((current) => ({ ...current, open: false }))}
        onSaved={() => {
          setDesigner({ open: false, editingId: null, design: EMPTY_DESIGN })
          cart.open()
        }}
      />
      <CartDrawer
        onEditDesign={(editingId, design) => {
          cart.close()
          setDesigner({ open: true, editingId, design })
        }}
      />
    </>
  )
}
