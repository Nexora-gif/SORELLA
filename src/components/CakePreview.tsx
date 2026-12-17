import { m } from 'framer-motion'
import { memo, useId, type CSSProperties } from 'react'
import type { CakeAccent, CakeLook } from '../config/store'
import { seda } from '../lib/motion'
import {
  BASE,
  buildTiers,
  CX,
  dripPath,
  fitText,
  frontAngles,
  frontArc,
  noise,
  onRim,
  round,
  rufflePath,
  sidePath,
  TILT,
  type Tier,
} from './cakeGeometry'

interface Props {
  tiers: 1 | 2 | 3
  color: string
  look: CakeLook
  accent?: CakeAccent | null
  dedication?: string
  onCard?: boolean
  scale?: number
  /** Descripción para lectores de pantalla; sin ella el dibujo es decorativo. */
  label?: string
  /** Versión pequeña y quieta, para botones y el carrito. */
  still?: boolean
  className?: string
}

const CHERRY = '#A51E2D'
const GANACHE = '#3B2119'
const GOLD = '#C9A565'
const SPRINKLES = ['#E58C9A', '#F2C14E', '#7FB7BE', '#9B86C9', '#F08A5D', '#FFFFFF']

/** El betún oscuro pide letras claras. */
function isDark(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 < 140
}

/** Pastel ilustrado que se redibuja con cada elección del cliente. */
export const CakePreview = memo(function CakePreview({
  tiers: count,
  color,
  look,
  accent = null,
  dedication = '',
  onCard = false,
  scale = 0.5,
  label,
  still = false,
  className,
}: Props) {
  const uid = useId()
  const id = (name: string) => `${uid}${name}`
  const url = (name: string) => `url(#${id(name)})`

  const tiers = buildTiers(count)
  const top = tiers[tiers.length - 1]
  const written = dedication && !onCard ? dedication : ''
  const plate = tiers[0].rx + 30

  return (
    <svg
      viewBox={still ? `38 ${round(top.top - 74)} 364 ${round(BASE - top.top + 128)}` : '22 62 396 404'}
      className={className}
      style={{ '--betun': color } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <Definitions id={id} />

      {/* Los pasteles de menos pisos suben un poco para quedar centrados. */}
      <m.g
        initial={false}
        animate={still ? undefined : { scale: 0.92 + scale * 0.08, y: (count - 3) * 20 }}
        transition={{ duration: 0.8, ease: seda }}
      >
        <ellipse cx={CX} cy={BASE + 86} rx={plate * 0.7} ry="12" fill={url('sombra')} />
        <Stand plate={plate} url={url} />

        {tiers.map((tier, index) => {
          const above = tiers[index + 1]
          return (
            <m.g
              key={`${count}-${index}`}
              initial={still || index === 0 ? false : { opacity: 0, y: -34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: index * 0.12, ease: seda }}
            >
              <TierBody tier={tier} above={above} url={url} />
              <m.g
                key={look}
                initial={still ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: seda }}
              >
                {look === 'vintage' && (
                  <Vintage tier={tier} above={above} plain={index === 0 && Boolean(written)} />
                )}
                {look === 'drip' && (
                  <Drip tier={tier} above={above} seed={index * 17 + 2} short={index === 0 && Boolean(written)} url={url} />
                )}
              </m.g>
              {accent === 'chispas' && (
                <Sprinkles tier={tier} above={above} seed={index * 91} clear={index === 0 && Boolean(written)} />
              )}
            </m.g>
          )
        })}

        <m.g
          key={`${look}-${accent}-${count}`}
          initial={still ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: count * 0.12, ease: seda }}
        >
          {accent === 'corazón' && <HeartTopper tier={top} raised={look === 'flores'} />}
          {look === 'vintage' && <Cherries tier={top} url={url} />}
          {look === 'drip' && (
            // Sobre betún oscuro, la crema va en marfil para que resalte.
            <g style={isDark(color) ? ({ '--betun': '#F3E4CD' } as CSSProperties) : undefined}>
              <Rosettes tier={top} />
            </g>
          )}
          {look === 'flores' && <Flowers tiers={tiers} />}
          {accent === 'moño' && <Bow tier={top} />}
        </m.g>

        {written && <PipedText text={written} tier={tiers[0]} look={look} dark={isDark(color)} id={id} />}
        {dedication && onCard && !still && <Card text={dedication} />}
      </m.g>
    </svg>
  )
})

