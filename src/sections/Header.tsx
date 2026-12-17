import { m, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../cart/cart'
import { linkClass } from '../components/Button'
import { Overlay } from '../components/Overlay'
import { store, texts } from '../config/store'
import { plural } from '../lib/format'
import { goTo } from '../lib/scroll'

const LINKS = [
  { id: 'creaciones', label: 'Creaciones' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'celebraciones', label: 'Celebraciones' },
  { id: 'casa', label: texts.houseTitle },
]

const NavLink = ({ id, label }: { id: string; label: string }) => (
  <a href={`#${id}`} className="py-2 text-[0.9375rem]">
    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:100%_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 ease-seda hover:bg-[length:100%_1px] hover:bg-[position:0_100%]">
      {label}
    </span>
  </a>
)

export function Header() {
  const { count, open } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [pastHero, setPastHero] = useState(() => window.scrollY > window.innerHeight * 0.75)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setPastHero(y > window.innerHeight * 0.75))

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 right-[var(--barra,0px)] left-0 z-40 transition-colors duration-500 ${
        pastHero ? 'bg-crema text-espresso shadow-[0_1px_0_0_color-mix(in_srgb,var(--color-espresso)_12%,transparent)]' : 'text-crema'
      }`}
    >
      <div className="mx-auto grid h-16 max-w-[100rem] grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6 lg:px-10">
        <nav aria-label="Principal" className="hidden gap-8 lg:flex">
          {LINKS.slice(0, 2).map((link) => (
            <NavLink key={link.id} {...link} />
          ))}
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center lg:hidden"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={22} strokeWidth={1.5} aria-hidden />
        </button>

        <a
          href="#inicio"
          aria-label={`${store.name}, ir al inicio`}
          tabIndex={pastHero ? 0 : -1}
          className={`font-serif text-[1.75rem] leading-none tracking-[0.04em] transition-[opacity,translate] duration-500 ease-seda ${
            pastHero ? '' : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          {store.name}
        </a>

        <div className="flex items-center justify-end gap-8">
          <nav aria-label="Secundaria" className="hidden gap-8 lg:flex">
            {LINKS.slice(2).map((link) => (
              <NavLink key={link.id} {...link} />
            ))}
          </nav>
          <button
            type="button"
            className="relative flex h-11 min-w-11 items-center justify-center gap-2 px-2"
            aria-label={`Abrir mi pedido, ${plural(count, 'producto', 'productos')}`}
            aria-haspopup="dialog"
            onClick={open}
          >
            <ShoppingBag size={21} strokeWidth={1.5} aria-hidden />
            <m.span
              key={count}
              initial={{ scale: count ? 1.5 : 1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs font-medium tabular-nums ${
                count ? 'bg-rosa text-espresso' : 'border border-current'
              }`}
            >
              {count}
            </m.span>
          </button>
        </div>
      </div>

      <Overlay
        open={menuOpen}
        onClose={closeMenu}
        label="Menú"
        hidden={{ x: '-100%' }}
        className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-crema px-6 pb-8 text-espresso"
      >
        <div className="-mx-3 flex h-16 shrink-0 items-center">
          <button type="button" className="grid size-11 place-items-center" aria-label="Cerrar menú" onClick={closeMenu}>
            <X size={22} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <nav aria-label="Menú" className="my-auto grid gap-2">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="py-1 font-serif text-5xl leading-tight tracking-tight"
              onClick={(event) => {
                event.preventDefault()
                closeMenu()
                goTo(link.id)
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p>
          <a href={store.instagram.url} target="_blank" rel="noreferrer" className={linkClass}>
            {store.instagram.handle}
          </a>
        </p>
      </Overlay>
    </header>
  )
}
