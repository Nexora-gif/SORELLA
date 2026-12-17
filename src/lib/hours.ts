import { store } from '../config/store'

const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

export const hoursForDay = (day: number) =>
  store.hours.find((entry) => entry.days.includes(day))?.hours ?? null

/** Fecha, hora y día de la semana en Tuxtla, sin importar dónde esté el visitante. */
export function storeNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: store.timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  )
  const date = `${parts.year}-${parts.month}-${parts.day}`
  return { date, time: `${parts.hour}:${parts.minute}`, day: dayOfWeek(date) }
}

/** "Cerramos: lunes", o nada si abren todos los días. */
export function closedDaysHint() {
  const closed = DAY_NAMES.filter((_, day) => !hoursForDay(day))
  return closed.length > 0 ? `Cerramos: ${closed.join(', ')}` : undefined
}

export const dayOfWeek = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay()

export function openStatus(now = new Date()) {
  const { time, day } = storeNow(now)
  const today = hoursForDay(day)

  if (today && time >= today.open && time < today.close) {
    return { isOpen: true, today: day, text: `Abierto ahora, hasta las ${today.close}` }
  }
  if (today && time < today.open) {
    return { isOpen: false, today: day, text: `Cerrado ahora, abrimos hoy a las ${today.open}` }
  }
  for (let offset = 1; offset <= 7; offset++) {
    const next = (day + offset) % 7
    const hours = hoursForDay(next)
    if (hours) {
      const when = offset === 1 ? 'mañana' : `el ${DAY_NAMES[next]}`
      return { isOpen: false, today: day, text: `Cerrado ahora, abrimos ${when} a las ${hours.open}` }
    }
  }
  return { isOpen: false, today: day, text: 'Cerrado' }
}
