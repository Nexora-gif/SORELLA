/** Forma que debe tener /config.js. Si falta un dato o hay un error, `npm run build` avisa. */

export interface Photo {
  url: string
  alt: string
  /** true = imagen de banco; muestra la etiqueta "Foto de referencia". */
  reference: boolean
  /** Punto de interés para el recorte (CSS object-position). */
  focus?: string
}

export interface Category {
  id: string
  name: string
  photo: Photo
}

export interface Product {
  id: string
  name: string
  /** Debe coincidir con el id de una categoría. */
  category: string
  description: string
  /** Precio en la moneda del negocio, o null si aún no está definido. */
  price: number | null
  photo: Photo
}

export interface CelebrationEvent {
  id: string
  name: string
  photo: Photo
}

export interface CakeOption {
  id: string
  name: string
  /** Pesos que suma al total: 0 = sin costo extra, null = por confirmar. */
  price: number | null
}

export interface CakeSize extends CakeOption {
  /** Para cuántas personas alcanza. */
  servings: number
}

export interface CakeCoating extends CakeOption {
  photo: Photo
}

export interface OpeningHours {
  label: string
  /** Días de la semana: 0 = domingo … 6 = sábado. */
  days: number[]
  /** null = cerrado. */
  hours: { open: string; close: string } | null
}

export interface SiteConfig {
  business: {
    name: string
    tagline: string
    whatsapp: { number: string; display: string }
    instagram: { handle: string; url: string }
    address: {
      street: string
      neighborhood: string
      postalCode: string
      city: string
      state: string
      country: string
    }
    hours: OpeningHours[]
    services: string[]
    petFriendly: boolean
    acceptsCards: boolean
    timeZone: string
    currency: string
  }
  colors: {
    background: string
    backgroundAlt: string
    text: string
    accent: string
    detail: string
    error: string
  }
  seo: {
    title: string
    description: string
    shareTitle: string
    shareImage: string
    shareImageAlt: string
    siteUrl: string
    businessTypes: string[]
  }
  texts: {
    heroPrimaryButton: string
    heroSecondaryButton: string
    creationsTitle: string
    creationsText: string
    catalogTitle: string
    searchPlaceholder: string
    customTileTitle: string
    customTileLink: string
    designerTitle: string
    designerText: string
    designerProductName: string
    celebrationTitle: string
    celebrationText: string
    celebrationQuestion: string
    celebrationSmallCake: string
    styleHint: string
    detailsHint: string
    houseTitle: string
    houseText: string
    galleryTitle: string
    galleryText: string
    emptyCartTitle: string
    orderNotesHint: string
    allergyNote: string
  }
  photos: { hero: Photo; house: Photo; houseDetail: Photo }
  gallery: Photo[]
  categories: Category[]
  products: Product[]
  celebrationEvents: CelebrationEvent[]
  cakeDesigner: {
    /** Foto inicial, antes de elegir cobertura. */
    photo: Photo
    sizes: CakeSize[]
    flavors: CakeOption[]
    fillings: CakeOption[]
    coatings: CakeCoating[]
    dedicationMaxLength: number
  }
}