type Url = (name: string) => string

function Definitions({ id }: { id: (name: string) => string }) {
  return (
    <defs>
      {/* Luz desde la izquierda: da volumen a cualquier color de betún. */}
      <linearGradient id={id('volumen')}>
        <stop offset="0" stopColor="#3B2119" stopOpacity="0.24" />
        <stop offset="0.06" stopColor="#3B2119" stopOpacity="0.13" />
        <stop offset="0.17" stopColor="#3B2119" stopOpacity="0.02" />
        <stop offset="0.18" stopColor="#fff" stopOpacity="0.02" />
        <stop offset="0.33" stopColor="#fff" stopOpacity="0.2" />
        <stop offset="0.52" stopColor="#fff" stopOpacity="0.02" />
        <stop offset="0.53" stopColor="#3B2119" stopOpacity="0.01" />
        <stop offset="0.8" stopColor="#3B2119" stopOpacity="0.12" />
        <stop offset="1" stopColor="#3B2119" stopOpacity="0.32" />
      </linearGradient>
      <linearGradient id={id('tapa')} x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0.16" />
        <stop offset="1" stopColor="#3B2119" stopOpacity="0.1" />
      </linearGradient>
      <radialGradient id={id('sombra')}>
        <stop offset="0" stopColor="#3B2119" stopOpacity="0.4" />
        <stop offset="0.6" stopColor="#3B2119" stopOpacity="0.17" />
        <stop offset="1" stopColor="#3B2119" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id('loza')}>
        <stop offset="0" stopColor="#D8CBB9" />
        <stop offset="0.3" stopColor="#FFFDF8" />
        <stop offset="0.65" stopColor="#F1E7D9" />
        <stop offset="1" stopColor="#BFAF9B" />
      </linearGradient>
      <radialGradient id={id('cereza')} cx="0.36" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#E2505A" />
        <stop offset="0.45" stopColor={CHERRY} />
        <stop offset="1" stopColor="#5E0F1B" />
      </radialGradient>
      <linearGradient id={id('ganache')}>
        <stop offset="0" stopColor="#2A1610" />
        <stop offset="0.3" stopColor="#5C382B" />
        <stop offset="0.6" stopColor={GANACHE} />
        <stop offset="1" stopColor="#23120D" />
      </linearGradient>
    </defs>
  )
}

/** Base de loza con filo dorado. */
function Stand({ plate, url }: { plate: number; url: Url }) {
  const ry = plate * TILT
  const y = BASE + 6
  return (
    <g>
      <path
        d={`M${CX - 17} ${y + ry - 4}C${CX - 13} ${y + 48} ${CX - 24} ${y + 60} ${CX - 62} ${y + 72}A62 10 0 0 0 ${CX + 62} ${y + 72}C${CX + 24} ${y + 60} ${CX + 13} ${y + 48} ${CX + 17} ${y + ry - 4}Z`}
        fill={url('loza')}
      />
      <path d={`M${CX - 62} ${y + 72}A62 10 0 0 0 ${CX + 62} ${y + 72}`} fill="none" stroke={GOLD} strokeWidth="1.4" />
      <path
        d={`M${CX - plate} ${y}v5A${plate} ${ry} 0 0 0 ${CX + plate} ${y + 5}v-5Z`}
        fill={url('loza')}
      />
      <ellipse cx={CX} cy={y} rx={plate} ry={ry} fill="#FFFDF8" stroke={GOLD} strokeWidth="1.4" />
      <ellipse cx={CX} cy={y} rx={plate - 9} ry={ry - 2.6} fill="none" stroke="#3B2119" strokeOpacity="0.09" />
      <ellipse cx={CX} cy={y - 2} rx={plate - 14} ry={ry - 3} fill={url('sombra')} />
    </g>
  )
}

