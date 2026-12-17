import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { CartProvider } from './cart/CartProvider'
import type { Product } from './config/store'
import { goTo } from './lib/scroll'
import { structuredData } from './lib/structuredData'
import { CartDrawer } from './sections/CartDrawer'
import { Catalog, type CategoryFilter } from './sections/Catalog'
import { Celebration } from './sections/Celebration'
import { Creations } from './sections/Creations'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { House } from './sections/House'
import { ProductDialog } from './sections/ProductDialog'
import { Universe } from './sections/Universe'

export default function App() {
  const [category, setCategory] = useState<CategoryFilter>('todos')
  const [product, setProduct] = useState<Product | null>(null)

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <CartProvider>
          <a
            href="#catalogo"
            className="fixed top-2 left-2 z-50 -translate-y-20 bg-crema px-4 py-3 text-espresso focus:translate-y-0"
          >
            Saltar al catálogo
          </a>
          <Header />
          <main>
            <Hero />
            <Creations
              onChoose={(id) => {
                setCategory(id)
                goTo('catalogo')
              }}
            />
            <Catalog category={category} onCategory={setCategory} onSelect={setProduct} />
            <Celebration />
            <House />
            <Universe />
          </main>
          <Footer />
          <ProductDialog product={product} onClose={() => setProduct(null)} />
          <CartDrawer />
          <script type="application/ld+json">{structuredData}</script>
        </CartProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
