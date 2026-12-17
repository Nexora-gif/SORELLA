// npm run fotos: comprueba que las fotos alojadas en internet sigan respondiendo.
// Las de /public se revisan solas en cada `npm run build`.
import { config } from '../config.js'

const { photos, gallery, categories, products, celebrationEvents, cakeDesigner } = config
const urls = new Set(
  [
    ...Object.values(photos),
    ...gallery,
    cakeDesigner.photo,
    ...[...categories, ...products, ...celebrationEvents, ...cakeDesigner.coatings].map(({ photo }) => photo),
  ]
    .map(({ url }) => url)
    .filter((url) => url.startsWith('https://')),
)

let broken = 0
for (const url of urls) {
  const problem = await fetch(url.includes('unsplash') ? `${url}?w=320` : url, {
    signal: AbortSignal.timeout(20_000),
  }).then(
    (response) => {
      const type = response.headers.get('content-type') ?? ''
      return response.ok && type.startsWith('image/') ? null : `${response.status} ${type}`
    },
    (error) => error.message,
  )
  if (problem) {
    broken++
    console.error(`ROTA  ${url}  (${problem})`)
  }
}

console.log(broken ? `${broken} de ${urls.size} fotos con problemas.` : `${urls.size} fotos en línea, todas responden.`)
process.exitCode = broken ? 1 : 0
