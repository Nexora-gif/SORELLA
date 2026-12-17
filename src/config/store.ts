/**
 * Puente entre /config.js (donde se editan los datos) y los componentes.
 * Aquí no hay nada que cambiar al adaptar el sitio.
 */
import { config } from '../../config.js'

export type * from './types'

export const store = config.business
export const {
  texts,
  seo,
  photos,
  gallery,
  categories,
  products,
  celebrationEvents,
  cakeDesigner,
} = config

/** Mientras quede alguna foto de banco, el pie de página lo aclara. */
export const hasReferencePhotos = [
  ...Object.values(photos),
  ...gallery,
  cakeDesigner.photo,
  ...[...categories, ...products, ...celebrationEvents, ...cakeDesigner.coatings].map(
    ({ photo }) => photo,
  ),
].some(({ reference }) => reference)

export const fullAddress = [
  store.address.street,
  store.address.neighborhood,
  store.address.postalCode,
  store.address.city,
  store.address.state,
  store.address.country,
].join(', ')

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
