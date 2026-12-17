import { cakeDesigner, type CakeAccent, type CakeOption } from '../config/store'
import { sumPrices, toPrice, type Price } from './price'

/** Elecciones del cliente: ids de las opciones de config.js y textos libres. */
export interface CakeDesign {
  theme: string
  size: string
  tiers: string
  color: string
  decoration: string
  flavor: string
  filling: string
  coating: string
  dedication: string
  dedicationPlace: string
  /** Miniatura de la foto de inspiración (data URL). No sale del dispositivo. */
  inspiration: string
  notes: string
}

const OPTIONS = {
  size: cakeDesigner.sizes,
  tiers: cakeDesigner.tiers,
  color: cakeDesigner.colors,
  decoration: cakeDesigner.decorations,
  flavor: cakeDesigner.flavors,
  filling: cakeDesigner.fillings,
  coating: cakeDesigner.coatings,
  dedicationPlace: cakeDesigner.dedicationPlaces,
}

export type ChoiceKey = keyof typeof OPTIONS
const CHOICES = Object.keys(OPTIONS) as ChoiceKey[]

/** El pan y el relleno se dejan sin elegir: son gustos que no conviene suponer. */
export const EMPTY_DESIGN: CakeDesign = {
  theme: '',
  size: cakeDesigner.sizes[0].id,
  tiers: cakeDesigner.tiers[0].id,
  color: cakeDesigner.colors[0].id,
  decoration: cakeDesigner.decorations[0].id,
  flavor: '',
  filling: '',
  coating: cakeDesigner.coatings[0].id,
  dedication: '',
  dedicationPlace: cakeDesigner.dedicationPlaces[0].id,
  inspiration: '',
  notes: '',
}

export const NOTES_MAX = 300

const ACCENT_LABEL: Record<CakeAccent, string> = {
  moño: 'con moño',
  chispas: 'con chispas de colores',
  corazón: 'con corazón dorado',
}

const find = <T extends { id: string }>(options: T[], id: string) =>
  options.find((option) => option.id === id)

const findOption = (key: ChoiceKey, design: CakeDesign): CakeOption | undefined =>
  find<CakeOption>(OPTIONS[key], design[key])

export const findTheme = (design: CakeDesign) => find(cakeDesigner.themes, design.theme)

/** Opciones de pisos que admite el tamaño elegido. */
export const tiersFor = (design: CakeDesign) => {
  const max = find(cakeDesigner.sizes, design.size)?.maxTiers ?? Infinity
  return cakeDesigner.tiers.filter(({ count }) => count <= max)
}

/** Si el tamaño no admite los pisos elegidos, baja al máximo que sí admite. */
export function fitTiers(design: CakeDesign): CakeDesign {
  const allowed = tiersFor(design)
  if (find(allowed, design.tiers)) return design
  return { ...design, tiers: allowed[allowed.length - 1].id }
}

export const missingChoices = (design: CakeDesign) =>
  CHOICES.filter((key) => !findOption(key, design))

const pricedChoices = (design: CakeDesign) =>
  CHOICES.filter((key) => key !== 'dedicationPlace' || design.dedication.trim())

/** Qué forma el total: el precio base y solo las opciones que cambian el precio. */
export const designBreakdown = (design: CakeDesign) =>
  pricedChoices(design).flatMap((key) => {
    const option = findOption(key, design)
    if (!option || (key !== 'size' && option.price === 0)) return []
    const prefix = key === 'size' ? 'Tamaño ' : key === 'dedicationPlace' ? 'Dedicatoria ' : ''
    const name = prefix ? prefix + option.name.toLowerCase() : option.name
    return [{ key, name, price: toPrice(option.price) }]
  })

/**
 * Precio base del tamaño más los extras elegidos. Sin precio base no se muestra
 * una suma parcial: un "$80" de puro relleno se leería como el precio del pastel.
 */
export function designPrice(design: CakeDesign): Price {
  const size = findOption('size', design)
  if (!size || size.price === null) return toPrice(null)
  return sumPrices(designBreakdown(design).map(({ price }) => price))
}

/** Lo que necesita el dibujo del pastel. */
export function designLook(design: CakeDesign) {
  const sizeIndex = cakeDesigner.sizes.findIndex(({ id }) => id === design.size)
  return {
    tiers: find(cakeDesigner.tiers, design.tiers)?.count ?? 1,
    color: find(cakeDesigner.colors, design.color)?.hex ?? cakeDesigner.colors[0].hex,
    look: find(cakeDesigner.decorations, design.decoration)?.look ?? 'liso',
    accent: findTheme(design)?.accent ?? null,
    dedication: design.dedication.trim(),
    onCard: design.dedicationPlace === 'tarjeta',
    /** 0 = el tamaño más chico, 1 = el más grande. */
    scale: Math.max(0, sizeIndex) / Math.max(1, cakeDesigner.sizes.length - 1),
  }
}

/** Frase corta que acompaña al dibujo y lo describe a lectores de pantalla. */
export function designCaption(design: CakeDesign) {
  const [tiers, color, decoration] = (['tiers', 'color', 'decoration'] as const).map((key) =>
    findOption(key, design)?.name.toLowerCase(),
  )
  return `Pastel de ${tiers} en ${color}, ${decoration}`
}

/** Resumen legible para el carrito y el mensaje de WhatsApp. */
export function designDetails(design: CakeDesign) {
  const size = find(cakeDesigner.sizes, design.size)
  const theme = findTheme(design)
  const dedication = design.dedication.trim()
  const name = (key: ChoiceKey) => findOption(key, design)?.name
  const rows: [string, string | undefined][] = [
    ['Tamaño', size && `${size.name}, ${size.servings} personas, ${name('tiers')}`],
    ['Temática', theme && [theme.name, theme.accent && ACCENT_LABEL[theme.accent]].filter(Boolean).join(', ')],
    ['Color', name('color')],
    ['Decoración', name('decoration')],
    ['Pan', name('flavor')],
    ['Relleno', name('filling')],
    ['Cobertura', name('coating')],
    ['Dedicatoria', dedication && `“${dedication}” (${name('dedicationPlace')?.toLowerCase()})`],
    ['Notas', design.notes.trim()],
  ]
  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []))
}

/** Valida un diseño guardado; null si está dañado o usa opciones que ya no existen. */
export function parseDesign(data: unknown): CakeDesign | null {
  if (typeof data !== 'object' || data === null) return null
  // Lo que no traiga un diseño guardado antes (pisos, color…) toma el valor inicial.
  const design = { ...EMPTY_DESIGN }
  for (const key of Object.keys(EMPTY_DESIGN) as (keyof CakeDesign)[]) {
    const value = (data as Record<string, unknown>)[key]
    if (typeof value === 'string') design[key] = value
  }
  design.dedication = design.dedication.slice(0, cakeDesigner.dedicationMaxLength)
  design.notes = design.notes.slice(0, NOTES_MAX)
  if (!design.inspiration.startsWith('data:image/')) design.inspiration = ''
  if (!findTheme(design)) design.theme = ''
  return missingChoices(design).length === 0 ? fitTiers(design) : null
}
