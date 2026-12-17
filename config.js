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

/**
 * Foto libre guardada en  public/fotos  que no es del negocio: lleva la etiqueta
 * "Foto de referencia".
 *
 * @param {string} archivo
 * @param {string} descripcion
 * @param {string} [enfoque]
 */
const fotoDeReferencia = (archivo, descripcion, enfoque) => ({
  ...fotoPropia(archivo, descripcion, enfoque),
  reference: true,
})

// Precios de las bebidas. Con dos precios, el cliente elige Caliente o Frío.
/** @param {number} precio */
const soloCaliente = (precio) => [{ id: 'caliente', name: 'Caliente', price: precio }]
/** @param {number} precio */
const soloFrio = (precio) => [{ id: 'frio', name: 'Frío', price: precio }]
/** @param {number} caliente @param {number} frio */
const calienteFrio = (caliente, frio) => [...soloCaliente(caliente), ...soloFrio(frio)]

/** @type {import('./src/config/types.ts').SiteConfig} */
export const config = {
  // ─── 1. NEGOCIO ─────────────────────────────────────────────────────────
  business: {
    name: 'SORELLA',
    tagline: 'Dulces momentos para siempre',

    whatsapp: {
      // Número de PRUEBAS. Antes de abrir al público regresa el de SORELLA:
      // number: '529613163887'   display: '+52 961 316 3887'
      number: '529611159091', // con clave de país, sin espacios ni signo +
      display: '+52 961 115 9091', // como se lee en la página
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
      'Cheesecakes, pasteles, tartas y café en Tuxtla Gutiérrez, Chiapas. Arma tu pedido y envíalo por WhatsApp.',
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
      'Cheesecakes, pasteles, tartas y café para una tarde cualquiera o para el día que llevas meses esperando.',

    catalogTitle: 'Elige tu antojo',
    searchPlaceholder: 'Buscar: Lotus, matcha, limón',
    customTileTitle: '¿Imaginas algo que no está aquí?',
    customTileLink: 'Diseña tu pastel',

    designerTitle: 'Diseña tu pastel',
    designerText: 'Elige cada detalle y míralo tomar forma.',
    designerProductName: 'Pastel diseñado',

    celebrationTitle: 'Hay momentos que merecen algo especial',
    celebrationText:
      'Para bodas, XV años y eventos grandes. Cotiza lo que necesitas o ven a probar antes de decidir.',
    celebrationSmallCake: '¿Buscas solo un pastel? Diséñalo aquí',
    quoteTab: 'Cotizar pedido para evento',
    quoteTabText: 'Dinos qué necesitas y cuántos son.',
    tastingTab: 'Agendar cita de degustación',
    tastingTabText: 'Prueba y platica tu idea con nosotros.',
    detailsHint: 'Colores, sabores, alergias, lugar de entrega o lo que debamos saber',
    tastingHint: 'Sabores, tipo de evento o dudas que quieras resolver',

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
      id: 'individuales',
      name: 'Individuales',
      photo: fotoUnsplash('photo-1702716059244-f3e8cf359112', 'Rebanada de cheesecake con salsa y fresa sobre un plato rosa'),
    },
    {
      id: 'medianos',
      name: 'Medianos',
      photo: fotoUnsplash('photo-1589660117682-0728d988a2d2', 'Pastel entero con crema, fresas y zarzamoras'),
    },
    {
      id: 'bebidas',
      name: 'Bebidas',
      photo: fotoUnsplash('photo-1534778101976-62847782c213', 'Taza de café con arte latte sobre una mesa de madera', '50% 80%'),
    },
  ],

  // ─── 7. PRODUCTOS ───────────────────────────────────────────────────────
  // price: 89    precio del producto. Con  price: null  dice "Precio por confirmar".
  // variants     en lugar de price, cuando el cliente elige una versión con su propio
  //              precio:  calienteFrio(50, 55), soloCaliente(45), soloFrio(75)  o una
  //              lista como la de Alfajores.
  // id           único por producto, sin espacios ni acentos.
  // category     igual al id de una de las categorías de arriba.
  products: [
    // ── Individuales ─────────────────────────────────────────────
    {
      id: 'cheesecake-lotus',
      name: 'Cheesecake Lotus',
      category: 'individuales',
      description: 'Cheesecake con el sabor especiado y acaramelado de la galleta Lotus.',
      price: 89,
      photo: fotoUnsplash('photo-1690890396140-7b1c16e7aa3d', 'Rebanada de cheesecake con crema y galleta de caramelo', '35% 50%'),
    },
    {
      id: 'cheesecake-frutos-rojos',
      name: 'Cheesecake de frutos rojos',
      category: 'individuales',
      description: 'Cheesecake cremoso con una cubierta brillante de frutos rojos.',
      price: 89,
      photo: fotoUnsplash('photo-1553882299-9601a48ebe6a', 'Cheesecake cubierto con frutos rojos en almíbar', '60% 60%'),
    },
    {
      id: 'cheesecake-glorias',
      name: 'Cheesecake de glorias',
      category: 'individuales',
      description: 'Cheesecake inspirado en las glorias, el dulce mexicano de leche quemada y nuez.',
      price: 87,
      photo: fotoUnsplash('photo-1693947471468-c1d404413a2f', 'Rebanada de cheesecake con cubierta de caramelo', '50% 50%'),
    },
    {
      id: 'cheesecake-tortuga',
      name: 'Cheesecake tortuga',
      category: 'individuales',
      description: 'Cheesecake al estilo tortuga, la combinación clásica de chocolate, caramelo y nuez.',
      price: 87,
      photo: fotoUnsplash('photo-1583528225108-295481722b35', 'Cheesecake con chocolate y caramelo que escurre', '50% 50%'),
    },
    {
      id: 'rebanada-tres-leches',
      name: 'Rebanada de tres leches',
      category: 'individuales',
      description: 'El clásico de las celebraciones mexicanas: pan suave bañado en tres leches.',
      price: 40,
      photo: fotoUnsplash('photo-1673974798330-23e8f4c9ae05', 'Rebanada de pastel húmedo con frambuesas', '50% 55%'),
    },
    {
      id: 'rebanada-wonka',
      name: 'Rebanada Wonka',
      category: 'individuales',
      description: 'Rebanada individual. Pregúntanos por sus sabores.',
      price: 75,
      photo: fotoUnsplash('photo-1768260731727-275f15ed2556', 'Rebanada de pastel de chocolate con crema y cereza', '50% 50%'),
    },
    {
      id: 'rebanada-reeses',
      name: "Rebanada Reese's",
      category: 'individuales',
      description: 'Rebanada con el sabor de los chocolates de crema de cacahuate.',
      price: 75,
      photo: fotoUnsplash('photo-1517427294546-5aa121f68e8a', 'Rebanada de pastel de chocolate en capas', '50% 70%'),
    },
    {
      id: 'rebanada-zanahoria-lotus',
      name: 'Rebanada de zanahoria con crema Lotus',
      category: 'individuales',
      description: 'Pastel de zanahoria con crema de galleta Lotus.',
      price: 75,
      photo: fotoUnsplash('photo-1595080623303-c5ae68d73e92', 'Rebanada de pastel especiado junto a una taza de té', '60% 60%'),
    },
    {
      id: 'tarta-maracuya-chocolate',
      name: 'Tarta de maracuyá con chocolate',
      category: 'individuales',
      description: 'Tarta individual: lo ácido del maracuyá con chocolate.',
      price: 82,
      photo: fotoUnsplash('photo-1645752612050-11387096849c', 'Tartas individuales de chocolate', '35% 50%'),
    },
    {
      id: 'tarta-queso-de-cabra',
      name: 'Tarta de queso de cabra',
      category: 'individuales',
      description: 'Con chocolate, higos y/o fresa. Escribe tu combinación en las observaciones del pedido.',
      price: 82,
      photo: fotoUnsplash('photo-1771556621626-353ce8ecb5e9', 'Tartaleta con moras y frambuesas bajo luz cálida', '50% 60%'),
    },
    {
      id: 'tarta-limon',
      name: 'Tarta de limón',
      category: 'individuales',
      description: 'Tarta individual de limón.',
      price: 82,
      photo: fotoUnsplash('photo-1785695797215-4345de8ab06c', 'Tarta de limón decorada con frutos rojos', '45% 50%'),
    },
    {
      id: 'tarta-platano',
      name: 'Tarta de plátano',
      category: 'individuales',
      description: 'Tarta individual de plátano.',
      price: 82,
      photo: fotoUnsplash('photo-1550597621-b7aa1060b623', 'Rebanada de postre con caramelo y plátanos al fondo', '70% 60%'),
    },
    {
      id: 'sorellitos',
      name: 'Sorellitos',
      category: 'individuales',
      description: 'Un antojo individual de la casa. Pregúntanos por los sabores del día.',
      price: 48,
      photo: fotoUnsplash('photo-1508349307373-ab2edc239589', 'Postres pequeños variados sobre una base de cristal', '50% 50%'),
    },
    {
      id: 'brownies',
      name: 'Brownies',
      category: 'individuales',
      description: 'Brownie de chocolate.',
      price: 50,
      photo: fotoUnsplash('photo-1606313564200-e75d5e30476c', 'Brownies de chocolate apilados', '55% 50%'),
    },
    {
      id: 'alfajores',
      name: 'Alfajores',
      category: 'individuales',
      description: 'Galletas suaves con relleno dulce. Llévate dos y te salen mejor.',
      variants: [
        { id: '1-pieza', name: '1 pieza', price: 17 },
        { id: '2-piezas', name: '2 piezas', price: 30 },
      ],
      photo: fotoDeReferencia('alfajor.jpg', 'Alfajor relleno con coco en la orilla', '50% 50%'),
    },

    // ── Medianos ─────────────────────────────────────────────────
    {
      id: 'pastel-tres-leches-dulce-de-leche',
      name: 'Pastel de tres leches con dulce de leche',
      category: 'medianos',
      description: 'Pastel mediano de tres leches con dulce de leche.',
      price: 320,
      photo: fotoUnsplash('photo-1757450296755-f875c2dc80bf', 'Pastel rectangular con cubierta cremosa y una rebanada servida', '65% 50%'),
    },
    {
      id: 'cheesecake-frutos-rojos-mediano',
      name: 'Cheesecake de frutos rojos mediano',
      category: 'medianos',
      description: 'Nuestro cheesecake de frutos rojos, en tamaño mediano para compartir.',
      price: 360,
      photo: fotoUnsplash('photo-1622621746668-59fb299bc4d7', 'Cheesecake entero cubierto de fresas', '60% 50%'),
    },
    {
      id: 'cheesecake-glorias-mediano',
      name: 'Cheesecake de glorias mediano',
      category: 'medianos',
      description: 'Nuestro cheesecake de glorias, en tamaño mediano para compartir.',
      price: 355,
      photo: fotoUnsplash('photo-1710362778452-07fabf048bb1', 'Cheesecake entero al que le falta una rebanada', '50% 50%'),
    },
    {
      id: 'cheesecake-tortuga-mediano',
      name: 'Cheesecake tortuga mediano',
      category: 'medianos',
      description: 'Nuestro cheesecake tortuga, en tamaño mediano para compartir.',
      price: 355,
      photo: fotoUnsplash('photo-1578521167428-56f5504efafc', 'Cheesecake con hilos de chocolate y nuez', '35% 50%'),
    },
    {
      id: 'cheesecake-lotus-mediano',
      name: 'Cheesecake Lotus mediano',
      category: 'medianos',
      description: 'Nuestro cheesecake Lotus, en tamaño mediano para compartir.',
      price: 390,
      photo: fotoUnsplash('photo-1599743527873-5930a502cfc4', 'Postre con galletas de caramelo encima', '55% 60%'),
    },

    // ── Bebidas ──────────────────────────────────────────────────
    {
      id: 'americano',
      name: 'Americano',
      category: 'bebidas',
      description: 'Café negro, recién hecho.',
      variants: soloCaliente(45),
      photo: fotoUnsplash('photo-1514432324607-a09d9b4aefdd', 'Taza de café negro recién servido sobre una mesa de madera'),
    },
    {
      id: 'flat-white',
      name: 'Flat white',
      category: 'bebidas',
      description: 'Espresso con leche cremosa.',
      variants: soloCaliente(70),
      photo: fotoUnsplash('photo-1506372023823-741c83b836fe', 'Taza de café con arte latte sobre una mesa oscura', '45% 50%'),
    },
    {
      id: 'latte',
      name: 'Latte',
      category: 'bebidas',
      description: 'Café con leche cremosa, para quedarse un rato más.',
      variants: calienteFrio(50, 55),
      photo: fotoUnsplash('photo-1621135177072-57c9b6242e7a', 'Latte en taza blanca sobre una mesa de madera clara', '50% 65%'),
    },
    {
      id: 'chai-latte',
      name: 'Chai latte',
      category: 'bebidas',
      description: 'Té chai especiado con leche.',
      variants: calienteFrio(70, 75),
      photo: fotoUnsplash('photo-1777013486360-699af7c80ff3', 'Bebida con espuma y canela en taza clara', '50% 50%'),
    },
    {
      id: 'vainilla-latte',
      name: 'Vainilla latte',
      category: 'bebidas',
      description: 'Latte con vainilla.',
      variants: calienteFrio(55, 60),
      photo: fotoUnsplash('photo-1593443320739-77f74939d0da', 'Latte con dibujo de hoja en la espuma', '50% 50%'),
    },
    {
      id: 'avellana-latte',
      name: 'Avellana latte',
      category: 'bebidas',
      description: 'Latte con avellana.',
      variants: calienteFrio(55, 60),
      photo: fotoUnsplash('photo-1780683072483-81ee520613ae', 'Latte cremoso con corazones en la espuma', '50% 50%'),
    },
    {
      id: 'ferrero-latte',
      name: 'Ferrero latte',
      category: 'bebidas',
      description: 'Latte inspirado en el chocolate con avellana.',
      variants: calienteFrio(65, 70),
      photo: fotoUnsplash('photo-1757672096062-95ef4bae941d', 'Dos vasos con crema e hilos de chocolate', '65% 50%'),
    },
    {
      id: 'caramel-latte',
      name: 'Caramel latte',
      category: 'bebidas',
      description: 'Latte con caramelo.',
      variants: calienteFrio(65, 70),
      photo: fotoUnsplash('photo-1461023058943-07fcbe16d735', 'Vaso de café frío con leche', '35% 60%'),
    },
    {
      id: 'matcha-latte',
      name: 'Matcha latte',
      category: 'bebidas',
      description: 'Té matcha con leche.',
      variants: calienteFrio(50, 55),
      photo: fotoDeReferencia('matcha-latte.jpg', 'Taza de matcha latte con dibujo en la espuma'),
    },
    {
      id: 'matcha-vainilla',
      name: 'Matcha vainilla',
      category: 'bebidas',
      description: 'Matcha latte con vainilla.',
      variants: calienteFrio(70, 75),
      photo: fotoDeReferencia('matcha-vainilla.jpg', 'Vaso de matcha frío con popote'),
    },
    {
      id: 'orange-coffee',
      name: 'Orange coffee',
      category: 'bebidas',
      description: 'Café frío con naranja.',
      variants: soloFrio(75),
      photo: fotoUnsplash('photo-1684439670717-b1147a7e7534', 'Vaso con bebida fría color ámbar y hielo', '50% 60%'),
    },
    {
      id: 'mango-passion-refresher',
      name: 'Mango passion refresher',
      category: 'bebidas',
      description: 'Bebida fría de mango y maracuyá.',
      variants: soloFrio(75),
      photo: fotoUnsplash('photo-1625694947547-f946153a2d60', 'Vaso con bebida amarilla y hielo', '45% 50%'),
    },
    {
      id: 'berry-ginger-refresher',
      name: 'Berry ginger refresher',
      category: 'bebidas',
      description: 'Bebida fría de frutos rojos y jengibre.',
      variants: soloFrio(80),
      photo: fotoUnsplash('photo-1573500883698-e3ef47a95feb', 'Bebidas frías rosadas con hielo, fresa y limón', '25% 50%'),
    },
    {
      id: 'coco-berry-refresher',
      name: 'Coco berry refresher',
      category: 'bebidas',
      description: 'Bebida fría de coco y frutos rojos.',
      variants: soloFrio(80),
      photo: fotoUnsplash('photo-1683964022880-c2d93b41caf7', 'Bebida rosa con hielo y hojas de menta', '70% 50%'),
    },
    {
      id: 'ritual',
      name: 'Ritual',
      category: 'bebidas',
      description: 'Bebida fría de la casa. Pregúntanos qué lleva.',
      variants: soloFrio(75),
      photo: fotoUnsplash('photo-1654923064639-834d2bf32716', 'Vasos con bebidas frías y fruta deshidratada', '35% 50%'),
    },
    {
      id: 'fit-caramel-latte',
      name: 'Fit caramel latte',
      category: 'bebidas',
      description: 'La versión fit del caramel latte. Pregúntanos por los ingredientes.',
      variants: calienteFrio(70, 75),
      photo: fotoUnsplash('photo-1761783768352-e7f42bfa9988', 'Latte espolvoreado en taza blanca', '55% 50%'),
    },
    {
      id: 'fit-vainilla-latte',
      name: 'Fit vainilla latte',
      category: 'bebidas',
      description: 'La versión fit del vainilla latte. Pregúntanos por los ingredientes.',
      variants: calienteFrio(60, 65),
      photo: fotoUnsplash('photo-1485808191679-5f86510681a2', 'Café con leche en taza azul claro', '50% 50%'),
    },
    {
      id: 'fit-matcha-latte-vainilla',
      name: 'Fit matcha latte vainilla',
      category: 'bebidas',
      description: 'La versión fit del matcha con vainilla. Pregúntanos por los ingredientes.',
      variants: calienteFrio(75, 80),
      photo: fotoDeReferencia('matcha-fit.jpg', 'Vaso de matcha caliente con espuma'),
    },
  ],

  // ─── 8. CELEBRACIONES Y EVENTOS ─────────────────────────────────────────
  // Pestaña "Cotizar pedido para evento"
  celebrationEvents: [
    {
      id: 'boda',
      name: 'Boda',
      photo: fotoUnsplash('photo-1764380746142-b35392fe7428', 'Pastel blanco de tres pisos con guirnaldas de betún y cerezas', '50% 60%'),
    },
    {
      id: 'xv',
      name: 'XV años',
      photo: fotoUnsplash('photo-1788876892990-1262984c37b2', 'Pastel blanco decorado con rosas naturales'),
    },
    {
      id: 'cumpleanos',
      name: 'Cumpleaños',
      photo: fotoUnsplash('photo-1765150399819-ed5b9e13ff1b', 'Dos manos sostienen un pastel vintage de corazón con velas encendidas', '70% 45%'),
    },
    {
      id: 'empresarial',
      name: 'Empresarial',
      photo: fotoUnsplash('photo-1774660811156-af780020091c', 'Mesa de postres con bombones, flores blancas y pastel'),
    },
  ],
  celebrationNeeds: [
    { id: 'pastel', name: 'Pastel principal de varios pisos' },
    { id: 'mesa', name: 'Mesa de postres individuales' },
    { id: 'bocaditos', name: 'Bocaditos y alfajores' },
  ],

  // Pestaña "Agendar cita de degustación"
  tasting: {
    photo: fotoUnsplash('photo-1529942458412-eda69f76291d', 'Rebanada de pastel y cafés servidos junto a una ventana'),
    // until: hora en que termina cada horario; ya no se ofrece para hoy si pasó.
    slots: [
      { id: 'manana', name: 'Mañana', until: '12:00' },
      { id: 'tarde', name: 'Tarde', until: '20:00' },
    ],
    modes: [
      { id: 'presencial', name: 'Presencial en cafetería' },
      { id: 'llamada', name: 'Llamada o videollamada' },
    ],
  },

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
    // Con true, la página y el mensaje de WhatsApp aclaran que los precios son de ejemplo.
    examplePrices: false,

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

    // Tamaños y precio base. maxTiers es el máximo de pisos que admite cada uno.
    sizes: [
      { id: 'chico', name: 'Chico', servings: 10, maxTiers: 2, price: 450 },
      { id: 'mediano', name: 'Mediano', servings: 20, maxTiers: 3, price: 780 },
      { id: 'grande', name: 'Grande', servings: 30, maxTiers: 3, price: 1100 },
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
