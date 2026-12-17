/** Agrega tamaño y formato óptimos a fotos de Unsplash; respeta las propias. */
const isUnsplash = (url: string) => url.startsWith('https://images.unsplash.com/')

const WIDTHS = [320, 480, 720, 960, 1280, 1600, 2200]

export const photoSrc = (url: string, width: number) =>
  isUnsplash(url) ? `${url}?auto=format&fit=crop&q=72&w=${width}` : url

export const photoSrcSet = (url: string) =>
  isUnsplash(url) ? WIDTHS.map((w) => `${photoSrc(url, w)} ${w}w`).join(', ') : undefined