function TierBody({ tier, above, url }: { tier: Tier; above?: Tier; url: Url }) {
  const { rx, ry, top } = tier
  const side = sidePath(tier)
  return (
    <g>
      <path d={side} className="betun" />
      <path d={side} fill={url('volumen')} />
      <ellipse cx={CX} cy={top} rx={rx} ry={ry} className="betun" />
      <ellipse cx={CX} cy={top} rx={rx} ry={ry} fill={url('tapa')} />
      <path d={frontArc(rx - 1, top)} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" />
      {above && <TierShadow above={above} top={top} url={url} />}
    </g>
  )
}

const TierShadow = ({ above, top, url }: { above: Tier; top: number; url: Url }) => (
  <ellipse cx={CX + 5} cy={top + 3} rx={above.rx + 17} ry={above.ry + 5} fill={url('sombra')} />
)

/** Hilera de conchas de duya a lo largo de un borde. */
function Shells({ rx, y, size, back = false }: { rx: number; y: number; size: number; back?: boolean }) {
  const count = Math.round((rx * 2.5) / size)
  const angles = back ? frontAngles(count).map((angle) => -angle) : frontAngles(count)
  return angles.map((angle) => {
    const { x, y: py } = onRim(rx, y, angle)
    const turn = 0.62 + 0.38 * Math.abs(Math.sin(angle))
    return (
      <g key={angle} transform={`translate(${round(x)} ${round(py)}) scale(${round((size / 10) * turn * 10) / 10} ${size / 10})`}>
        <path d="M-6.2 1.5C-7-4.5-3.5-7.5 0-7.5S7-4.5 6.2 1.5C5.4 6.2-5.4 6.2-6.2 1.5Z" className="betun-claro" />
        <path
          d="M-3.4 3.9C-4.6.4-3.4-4.6-1.6-6.4M0 4.6V-6.9M3.4 3.9C4.6.4 3.4-4.6 1.6-6.4M-6.2 1.5C-5.4 6.2 5.4 6.2 6.2 1.5"
          fill="none"
          className="betun-linea"
          strokeWidth="0.9"
        />
      </g>
    )
  })
}

/** Olanes en dos capas, conchas arriba y abajo, y rosetas donde se unen. */
function Vintage({ tier, above, plain }: { tier: Tier; above?: Tier; plain: boolean }) {
  const { rx, top, bottom } = tier
  const height = bottom - top
  const swags = 5
  const width = height * 0.11
  const ruffles = [
    { drop: height * 0.12, className: 'betun-medio' },
    { drop: height * 0.04, className: 'betun-claro' },
  ]
  const joints = Array.from({ length: swags + 1 }, (_, i) => (Math.PI * i) / swags)

  return (
    <g>
      {!above && <Shells rx={rx - 3} y={top - 2} size={9} back />}
      {/* Con dedicatoria, el frente del piso de abajo queda libre para las letras. */}
      {!plain &&
        ruffles.map(({ drop, className }) =>
          joints.slice(0, -1).map((from, i) => {
            const { band, pleats } = rufflePath(rx + 1, top + drop, from, joints[i + 1], height * 0.3, width)
            return (
              <g key={`${className}-${i}`}>
                <path d={band} className={className} />
                <path d={band} fill="none" className="betun-linea" strokeWidth="0.7" />
                <path d={pleats} fill="none" className="betun-linea" strokeWidth="0.9" />
              </g>
            )
          }),
        )}
      <Shells rx={rx + 1} y={bottom - 3} size={11.5} />
      <Shells rx={rx - 1} y={top + 1} size={10} />
      {!plain &&
        joints.slice(1, -1).map((angle) => {
          const { x, y } = onRim(rx + 1, top + height * 0.15, angle)
          return <Rosette key={angle} x={x} y={y} r={8} />
        })}
    </g>
  )
}

