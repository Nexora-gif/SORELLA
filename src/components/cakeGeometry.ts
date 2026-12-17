/** Geometría del pastel ilustrado: cilindros vistos un poco desde arriba. */

export const CX = 220
/** Altura del plato, donde se apoya el piso de abajo. */
export const BASE = 366
/** Achatamiento de las elipses: qué tanto se ve la parte de arriba. */
export const TILT = 0.17

export interface Tier {
  rx: number
  ry: number
  top: number
  bottom: number
}

const SHAPES: Record<1 | 2 | 3, { rx: number; height: number }[]> = {
  1: [{ rx: 150, height: 138 }],
  2: [
    { rx: 148, height: 108 },
    { rx: 98, height: 92 },
  ],
  3: [
    { rx: 146, height: 94 },
    { rx: 104, height: 78 },
    { rx: 65, height: 66 },
  ],
}

export function buildTiers(count: 1 | 2 | 3): Tier[] {
  let bottom = BASE
  return SHAPES[count].map(({ rx, height }) => {
    const tier = { rx, ry: rx * TILT, top: bottom - height, bottom }
    bottom = tier.top
    return tier
  })
}

export const round = (value: number) => Math.round(value * 10) / 10
const pair = (x: number, y: number) => `${round(x)} ${round(y)}`

/** Punto sobre el borde de un piso. 0 = derecha, π/2 = frente, π = izquierda. */
export const onRim = (rx: number, y: number, angle: number) => ({
  x: CX + rx * Math.cos(angle),
  y: y + rx * TILT * Math.sin(angle),
})

/** Costado del piso, con la orilla de arriba apenas redondeada. */
export function sidePath({ rx, ry, top, bottom }: Tier) {
  const [left, right] = [CX - rx, CX + rx]
  return `M${pair(left, top)}V${round(bottom)}A${pair(rx, ry)} 0 0 0 ${pair(right, bottom)}V${round(top)}A${pair(rx, ry)} 0 0 1 ${pair(left, top)}Z`
}

/** Curva del frente a cierta altura; por ella corre la dedicatoria. */
export const frontArc = (rx: number, y: number) =>
  `M${pair(CX - rx, y)}A${pair(rx, rx * TILT)} 0 0 0 ${pair(CX + rx, y)}`

/** Ángulos repartidos por el frente, de las orillas hacia el centro para encimar bien. */
export function frontAngles(count: number, from = 0, to = Math.PI) {
  const angles = Array.from({ length: count }, (_, i) => from + ((to - from) * (i + 0.5)) / count)
  return angles.sort((a, b) => Math.sin(a) - Math.sin(b))
}

/** Número "al azar" pero siempre igual, para que el dibujo no cambie entre renders. */
export function noise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}

/** Ganache que escurre por el frente. */
export function dripPath({ rx, ry, top, bottom }: Tier, seed: number, maxLength: number) {
  const count = Math.round(rx / 8.5)
  const height = bottom - top
  let path = `M${pair(CX - rx, top)}`
  const shines: string[] = []

  for (let i = 0; i < count; i++) {
    const start = onRim(rx, top, Math.PI - (Math.PI * i) / count)
    const end = onRim(rx, top, Math.PI - (Math.PI * (i + 1)) / count)
    const slot = end.x - start.x
    const r = slot * 0.33
    const gap = (slot - 2 * r) / 2
    const edge = (start.y + end.y) / 2 + 5
    const length = height * (0.16 + (maxLength - 0.16) * noise(seed + i * 3.7))
    const tip = edge + Math.max(r, length)

    path += `L${pair(start.x, edge)}V${round(tip)}A${pair(r, r)} 0 0 0 ${pair(start.x + 2 * r, tip)}V${round(edge + gap)}A${pair(gap, gap)} 0 0 1 ${pair(end.x, edge + gap)}`
    if (slot > 9) shines.push(`M${pair(start.x + r * 0.62, edge + 5)}V${round(tip - 1)}`)
  }
  path += `L${pair(CX + rx, top)}A${pair(rx, ry)} 0 0 0 ${pair(CX - rx, top)}Z`
  return { path, shines: shines.join('') }
}

/** Un olán: banda colgante con la orilla ondulada y sus pliegues. */
export function rufflePath(rx: number, y: number, from: number, to: number, sag: number, width: number) {
  const folds = 8
  const point = (t: number, drop: number) => {
    const rim = onRim(rx, y, from + (to - from) * t)
    return { x: rim.x, y: rim.y + sag * 4 * t * (1 - t) + drop }
  }
  const upper = Array.from({ length: folds * 2 + 1 }, (_, i) => point(i / (folds * 2), 0))
  let band = `M${upper.map(({ x, y: py }) => pair(x, py)).join('L')}`
  let pleats = ''

  for (let i = folds; i > 0; i--) {
    const a = point(i / folds, width)
    const middle = point((i - 0.5) / folds, width * 1.75)
    const b = point((i - 1) / folds, width)
    if (i === folds) band += `L${pair(a.x, a.y)}`
    band += `Q${pair(middle.x, middle.y)} ${pair(b.x, b.y)}`
    if (i < folds) {
      const origin = point(i / folds, width * 0.15)
      pleats += `M${pair(origin.x, origin.y)}L${pair(a.x, a.y)}`
    }
  }
  return { band: `${band}Z`, pleats }
}

/** Ancho aproximado de cada letra de la serif, en proporción a su tamaño. */
function letterWidth(letter: string) {
  if (/[\s.,;:'!¡|iíjlIÍ]/.test(letter)) return 0.3
  if (/[MWmw@%&]/.test(letter)) return 0.95
  if (/[\p{Lu}]/u.test(letter)) return 0.72
  if (/[\p{Ll}\d\p{P}]/u.test(letter)) return 0.46
  return 1.3 // emojis y otros símbolos
}

const textWidth = (text: string) =>
  [...text].reduce((total, letter) => total + letterWidth(letter), 0)

/** Reparte la dedicatoria en renglones, con la letra más grande que quepa. */
export function fitText(text: string, width: number, height: number) {
  for (let size = 34; ; size *= 0.93) {
    const lines = wrap(text, width / size)
    if (lines.length * size * 1.02 <= height || size < 8) return { size: round(size), lines }
  }
}

function wrap(text: string, max: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (line && textWidth(`${line} ${word}`) <= max) {
      line += ` ${word}`
      continue
    }
    if (line) lines.push(line)
    line = ''
    // Una palabra más ancha que el renglón se parte donde haga falta.
    for (const letter of word) {
      if (line && textWidth(line + letter) > max) {
        lines.push(line)
        line = ''
      }
      line += letter
    }
  }
  if (line) lines.push(line)
  return lines
}
