import { cakeDesigner, type CakeOption } from '../config/store'
import { sumPrices, toPrice, type Price } from './price'

/** Elecciones del cliente: ids de las opciones de config.js y textos libres. */
export interface CakeDesign {
  size: string
  flavor: string
  filling: string
  coating: string
  dedication: string
  notes: string
}

export type ChoiceKey = 'size' | 'flavor' | 'filling' | 'coating'

export const EMPTY_DESIGN: CakeDesign = {
  size: '',
  flavor: '',
  filling: '',
  coating: '',
  dedication: '',
  notes: '',
}

export const NOTES_MAX = 300

const OPTIONS: Record<ChoiceKey, CakeOption[]> = {
  size: cakeDesigner.sizes,
  flavor: cakeDesigner.flavors,
  filling: cakeDesigner.fillings,
  coating: cakeDesigner.coatings,
}

const EXTRAS: ChoiceKey[] = ['flavor', 'filling', 'coating']
export const CHOICES: ChoiceKey[] = ['size', ...EXTRAS]

const findOption = (key: ChoiceKey, design: CakeDesign) =>
  OPTIONS[key].find(({ id }) => id === design[key])

export const missingChoices = (design: CakeDesign) =>
  CHOICES.filter((key) => !findOption(key, design))

/**
 * Precio base del tamaño más los extras elegidos. Sin precio base no se muestra
 * una suma parcial: un "$80" de puro relleno se leería como el precio del pastel.
 */
export function designPrice(design: CakeDesign): Price {
  const size = findOption('size', design)
  if (!size || size.price === null) return toPrice(null)
  const extras = EXTRAS.flatMap((key) => findOption(key, design) ?? [])
  return sumPrices([size, ...extras].map(({ price }) => toPrice(price)))
}

/** Resumen legible para el diseñador, el carrito y el mensaje de WhatsApp. */
export function designDetails(design: CakeDesign) {
  const size = cakeDesigner.sizes.find(({ id }) => id === design.size)
  const rows: [string, string | undefined][] = [
    ['Tamaño', size && `${size.name}, ${size.servings} personas`],
    ['Pan', findOption('flavor', design)?.name],
    ['Relleno', findOption('filling', design)?.name],
    ['Cobertura', findOption('coating', design)?.name],
    ['Dedicatoria', design.dedication.trim() && `“${design.dedication.trim()}”`],
    ['Notas', design.notes.trim()],
  ]
  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []))
}

export const designPhoto = (design: CakeDesign) =>
  cakeDesigner.coatings.find(({ id }) => id === design.coating)?.photo ?? cakeDesigner.photo

/** Valida un diseño guardado; null si está dañado o usa opciones que ya no existen. */
export function parseDesign(data: unknown): CakeDesign | null {
  if (typeof data !== 'object' || data === null) return null
  const design = { ...EMPTY_DESIGN }
  for (const key of Object.keys(EMPTY_DESIGN) as (keyof CakeDesign)[]) {
    const value = (data as Record<string, unknown>)[key]
    if (typeof value === 'string') design[key] = value
  }
  design.dedication = design.dedication.slice(0, cakeDesigner.dedicationMaxLength)
  design.notes = design.notes.slice(0, NOTES_MAX)
  return missingChoices(design).length === 0 ? design : null
}