const Rosette = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${round(x)} ${round(y)}) scale(${r / 10})`}>
    {[0, 72, 144, 216, 288].map((angle) => (
      <ellipse key={angle} cx="0" cy="-5" rx="5.4" ry="5.2" transform={`rotate(${angle})`} className="betun-claro" />
    ))}
    <path
      d="M-8 1C-7-7 4-9 7-3 9 3 1 8-3 4-6 0-1-4 2-2M-5-6C-9 1-5 8 2 8M7-5C11 1 8 7 4 8"
      fill="none"
      className="betun-linea"
      strokeWidth="1.2"
    />
  </g>
)

/** Corona de rosetas de crema sobre la ganache. */
function Rosettes({ tier }: { tier: Tier }) {
  const count = tier.rx > 120 ? 12 : tier.rx > 80 ? 10 : 6
  return Array.from({ length: count }, (_, i) =>
    onRim(tier.rx - 22, tier.top - 5, (i / count) * Math.PI * 2),
  )
    .sort((a, b) => a.y - b.y)
    .map(({ x, y }) => (
      <g key={`${x}-${y}`}>
        <ellipse cx={round(x)} cy={round(y + 8)} rx="15" ry="5" fill={GANACHE} fillOpacity="0.45" />
        <Rosette x={x} y={y + 1} r={14.5} />
        <Rosette x={x} y={y - 7} r={9.5} />
        <Rosette x={x} y={y - 13} r={5} />
      </g>
    ))
}

/** Corona de cerezas sobre rosetas, en el piso de arriba. */
function Cherries({ tier, url }: { tier: Tier; url: Url }) {
  const ring = tier.rx - 15
  const count = tier.rx > 120 ? 12 : tier.rx > 80 ? 8 : 6
  const spots = Array.from({ length: count }, (_, i) => onRim(ring, tier.top - 1, (i / count) * Math.PI * 2))
    .sort((a, b) => a.y - b.y)
  return spots.map(({ x, y }, i) => (
    <g key={`${x}-${y}`}>
      <Rosette x={x} y={y} r={11} />
      <g transform={`translate(${round(x)} ${round(y - 11)})`}>
        <path
          d={`M0-6C${i % 2 ? '2-15 7-20 12-23' : '-2-14-3-20 2-26'}`}
          fill="none"
          stroke="#5B6B3A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle r="8.2" fill={url('cereza')} />
        <path d="M-2.6-6.6Q0-4.6 2.6-6.6" fill="none" stroke="#5E0F1B" strokeWidth="1" strokeLinecap="round" />
        <ellipse cx="-3" cy="-2.8" rx="2.1" ry="1.4" fill="#fff" fillOpacity="0.8" transform="rotate(-35 -3 -2.8)" />
      </g>
    </g>
  ))
}

function Drip({ tier, above, seed, short, url }: { tier: Tier; above?: Tier; seed: number; short: boolean; url: Url }) {
  const { rx, ry, top } = tier
  const { path, shines } = dripPath(tier, seed, short ? 0.3 : 0.62)
  return (
    <g>
      <path d={path} fill="#3B2119" fillOpacity="0.16" transform="translate(2 3)" />
      <path d={path} fill={url('ganache')} />
      <ellipse cx={CX} cy={top} rx={rx} ry={ry} fill="#4A2B20" />
      <ellipse cx={CX} cy={top} rx={rx} ry={ry} fill={url('tapa')} fillOpacity="0.45" />
      <path d={frontArc(rx - 2, top + 2.5)} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="2" />
      <path d={shines} stroke="#fff" strokeOpacity="0.3" strokeWidth="1.6" strokeLinecap="round" />
      {above && <TierShadow above={above} top={top} url={url} />}
    </g>
  )
}

/** Chispas repartidas por la tapa y el costado; más juntas cerca de la orilla. */
function Sprinkles({ tier, above, seed, clear }: { tier: Tier; above?: Tier; seed: number; clear: boolean }) {
  const { rx, top, bottom } = tier
  const height = bottom - top
  const side = Array.from({ length: Math.round(rx * 0.75) }, (_, i) => {
    const angle = Math.PI * (0.03 + 0.94 * noise(seed + i))
    const depth = noise(seed + i + 500) ** 1.7
    const { x, y } = onRim(rx - 1, top + 4 + depth * (height - 12), angle)
    return { x, y, hidden: clear && Math.abs(x - CX) < rx * 0.74 && depth > 0.2 }
  })
  const inner = above ? above.rx + 5 : 0
  const lid = Array.from({ length: Math.round(rx * (above ? 0.2 : 0.42)) }, (_, i) => {
    const radius = inner + (rx - 7 - inner) * Math.sqrt(noise(seed + i + 900))
    return { ...onRim(radius, top, Math.PI * 2 * noise(seed + i + 1300)), hidden: false }
  })
  return [...side, ...lid].map(
    ({ x, y, hidden }, i) =>
      !hidden && (
        <rect
          key={i}
          x="-3.4"
          y="-1.25"
          width="6.8"
          height="2.5"
          rx="1.25"
          fill={SPRINKLES[i % SPRINKLES.length]}
          stroke="#3B2119"
          strokeOpacity="0.14"
          strokeWidth="0.5"
          transform={`translate(${round(x)} ${round(y)}) rotate(${Math.round(noise(i + seed + 60) * 180)})`}
        />
      ),
  )
}

const ROSES = {
  blush: ['#F3CFCB', '#E9B3AF', '#D98F8E'],
  ivory: ['#FFF8EC', '#F6E7D0', '#E6CBA4'],
  wine: ['#C9677A', '#AE4A60', '#7E2B40'],
}

const petal = (r: number) => `M0 0C${-r * 0.75}-${r * 0.2} ${-r * 0.7}-${r * 1.02} 0-${r}C${r * 0.7}-${r * 1.02} ${r * 0.75}-${r * 0.2} 0 0Z`

function Rose({ x, y, r, tone, turn = 0 }: { x: number; y: number; r: number; tone: keyof typeof ROSES; turn?: number }) {
  const [outer, middle, core] = ROSES[tone]
  const ring = (count: number, radius: number, offset: number, fill: string) =>
    Array.from({ length: count }, (_, i) => (
      <path
        key={`${radius}-${i}`}
        d={petal(radius)}
        fill={fill}
        stroke={core}
        strokeOpacity="0.55"
        strokeWidth={0.7 / (r / 10)}
        transform={`rotate(${offset + (360 / count) * i})`}
      />
    ))
  return (
    <g transform={`translate(${round(x)} ${round(y)}) scale(${r / 10}) rotate(${turn})`}>
      {ring(6, 10, 0, outer)}
      {ring(5, 7.6, 24, middle)}
      {ring(4, 5, 10, outer)}
      <circle r="2.5" fill={middle} />
      <path d="M-1.8.6C-1.6-2 1.6-2 1.8.2 1.8 1.9-.4 2-.5.6" fill="none" stroke={core} strokeWidth="0.8" strokeLinecap="round" />
    </g>
  )
}

const Leaf = ({ x, y, turn, size = 1 }: { x: number; y: number; turn: number; size?: number }) => (
  <g transform={`translate(${round(x)} ${round(y)}) rotate(${turn}) scale(${size})`}>
    <path d="M0 0C6-9 17-10 27-2 18 6 7 7 0 0Z" fill="#8C9C74" />
    <path d="M0 0C9-2 18-3 27-2" fill="none" stroke="#5F6F4B" strokeWidth="0.9" />
  </g>
)

/** Ramo arriba y una cascada que baja por los escalones, sin tapar el frente. */
function Flowers({ tiers }: { tiers: Tier[] }) {
  const top = tiers[tiers.length - 1]
  const bottom = tiers[0]
  const k = 0.72 + top.rx / 480
  const y = top.top
  return (
    <g>
      <g transform={`translate(${CX} ${round(y)}) scale(${round(k * 100) / 100})`}>
        <Leaf x={-34} y={-6} turn={200} />
        <Leaf x={-22} y={-24} turn={232} />
        <Leaf x={24} y={-26} turn={-48} />
        <Leaf x={38} y={-6} turn={-8} size={1.1} />
        <Leaf x={20} y={10} turn={26} size={0.9} />
        <Rose x={-14} y={-24} r={15} tone="ivory" />
        <Rose x={17} y={-25} r={14} tone="wine" turn={20} />
        <Rose x={-30} y={-7} r={17} tone="blush" turn={12} />
        <Rose x={33} y={-5} r={16} tone="blush" turn={40} />
        <Rose x={2} y={-4} r={20} tone="ivory" turn={30} />
        <Rose x={-12} y={10} r={9} tone="wine" turn={8} />
        <Rose x={21} y={11} r={10} tone="ivory" turn={16} />
      </g>

      {/* Escalones: la cascada baja alternando los lados. */}
      {tiers.slice(0, -1).map((tier, index) => {
        const side = index % 2 ? -1 : 1
        const { x, y: py } = onRim(tier.rx - 15, tier.top, side > 0 ? Math.PI * 0.2 : Math.PI * 0.8)
        return (
          <g key={tier.top} transform={`translate(${round(x)} ${round(py)}) scale(${side} 1)`}>
            <Leaf x={8} y={4} turn={42} size={0.9} />
            <Leaf x={-16} y={4} turn={168} size={0.8} />
            <Rose x={-15} y={-4} r={13} tone="blush" />
            <Rose x={11} y={2} r={11} tone="ivory" turn={25} />
            <Rose x={0} y={-12} r={11} tone="wine" turn={50} />
            <Rose x={20} y={16} r={8} tone="blush" turn={10} />
          </g>
        )
      })}

      {/* Detalle en la base, del lado contrario. */}
      <g transform={`translate(${round(CX - bottom.rx * 0.8)} ${round(BASE + 12)})`}>
        <Leaf x={-12} y={0} turn={196} size={0.9} />
        <Leaf x={16} y={6} turn={14} size={0.9} />
        <Rose x={-11} y={-3} r={12} tone="ivory" />
        <Rose x={9} y={2} r={14} tone="blush" turn={15} />
        <Rose x={25} y={8} r={8} tone="wine" />
      </g>
    </g>
  )
}

/** Moño de satín recargado en la orilla del piso de arriba. */
function Bow({ tier }: { tier: Tier }) {
  const { x, y } = onRim(tier.rx, tier.top + 5, Math.PI * 0.69)
  const size = 0.72 + tier.rx / 420
  return (
    <g transform={`translate(${round(x)} ${round(y)}) rotate(5) scale(${round(size * 100) / 100})`} stroke="#8E3B4B" strokeWidth="0.8" strokeLinejoin="round">
      <path d="M-3 3C-9 18-15 28-24 40L-14 38-9 46C-4 32 1 18 2 5Z" fill="#CF7F8B" />
      <path d="M3 3C8 18 13 27 23 37L13 37 10 45C4 32-1 18-2 5Z" fill="#DB929C" />
      <path d="M0 0C-12-17-32-20-37-11-41-2-36 11-28 12-18 13-8 8 0 0Z" fill="#E2A0A8" />
      <path d="M0 0C12-17 32-20 37-11 41-2 36 11 28 12 18 13 8 8 0 0Z" fill="#E2A0A8" />
      <path d="M0 0C-11-8-24-11-30-7-32 0-27 6-21 6-13 6-6 4 0 0Z" fill="#B85F70" />
      <path d="M0 0C11-8 24-11 30-7 32 0 27 6 21 6 13 6 6 4 0 0Z" fill="#B85F70" />
      <path d="M-34-12C-24-16-13-11-6-5M34-12C24-16 13-11 6-5" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-6-5C-3-8 3-8 6-5 8-1 8 3 6 6 3 8-3 8-6 6-8 3-8-1-6-5Z" fill="#E9AEB5" />
      <path d="M-2.5-5C-3.5-1-3.5 2-2.5 6M2-5.5C2.8-1 2.8 2 2 6" fill="none" strokeOpacity="0.5" />
    </g>
  )
}

/** Topper de corazón dorado; con flores va más alto para asomarse sobre el ramo. */
function HeartTopper({ tier, raised }: { tier: Tier; raised: boolean }) {
  const y = tier.top - (raised ? 78 : 58)
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${CX} ${y + 20}V${tier.top}`} stroke="#A98343" strokeWidth="2.2" />
      <g transform={`translate(${CX} ${y})`}>
        <path d="M0 21C-30 3-25-19-12-19-5-19-1-14 0-9 1-14 5-19 12-19 25-19 30 3 0 21Z" stroke="#A98343" strokeWidth="5" />
        <path d="M0 21C-30 3-25-19-12-19-5-19-1-14 0-9 1-14 5-19 12-19 25-19 30 3 0 21Z" stroke="#DDBE83" strokeWidth="3" />
        <path d="M-19-9C-18-14-15-16.500-11-17" stroke="#FFF4DA" strokeWidth="1.5" />
      </g>
    </g>
  )
}

