/* ════════════════════════════════════════════════════════════════════════
   CONFIGURACIÓN DEL SITIO

   Este es el único archivo que necesitas editar para cambiar datos o para
   adaptar la página a otro cliente.

   Cómo editar sin romper nada:
   · Cambia solo lo que está entre comillas 'así', los números y true / false.
   · Respeta las comas al final de cada línea.
   · Si un texto lleva apóstrofo, escribe el texto entre comillas dobles "así".
   · Al terminar ejecuta  npm run build : si algo falta, te dice qué es.
   ════════════════════════════════════════════════════════════════════════ */

/**
 * Foto propia. Guarda el archivo en la carpeta  public/fotos  y escribe su nombre.
 * Ejemplo:  fotoPropia('lotus.jpg', 'Rebanada de cheesecake Lotus')
 *
 * @param {string} archivo  Nombre exacto, respetando mayúsculas y minúsculas
 * @param {string} descripcion  Qué se ve en la foto (accesibilidad y buscadores)
 * @param {string} [enfoque]  Opcional, qué parte conservar al recortar: '50% 20%'
 */
export const fotoPropia = (archivo, descripcion, enfoque) => ({
  url: `/fotos/${archivo}`,
  alt: descripcion,
  reference: false,
  focus: enfoque,
})

/**
 * Foto de Unsplash. Muestra siempre la etiqueta "Foto de referencia".
 *
 * @param {string} id
 * @param {string} descripcion
 * @param {string} [enfoque]
 */
const fotoUnsplash = (id, descripcion, enfoque) => ({
  url: `https://images.unsplash.com/${id}`,
  alt: descripcion,
  reference: true,
  focus: enfoque,
})

