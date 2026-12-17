import { seo, store } from '../config/store'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Ficha del negocio para buscadores, generada desde la configuración. */
export const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': seo.businessTypes,
  name: store.name,
  slogan: store.tagline,
  telephone: `+${store.whatsapp.number}`,
  sameAs: [store.instagram.url],
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${store.address.street}, ${store.address.neighborhood}`,
    postalCode: store.address.postalCode,
    addressLocality: store.address.city,
    addressRegion: store.address.state,
    addressCountry: 'MX',
  },
  openingHoursSpecification: store.hours.flatMap(({ days, hours }) =>
    hours
      ? [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: days.map((day) => DAYS[day]),
            opens: hours.open,
            closes: hours.close,
          },
        ]
      : [],
  ),
})
