# SORELLA

Tienda en línea de SORELLA, pastelería y cafetería en Tuxtla Gutiérrez, Chiapas. El pedido se arma en el sitio y se envía por WhatsApp.

```bash
npm install
npm run dev            # desarrollo en http://localhost:5173
npm run dev -- --host  # igual, y visible desde el celular en el mismo Wi-Fi
npm run build          # revisa config.js y genera la versión final en /dist
npm run preview        # abre la versión final
npm run fotos          # comprueba que las fotos alojadas en internet respondan
```

## Adaptar a otro cliente

1. Edita **`config.js`**: nombre, eslogan, WhatsApp, redes, colores, textos, categorías, productos, opciones y precios del diseñador de pasteles, y datos para Google.
2. Reemplaza **`public/vista-previa.jpg`** (1200 × 630 px, menos de 300 KB). Es la imagen que sale al compartir el enlace.
3. Guarda las fotos propias en **`public/fotos/`** y úsalas en `config.js` con `fotoPropia('archivo.jpg', 'Descripción')`.
4. En el diseñador de pasteles (sección 9 de `config.js`) pon los precios reales y cambia `examplePrices` a `false`. Mientras sea `true`, la página y el mensaje de WhatsApp aclaran que los precios son de ejemplo.
5. Ejecuta `npm run build`. Si falta una foto, se repite un id o un color está mal escrito, el build se detiene y dice qué corregir.

## Publicar

Conecta el repositorio en Vercel o Netlify con estos valores: comando `npm run build`, carpeta `dist`.

La vista previa en WhatsApp necesita la dirección completa del sitio. Vercel y Netlify la informan al compilar. Si subes la carpeta `dist` a mano o usas otro hosting, escribe antes el dominio en `seo.siteUrl` de `config.js` y vuelve a compilar.

## Estructura

- `config.js`: datos del cliente
- `src/sections`: secciones de la página, detalle de producto y pedido
- `src/components`: piezas compartidas (botones, campos, fotos, paneles, animaciones)
- `src/lib/design.ts`: cálculo y resumen del pastel diseñado
- `src/components/CakePreview.tsx` y `cakeGeometry.ts`: dibujo del pastel en vivo
- `src/cart`: estado del pedido y guardado en `localStorage`
- `src/lib`: mensajes de WhatsApp, horario, validación y formato
- `scripts`: revisión de datos y metadatos al compilar

Tecnología: Vite, React, TypeScript, Tailwind CSS, Framer Motion y Lucide.