/** @type {import('./src/config/types.ts').SiteConfig} */
export const config = {
  // ─── 1. NEGOCIO ─────────────────────────────────────────────────────────
  business: {
    name: 'SORELLA',
    tagline: 'Dulces momentos para siempre',

    whatsapp: {
      number: '529613163887', // con clave de país, sin espacios ni signo +
      display: '+52 961 316 3887', // como se lee en la página
    },

    // ─── Redes sociales ───
    instagram: {
      handle: '@sorellareposteria',
      url: 'https://www.instagram.com/sorellareposteria/',
    },

    address: {
      street: 'Taxco 115',
      neighborhood: 'Fraccionamiento Residencial Hacienda',
      postalCode: '29030',
      city: 'Tuxtla Gutiérrez',
      state: 'Chiapas',
      country: 'México',
    },

    // Días: 0 domingo, 1 lunes, 2 martes, 3 miércoles, 4 jueves, 5 viernes, 6 sábado.
    // Con  hours: null  el día aparece como cerrado y no se aceptan pedidos.
    hours: [
      { label: 'Martes a viernes', days: [2, 3, 4, 5], hours: { open: '10:00', close: '20:00' } },
      { label: 'Sábado y domingo', days: [6, 0], hours: { open: '10:00', close: '18:00' } },
      { label: 'Lunes', days: [1], hours: null },
    ],

    services: [
      'Consumo en el local',
      'Recoger en tienda',
      'Entrega a domicilio',
      'Pasteles personalizados',
      'Mesas de postres',
      'Catering',
    ],

    petFriendly: true,
    acceptsCards: true,
    timeZone: 'America/Mexico_City',
    currency: 'MXN',
  },

  // ─── 2. COLORES ─────────────────────────────────────────────────────────
  // El texto debe contrastar bien con los dos fondos y con el acento.
  colors: {
    background: '#F7F3EB', // fondo principal (crema)
    backgroundAlt: '#EFE5D8', // bloques secundarios (lino)
    text: '#30251F', // textos, iconos y botones (espresso)
    accent: '#D9B7B1', // acento (rosa empolvado)
    detail: '#C4A77D', // detalles finos (champagne)
    error: '#8C2F2B', // avisos de los formularios
  },

  // ─── 3. GOOGLE Y VISTA PREVIA AL COMPARTIR ──────────────────────────────
  seo: {
    title: 'SORELLA | Pastelería y cafetería en Tuxtla Gutiérrez',
    description:
      'Cheesecakes, pasteles, vintage cakes, tartaletas y café en Tuxtla Gutiérrez, Chiapas. Arma tu pedido y envíalo por WhatsApp.',
    shareTitle: 'SORELLA: Dulces momentos para siempre',
    // Imagen de 1200 × 630 px en formato JPG, guardada en la carpeta  public
    shareImage: '/vista-previa.jpg',
    shareImageAlt: 'SORELLA, pastelería y cafetería en Tuxtla Gutiérrez',
    // Déjalo vacío en Vercel o Netlify: la dirección se detecta sola.
    // Si usas otro hosting escribe el dominio:  'https://www.tudominio.com'
    siteUrl: '',
    // Tipo de negocio para Google: https://schema.org/LocalBusiness
    businessTypes: ['Bakery', 'CafeOrCoffeeShop'],
  },

  // ─── 4. TEXTOS DE LA PÁGINA ─────────────────────────────────────────────
  texts: {
    heroPrimaryButton: 'Ver el catálogo',
    heroSecondaryButton: 'Diseñar mi pastel',

    creationsTitle: 'Nuestras creaciones',
    creationsText:
      'Cheesecakes, pasteles, tartaletas y café para una tarde cualquiera o para el día que llevas meses esperando.',

    catalogTitle: 'Elige tu antojo',
    searchPlaceholder: 'Buscar: fresa, café, Lotus',
    customTileTitle: '¿Imaginas algo que no está aquí?',
    customTileLink: 'Diseña tu pastel',

    designerTitle: 'Diseña tu pastel',
    designerText: 'Elige cada detalle y míralo tomar forma.',
    designerProductName: 'Pastel diseñado',

    celebrationTitle: 'Hay momentos que merecen algo especial',
    celebrationText:
      'Para bodas y eventos grandes. Cuéntanos qué estás celebrando y preparamos contigo el pastel, la mesa de postres o el catering.',
    celebrationQuestion: '¿Qué vamos a celebrar?',
    celebrationSmallCake: '¿Buscas solo un pastel? Diséñalo aquí',
    styleHint: 'Colores, temática o un pastel que te haya gustado',
    detailsHint: 'Sabores, alergias, lugar de entrega o lo que debamos saber',

    houseTitle: 'Nuestra casa',
    houseText: 'Ven por una rebanada y quédate a la sobremesa.',

    galleryTitle: 'Universo Sorella',
    galleryText: 'Lo más reciente de la casa está en Instagram.',

    emptyCartTitle: 'Aún no eliges nada dulce.',
    orderNotesHint: 'Tamaño, sabores, mensaje para el pastel o alergias',
    allergyNote:
      'Si tienes alguna alergia, cuéntanos en las observaciones del pedido antes de confirmar.',
  },

  // ─── 5. FOTOS DE LAS SECCIONES ──────────────────────────────────────────
  photos: {
    hero: fotoUnsplash(
      'photo-1776722092589-0128155b2d2b',
      'Pastel cubierto con rosetas de betún color marfil sobre un plato de cristal',
      '50% 46%',
    ),
    house: fotoUnsplash(
      'photo-1728761390316-935ffeb3fbcc',
      'Barra de madera junto a un ventanal con vista a un árbol, con luz cálida de tarde',
    ),
    houseDetail: fotoUnsplash(
      'photo-1761102912927-aad1776fcc2d',
      'Rebanada de pastel marmoleado junto a una taza de café y flores',
      '60% 80%',
    ),
  },

  // En computadora se muestran las primeras cuatro; en celular, todas.
  gallery: [
    fotoUnsplash('photo-1774660811169-1174148a4880', 'Mesa con postres en charolas de cristal y rosas blancas'),
    fotoUnsplash('photo-1620980776848-84ac10194945', 'Tartaletas con crema y frutos rojos sobre madera', '50% 70%'),
    fotoUnsplash('photo-1577998474517-7eeeed4e448a', 'Pastel blanco con bengalas encendidas y mandarinas', '50% 80%'),
    fotoUnsplash('photo-1561940329-7382e6704231', 'Pastel con flores, macarons y cupcakes en tonos rosa'),
    fotoUnsplash('photo-1559496417-e7f25cb247f3', 'Vaso de café con leche entre sombras de hojas'),
  ],

  // ─── 6. CATEGORÍAS DEL CATÁLOGO ─────────────────────────────────────────
  categories: [
    {
      id: 'cheesecakes',
      name: 'Cheesecakes',
      photo: fotoUnsplash('photo-1702716059244-f3e8cf359112', 'Rebanada de cheesecake con salsa y fresa sobre un plato rosa'),
    },
    {
      id: 'pasteles',
      name: 'Pasteles',
      photo: fotoUnsplash('photo-1641848421644-a1603f016f51', 'Rebanada de pastel con crema y fresas sobre una mesa de madera'),
    },
    {
      id: 'tartas-cafeteria',
      name: 'Tartas y Cafetería',
      photo: fotoUnsplash('photo-1534778101976-62847782c213', 'Taza de café con arte latte sobre una mesa de madera', '50% 80%'),
    },
  ],

  // ─── 7. PRODUCTOS ───────────────────────────────────────────────────────
  // price: null  muestra "Precio por confirmar". Para poner precio:  price: 680
  // id: único por producto, sin espacios ni acentos.
  // category: igual al id de una de las categorías de arriba.
  products: [
    // ── Cheesecakes ──────────────────────────────────────────────
    {
      id: 'cheesecake-gloria-sevillanas',
      name: 'Cheesecake Gloria Sevillanas',
      category: 'cheesecakes',
      description: 'Cheesecake inspirado en la gloria, el dulce mexicano de leche quemada y nuez.',
      price: null,
      photo: fotoUnsplash('photo-1693947471468-c1d404413a2f', 'Rebanada de cheesecake con cubierta de caramelo', '50% 50%'),
    },
    {
      id: 'cheesecake-frutos-rojos',
      name: 'Cheesecake de frutos rojos',
      category: 'cheesecakes',
      description: 'Cheesecake cremoso con una cubierta brillante de frutos rojos.',
      price: null,
      photo: fotoUnsplash('photo-1553882299-9601a48ebe6a', 'Cheesecake cubierto con frutos rojos en almíbar', '60% 60%'),
    },
    {
      id: 'cheesecake-lotus',
      name: 'Cheesecake Lotus',
      category: 'cheesecakes',
      description: 'Cheesecake con el sabor especiado y acaramelado de la galleta Lotus.',
      price: null,
      photo: fotoUnsplash('photo-1690890396140-7b1c16e7aa3d', 'Rebanada de cheesecake con crema y galleta de caramelo', '35% 50%'),
    },
  
    // ── Pasteles ─────────────────────────────────────────────────
    {
      id: 'pastel-tres-leches',
      name: 'Pastel de tres leches',
      category: 'pasteles',
      description: 'El clásico de las celebraciones mexicanas: pan suave bañado en tres leches.',
      price: null,
      photo: fotoUnsplash('photo-1673974798330-23e8f4c9ae05', 'Rebanada de pastel húmedo con frambuesas', '50% 55%'),
    },
    {
      id: 'pastel-chocolate',
      name: 'Pastel de chocolate',
      category: 'pasteles',
      description: 'Para quienes siempre eligen chocolate.',
      price: null,
      photo: fotoUnsplash('photo-1602351447937-745cb720612f', 'Pastel de chocolate con cobertura que escurre', '40% 60%'),
    },
    {
      id: 'vintage-cakes',
      name: 'Vintage cakes',
      category: 'pasteles',
      description: 'Pastel decorado con duya al estilo vintage. Cuéntanos color, tamaño y mensaje en las observaciones del pedido.',
      price: null,
      photo: fotoUnsplash('photo-1664589076780-295c86106e93', 'Pastel vintage rosa en forma de corazón con bordes de betún', '45% 55%'),
    },
    {
      id: 'mostachon-fresa',
      name: 'Mostachón de fresa',
      category: 'pasteles',
      description: 'Base crujiente de mostachón, crema y fresas.',
      price: null,
      photo: fotoUnsplash('photo-1761637604365-d57cb1ab6f67', 'Postre de merengue con crema y fresas', '50% 55%'),
    },
  
    // ── Tartas y Cafetería ───────────────────────────────────────
    {
      id: 'tartaletas',
      name: 'Tartaletas',
      category: 'tartas-cafeteria',
      description: 'Tartas individuales. Pregúntanos por los sabores disponibles.',
      price: null,
      photo: fotoUnsplash('photo-1771556621626-353ce8ecb5e9', 'Tartaleta con moras y frambuesas bajo luz cálida', '50% 60%'),
    },
    {
      id: 'cafes',
      name: 'Cafés',
      category: 'tartas-cafeteria',
      description: 'El acompañante de cualquier rebanada. Indica tu preparación favorita en las observaciones.',
      price: null,
      photo: fotoUnsplash('photo-1514432324607-a09d9b4aefdd', 'Taza de café negro recién servido sobre una mesa de madera'),
    },
    {
      id: 'lattes',
      name: 'Lattes',
      category: 'tartas-cafeteria',
      description: 'Café con leche cremosa, para quedarse un rato más.',
      price: null,
      photo: fotoUnsplash('photo-1621135177072-57c9b6242e7a', 'Latte en taza blanca sobre una mesa de madera clara', '50% 65%'),
    },
    {
      id: 'refreshers',
      name: 'Refreshers',
      category: 'tartas-cafeteria',
      description: 'Bebidas frías y frutales. Pregúntanos por los sabores del día.',
      price: null,
      photo: fotoUnsplash('photo-1573500883698-e3ef47a95feb', 'Bebidas frías rosadas con hielo, fresa y limón', '25% 50%'),
    },
  ],

  // ─── 8. BODAS Y EVENTOS GRANDES ─────────────────────────────────────────
  celebrationEvents: [
    {
      id: 'bodas',
      name: 'Bodas',
      photo: fotoUnsplash('photo-1764380746142-b35392fe7428', 'Pastel blanco de tres pisos con guirnaldas de betún y cerezas', '50% 60%'),
    },
    {
      id: 'aniversarios',
      name: 'Aniversarios',
      photo: fotoUnsplash('photo-1788876892990-1262984c37b2', 'Pastel blanco decorado con rosas naturales'),
    },
    {
      id: 'mesas-de-postres',
      name: 'Mesas de postres',
      photo: fotoUnsplash('photo-1774660811156-af780020091c', 'Mesa de postres con bombones, flores blancas y pastel'),
    },
    {
      id: 'catering',
      name: 'Catering para eventos',
      photo: fotoUnsplash('photo-1765946026563-4f9db06eb328', 'Mesa de postres al aire libre bajo un árbol'),
    },
  ],

  // ─── 9. DISEÑADOR DE PASTELES ───────────────────────────────────────────
  // El total se calcula solo:  precio del tamaño + lo que sume cada opción.
  //
  //   price: 450   suma 450 pesos
  //   price: 0     está incluido, no cambia el total
  //   price: null  "por confirmar" (mientras el tamaño esté en null, no hay total)
  //
  // La primera opción de tamaños, pisos, colores, decoraciones y coberturas es la
  // que aparece elegida al abrir el diseñador.
  cakeDesigner: {
    // Mientras sea true, la página y el mensaje de WhatsApp aclaran que los precios
    // son de ejemplo. Cuando pongas los tuyos, cámbialo a false.
    examplePrices: true,

    // Estilos rápidos: cada uno aplica un color y una decoración de las listas de abajo.
    // accent es el toque final del dibujo: 'moño', 'chispas', 'corazón' o null.
    themes: [
      { id: 'coquette', name: 'Vintage / Coquette', color: 'rosa', decoration: 'vintage', accent: 'moño' },
      { id: 'minimalista', name: 'Minimalista', color: 'marfil', decoration: 'liso', accent: null },
      { id: 'floral', name: 'Floral', color: 'lavanda', decoration: 'flores', accent: null },
      { id: 'infantil', name: 'Infantil', color: 'cielo', decoration: 'liso', accent: 'chispas' },
      { id: 'chocolate-lover', name: 'Chocolate Lover', color: 'cacao', decoration: 'drip', accent: null },
      { id: 'aniversario', name: 'Aniversario', color: 'marfil', decoration: 'flores', accent: 'corazón' },
    ],

    // Tamaños y precio base
    sizes: [
      { id: 'chico', name: 'Chico', servings: 10, price: 450 },
      { id: 'mediano', name: 'Mediano', servings: 20, price: 780 },
      { id: 'grande', name: 'Grande', servings: 30, price: 1100 },
    ],

    // Pisos (el dibujo admite 1, 2 o 3)
    tiers: [
      { id: '1', name: '1 piso', count: 1, price: 0 },
      { id: '2', name: '2 pisos', count: 2, price: 250 },
      { id: '3', name: '3 pisos', count: 3, price: 480 },
    ],

    // Color del betún
    colors: [
      { id: 'rosa', name: 'Rosa empolvado', hex: '#EFC6C4', price: 0 },
      { id: 'marfil', name: 'Marfil', hex: '#F8EEDD', price: 0 },
      { id: 'durazno', name: 'Durazno', hex: '#F5CDB0', price: 0 },
      { id: 'mantequilla', name: 'Mantequilla', hex: '#F6E3AE', price: 0 },
      { id: 'salvia', name: 'Verde salvia', hex: '#C3CFB4', price: 0 },
      { id: 'cielo', name: 'Azul cielo', hex: '#C0D6E4', price: 0 },
      { id: 'lavanda', name: 'Lavanda', hex: '#D3C7E6', price: 0 },
      { id: 'cacao', name: 'Cacao', hex: '#80543F', price: 40 },
    ],

    // Decoración. look es el dibujo: 'liso', 'vintage', 'drip' o 'flores'.
    decorations: [
      { id: 'liso', name: 'Liso', look: 'liso', price: 0 },
      { id: 'vintage', name: 'Vintage con olanes y cerezas', look: 'vintage', price: 180 },
      { id: 'drip', name: 'Drip de chocolate', look: 'drip', price: 120 },
      { id: 'flores', name: 'Flores', look: 'flores', price: 220 },
    ],

    // Sabor del pan
    flavors: [
      { id: 'vainilla', name: 'Vainilla', price: 0 },
      { id: 'chocolate', name: 'Chocolate', price: 0 },
      { id: 'red-velvet', name: 'Red Velvet', price: 60 },
      { id: 'tres-leches', name: 'Tres Leches', price: 50 },
      { id: 'zanahoria', name: 'Zanahoria', price: 50 },
    ],

    // Relleno
    fillings: [
      { id: 'fresa', name: 'Fresa', price: 0 },
      { id: 'durazno', name: 'Durazno', price: 0 },
      { id: 'cajeta', name: 'Cajeta', price: 40 },
      { id: 'queso-crema', name: 'Queso crema', price: 60 },
      { id: 'nutella', name: 'Nutella', price: 80 },
    ],

    // Cobertura
    coatings: [
      { id: 'betun', name: 'Betún de mantequilla', price: 0 },
      { id: 'chantilly', name: 'Chantilly', price: 40 },
      { id: 'fondant', name: 'Fondant', price: 180 },
    ],

    // Dónde va la dedicatoria. Solo se cobra si el cliente escribe una.
    dedicationPlaces: [
      { id: 'pastel', name: 'Escrita en el pastel', price: 0 },
      { id: 'tarjeta', name: 'En una tarjeta', price: 35 },
    ],
    dedicationMaxLength: 60, // letras que caben en el pastel
  },
}
