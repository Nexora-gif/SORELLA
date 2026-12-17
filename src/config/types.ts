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

export interface ProductVariant {
  id: string
  name: string
  price: number | null
}

export interface Product {
  id: string
  name: string
  /** Debe coincidir con el id de una categoría. */
  category: string
  description: string
  /** Precio en la moneda del negocio, o null si aún no está definido. */
  price?: number | null
  /** En lugar de price, cuando hay versiones con precio propio: Caliente / Frío. */
  variants?: ProductVariant[]
  photo: Photo
}

export interface CelebrationEvent {
  id: string
  name: string
  photo: Photo
}

export interface TastingSlot {
  id: string
  name: string
  /** Hora en que termina, "12:00": después ya no se ofrece para el mismo día. */
  until: string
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
  /** Máximo de pisos que admite este tamaño. */
  maxTiers: number
}

export interface CakeTiers extends CakeOption {
  count: 1 | 2 | 3
}

export interface CakeColor extends CakeOption {
  /** Formato #A1B2C3. */
  hex: string
}

/** Decoraciones que sabe dibujar la vista previa. */
export type CakeLook = 'liso' | 'vintage' | 'drip' | 'flores'

export interface CakeDecoration extends CakeOption {
  look: CakeLook
}

export type CakeAccent = 'moño' | 'chispas' | 'corazón'

export interface CakeTheme {
  id: string
  name: string
  /** Debe coincidir con el id de un color. */
  color: string
  /** Debe coincidir con el id de una decoración. */
  decoration: string
  accent: CakeAccent | null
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
    celebrationSmallCake: string
    quoteTab: string
    quoteTabText: string
    tastingTab: string
    tastingTabText: string
    detailsHint: string
    tastingHint: string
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
  celebrationNeeds: { id: string; name: string }[]
  tasting: {
    photo: Photo
    slots: TastingSlot[]
    modes: { id: string; name: string }[]
  }
  cakeDesigner: {
    /** true = la página y WhatsApp aclaran que los precios son de ejemplo. */
    examplePrices: boolean
    themes: CakeTheme[]
    sizes: CakeSize[]
    tiers: CakeTiers[]
    colors: CakeColor[]
    decorations: CakeDecoration[]
    flavors: CakeOption[]
    fillings: CakeOption[]
    coatings: CakeOption[]
    dedicationPlaces: CakeOption[]
    dedicationMaxLength: number
  }
}
