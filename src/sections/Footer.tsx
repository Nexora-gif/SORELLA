import { linkClass } from '../components/Button'
import { hasReferencePhotos, mapsUrl, store } from '../config/store'
import { whatsappUrl } from '../lib/whatsapp'

export function Footer() {
  return (
    <footer className="onda-arriba bg-espresso text-crema [--onda-color:var(--color-espresso)]">
      <div className="mx-auto max-w-[100rem] px-5 pt-20 pb-10 sm:px-6 lg:px-10 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <p className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] tracking-tight text-balance lg:col-span-6">
            {store.tagline}
          </p>

          <div className="lg:col-span-3">
            <h2 className="text-2xl">Contacto</h2>
            <ul className="mt-3 grid gap-2.5">
              <li>
                <a
                  href={whatsappUrl(`Hola ${store.name}, tengo una pregunta.`)}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  WhatsApp {store.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={store.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  {store.instagram.handle}
                </a>
              </li>
              <li>
                <a href={mapsUrl} target="_blank" rel="noreferrer" className={linkClass}>
                  {store.address.street}, {store.address.city}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-2xl">Servicios</h2>
            <ul className="mt-3 grid gap-1.5">
              {store.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-16 max-w-[70ch] text-sm leading-relaxed text-crema/75">
          {hasReferencePhotos &&
            `Las imágenes marcadas como “Foto de referencia” son de Unsplash y no muestran productos de ${store.name}. `}
          Los pedidos quedan sujetos a confirmación de disponibilidad y cotización.
        </p>
      </div>
    </footer>
  )
}
