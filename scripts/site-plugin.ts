import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { config } from '../config.js'

const PUBLIC_DIR = join(import.meta.dirname, '..', 'public')

/**
 * Comprueba que el archivo exista en /public con ese nombre exacto.
 * Windows ignora mayúsculas y minúsculas, pero los servidores de Vercel y Netlify
 * no: "Lotus.JPG" y "lotus.jpg" funcionarían aquí y saldrían rotas allá.
 */
function publicFileProblem(url: string) {
  let folder = PUBLIC_DIR
  for (const part of decodeURI(url).split('/').filter(Boolean)) {
    const names = existsSync(folder) ? readdirSync(folder) : []
    if (!names.includes(part)) {
      const similar = names.find((name) => name.toLowerCase() === part.toLowerCase())
      return similar
        ? `"public${url}": el archivo se llama "${similar}". Escríbelo igual, con las mismas mayúsculas.`
        : `"public${url}" no existe.`
    }
    folder = join(folder, part)
  }
  return null
}

const duplicates = (ids: string[]) => ids.filter((id, index) => ids.indexOf(id) !== index)

function findProblems() {
  const { business, colors, seo, photos, gallery, categories, products, celebrationEvents, celebrationNeeds, tasting, cakeDesigner } =
    config
  const problems: string[] = []

  if (!/^\d{10,15}$/.test(business.whatsapp.number)) {
    problems.push('business.whatsapp.number debe llevar solo números, con clave de país.')
  }
  for (const [name, value] of Object.entries(colors)) {
    if (!/^#[0-9a-f]{6}$/i.test(value)) {
      problems.push(`colors.${name}: "${value}" no es un color válido. Usa el formato #A1B2C3.`)
    }
  }

  const { themes, sizes, tiers, colors: cakeColors, decorations, dedicationPlaces } = cakeDesigner
  const { flavors, fillings, coatings } = cakeDesigner
  const extras = [tiers, cakeColors, decorations, flavors, fillings, coatings, dedicationPlaces]

  const categoryIds = categories.map(({ id }) => id)
  for (const id of [
    ...duplicates(products.map((product) => product.id)),
    ...duplicates(categoryIds),
    ...[celebrationEvents, celebrationNeeds, tasting.slots, tasting.modes].flatMap((options) =>
      duplicates(options.map(({ id }) => id)),
    ),
    ...products.flatMap(({ variants = [] }) => duplicates(variants.map(({ id }) => id))),
    ...[themes, sizes, ...extras].flatMap((options) => duplicates(options.map(({ id }) => id))),
  ]) {
    problems.push(`El id "${id}" está repetido.`)
  }
  for (const { name, category, price, variants } of products) {
    if (!categoryIds.includes(category)) {
      problems.push(`"${name}" usa la categoría "${category}", que no existe.`)
    }
    if ((price === undefined) === (variants === undefined) || variants?.length === 0) {
      problems.push(`"${name}" necesita price o variants, solo uno de los dos.`)
    }
    const prices = variants ? variants.map((variant) => variant.price) : [price ?? null]
    if (prices.some((amount) => amount !== null && !(amount > 0))) {
      problems.push(`"${name}" tiene un precio no válido. Usa un número mayor a 0 o null.`)
    }
  }

  for (const { name, price } of sizes) {
    if (price !== null && !(price > 0)) {
      problems.push(`Tamaño "${name}": el precio base debe ser un número mayor a 0 o null.`)
    }
  }
  for (const { name, price } of extras.flat()) {
    if (price !== null && !(price >= 0)) {
      problems.push(`Opción "${name}" del diseñador: usa un número, 0 si está incluida, o null.`)
    }
  }

  for (const { name, hex } of cakeColors) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) {
      problems.push(`Color "${name}" del diseñador: "${hex}" no es válido. Usa el formato #A1B2C3.`)
    }
  }
  for (const { name, color, decoration } of themes) {
    if (!cakeColors.some(({ id }) => id === color)) {
      problems.push(`La temática "${name}" usa el color "${color}", que no existe.`)
    }
    if (!decorations.some(({ id }) => id === decoration)) {
      problems.push(`La temática "${name}" usa la decoración "${decoration}", que no existe.`)
    }
  }

  const urls = [
    ...Object.values(photos),
    ...gallery,
    tasting.photo,
    ...[...categories, ...products, ...celebrationEvents].map(({ photo }) => photo),
  ].map(({ url }) => url)
  for (const url of new Set([...urls, seo.shareImage])) {
    if (url.startsWith('https://')) continue
    const problem = url.startsWith('/')
      ? publicFileProblem(url)
      : `"${url}" debe empezar con "/" (archivo en public) o con "https://".`
    if (problem) problems.push(`Imagen ${problem}`)
  }
  return problems
}

/** Dominio público: el de config.js o el que informa Vercel / Netlify al publicar. */
function siteUrl() {
  const { env } = process
  const url =
    config.seo.siteUrl ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (env.NETLIFY && env.URL) ||
    ''
  return url.replace(/\/+$/, '')
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function favicon() {
  const { colors, business } = config
  const initial = escapeHtml([...business.name][0])
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${colors.text}"/><text x="32" y="47" text-anchor="middle" font-family="Garamond, Georgia, serif" font-size="46" fill="${colors.background}">${initial}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** Pasa los datos de config.js a index.html y detiene el build si algo está mal. */
export function sitePlugin(): Plugin {
  let isBuild = false

  return {
    name: 'sitio',
    configResolved(resolved) {
      isBuild = resolved.command === 'build'
    },
    buildStart() {
      const problems = findProblems()
      if (problems.length > 0) {
        const message = `Revisa config.js:\n${problems.map((problem) => `  - ${problem}`).join('\n')}`
        if (isBuild) this.error(message)
        this.warn(message)
      }

      if (!isBuild) return
      if (!siteUrl()) {
        this.warn(
          'No se conoce el dominio. En Vercel y Netlify se detecta solo; en otro hosting escribe seo.siteUrl en config.js para que WhatsApp muestre la foto.',
        )
      }
      const { shareImage } = config.seo
      if (shareImage.startsWith('/') && statSync(join(PUBLIC_DIR, shareImage)).size > 300_000) {
        this.warn('La imagen de vista previa pesa más de 300 KB; WhatsApp podría no mostrarla.')
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const { business, colors, seo } = config
        const base = siteUrl()
        const values: Record<string, string> = {
          name: business.name,
          phone: business.whatsapp.display,
          title: seo.title,
          description: seo.description,
          shareTitle: seo.shareTitle,
          shareImage: seo.shareImage.startsWith('/') ? base + seo.shareImage : seo.shareImage,
          shareImageAlt: seo.shareImageAlt,
          themeColor: colors.background,
          favicon: favicon(),
        }
        const filled = html.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
          if (!(key in values)) throw new Error(`index.html usa {{${key}}}, que no existe.`)
          return escapeHtml(values[key])
        })

        return {
          html: filled,
          tags: [
            {
              tag: 'style',
              children: `:root{--marca-fondo:${colors.background};--marca-fondo-alt:${colors.backgroundAlt};--marca-texto:${colors.text};--marca-acento:${colors.accent};--marca-detalle:${colors.detail};--marca-error:${colors.error}}`,
              injectTo: 'head' as const,
            },
            ...(base
              ? [
                  { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' as const },
                  { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' as const },
                ]
              : []),
          ],
        }
      },
    },
  }
}
