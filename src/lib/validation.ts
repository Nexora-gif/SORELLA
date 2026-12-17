import { hoursForDay, dayOfWeek, storeNow } from './hours'

export type Errors<T> = Partial<Record<keyof T, string>>

/** Deja solo los 10 dígitos nacionales; acepta +52, 52 y el antiguo 521. */
export const nationalPhone = (value: string) =>
  value.replace(/\D/g, '').replace(/^52(?:1(?=\d{10}$))?(?=\d{10}$)/, '')

export const validateName = (value: string) =>
  value.trim().length < 2 ? 'Escribe tu nombre.' : undefined

export const validatePhone = (value: string) =>
  nationalPhone(value).length === 10 ? undefined : 'Escribe un número de 10 dígitos.'

export function validateDate(value: string, { mustBeOpen }: { mustBeOpen: boolean }, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Elige una fecha.'
  const current = storeNow(now)
  if (value < current.date) return 'Elige una fecha a partir de hoy.'
  if (!mustBeOpen) return undefined

  const hours = hoursForDay(dayOfWeek(value))
  if (!hours) return 'Ese día cerramos. Elige otra fecha.'
  if (value === current.date && current.time >= hours.close) {
    return 'Hoy ya cerramos. Elige otra fecha.'
  }
  return undefined
}

/** Quita las claves sin error para poder preguntar si el formulario es válido. */
export const compact = <T,>(errors: Errors<T>) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as Errors<T>