interface PipedTextProps {
  text: string
  tier: Tier
  look: CakeLook
  dark: boolean
  id: (name: string) => string
}

/** Dedicatoria "duyada" al frente: los renglones siguen la curva del pastel. */
function PipedText({ text, tier, look, dark, id }: PipedTextProps) {
  const { rx, top, bottom } = tier
  const height = bottom - top
  const start = top + height * (look === 'drip' ? 0.37 : look === 'liso' ? 0.1 : 0.14)
  const end = bottom - (look === 'vintage' ? 12 : 8)
  const { size, lines } = fitText(text, rx * (look === 'flores' ? 1.25 : 1.4), end - start)
  const leading = size * 1.02
  const first = (start + end) / 2 - (lines.length * leading) / 2 + size * 0.74

  return (
    <g
      className="font-serif lining-nums italic"
      fontSize={size}
      fontWeight="600"
      textAnchor="middle"
      fill={dark ? '#FBF1E2' : '#5A2F24'}
      stroke={dark ? '#3B2119' : '#FFFFFF'}
      strokeOpacity={dark ? 0.35 : 0.5}
      strokeWidth="1.6"
      style={{ paintOrder: 'stroke' }}
    >
      {lines.map((line, i) => (
        <g key={i}>
          <path id={id(`renglon${i}`)} d={frontArc(rx, first + i * leading)} fill="none" stroke="none" />
          <text>
            <textPath href={`#${id(`renglon${i}`)}`} startOffset="50%">
              {line}
            </textPath>
          </text>
        </g>
      ))}
    </g>
  )
}

/** Tarjeta de papel con filo dorado, apoyada frente a la base. */
function Card({ text }: { text: string }) {
  const [width, height] = [196, 78]
  const { size, lines } = fitText(text, width - 30, height - 20)
  const leading = size * 1.02
  return (
    <m.g
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: seda }}
    >
      <g transform={`translate(${CX + 72} ${BASE + 54}) rotate(-3)`}>
        <rect x={-width / 2 + 3} y={-height / 2 + 5} width={width} height={height} fill="#3B2119" fillOpacity="0.18" />
        <rect x={-width / 2} y={-height / 2} width={width} height={height} fill="#FFFBF3" stroke={GOLD} />
        <rect x={-width / 2 + 5} y={-height / 2 + 5} width={width - 10} height={height - 10} fill="none" stroke={GOLD} strokeWidth="0.7" />
        <g className="font-serif lining-nums italic" fontSize={size} fontWeight="500" textAnchor="middle" fill="#4A2B20">
          {lines.map((line, i) => (
            <text key={i} y={round(-(lines.length * leading) / 2 + size * 0.76 + i * leading)}>
              {line}
            </text>
          ))}
        </g>
      </g>
    </m.g>
  )
}
