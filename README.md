# Vitela's Gifts & Clothes — Sitio web

> **LEE ESTO ANTES DE CAMBIAR CUALQUIER COSA, Y ACTUALÍZALO AL TERMINAR.**
>
> Este README es la fuente de contexto del proyecto, para personas y para asistentes de IA.
>
> 1. **Antes** de hacer un cambio, lee este archivo completo.
> 2. **Después** de hacer un cambio, actualiza las secciones afectadas en el mismo commit
>    (estructura, páginas, comandos, pendientes) y agrega una línea al
>    [Historial de cambios](#historial-de-cambios).
>
> Si el README y el código no coinciden, el README está desactualizado: corrígelo.

## Qué es

Sitio oficial de **Vitela's Gifts & Clothes**, un negocio familiar de Aguascalientes, México,
que vende regalos y ropa personalizada (tazas, playeras, sudaderas, termos, llaveros) con
impresión DTF y sublimación, a mayoreo y menudeo.

El sitio es un **escaparate**: no hay carrito, pagos ni cuentas. Su objetivo es que el
visitante vea los productos y precios y **escriba por WhatsApp** para cotizar. Toda decisión
de diseño debe facilitar ese paso.

- **Público:** clientes finales, casi todos desde el celular. Diseña primero para móvil.
- **Idioma:** español de México, trato de "tú".
- **Estilo:** profesional y minimalista. Blanco y negro con el rojo de la marca como acento.

## Tecnología

| Pieza | Detalle |
| --- | --- |
| Framework | React 19 + React Router 7 (SPA, solo frontend) |
| Build | Vite 4 |
| Estilos | CSS plano con variables (sin Tailwind ni librerías de UI) |
| Hosting | Netlify (configurado en `netlify.toml`, publica `vitelas/client/dist`) |
| Backend | **No hay.** Los datos son archivos estáticos dentro del repo |

## Comandos

Todo se ejecuta desde `vitelas/client`:

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo en http://localhost:3000
npm run build     # build de producción en dist/
npm run preview   # servir el build para probarlo
npm run images    # regenerar las imágenes optimizadas (ver "Imágenes")
```

No hay tests ni linter configurados. Antes de subir cambios, corre `npm run build` y revisa
el sitio en ancho de celular (390 px) y de escritorio.

## Estructura

```
Vitela-s/
├── README.md                 ← este archivo
├── netlify.toml              ← build, redirección de SPA y headers
├── docs/                     ← PDF original del catálogo
├── mug/                      ← modelo 3D de taza (para el Estudio de diseño, en desarrollo)
└── vitelas/client/           ← la aplicación
    ├── index.html            ← metadatos (título, descripción, Open Graph) y fuente
    ├── public/               ← se copia tal cual al sitio: catalog.pdf, favicon, og-image
    ├── media/                ← originales de imágenes. NO se despliega ni se importa
    │   ├── originales/
    │   │   ├── facebook/     ← 752 fotos de productos reales y mockups sacadas de la página de
    │   │   │                    Facebook, por categoría (playeras, tazas, sudaderas, ...).
    │   │   │                    De aquí salen las fotos de la galería y de las categorías.
    │   │   └── stock/        ← fotos de banco CC0 + CREDITOS.md (origen de todo lo de terceros)
    │   └── tools/            ← script para quitar fondos (bgeraser.py)
    ├── scripts/
    │   └── optimize-images.mjs
    └── src/
        ├── main.jsx          ← punto de entrada
        ├── App.jsx           ← rutas y estructura general (navbar, footer, botón de WhatsApp)
        ├── theme.css         ← sistema de diseño: variables, botones, tarjetas, rejillas
        ├── App.css           ← estilos de cada sección del sitio
        ├── assets/           ← imágenes optimizadas (las genera `npm run images`)
        │   ├── galeria/      ← fotos de trabajos, dos tamaños por foto (ver `data/works.js`)
        │   └── ilustraciones/ ← dibujos SVG de encabezados (Open Doodles, CC0)
        ├── config/
        │   ├── socials.js    ← WhatsApp, teléfono y redes. ÚNICO lugar con datos de contacto
        │   ├── nav.js        ← enlaces del menú (navbar, menú móvil y footer)
        │   └── faq.js        ← preguntas y respuestas del asistente (chatbot)
        ├── components/       ← NavBar, Footer, Icon, WhatsAppLink, WhatsAppButton, ChatBot,
        │                        WorkGrid y Lightbox (rejilla de trabajos y visor de fotos)
        ├── hooks/            ← usePageTitle
        ├── pages/            ← una página por ruta
        ├── data/
        │   ├── works.js      ← LISTA DE LA GALERÍA: qué foto, de qué original y su descripción
        │   └── products.js   ← productos y precios (lo usa el catálogo en desarrollo)
        └── utils/            ← format.js (moneda), faqMatch.js (elige la respuesta del
                                 asistente), workImages.js (URLs de las fotos de la galería)
```

## Páginas

| Ruta | Archivo | Contenido |
| --- | --- | --- |
| `/` | `pages/Home.jsx` | Hero con carrusel, categorías, trabajos realizados (8 fotos), servicios |
| `/catalog` | `pages/ProvisionalCatalog.jsx` | Catálogo en PDF: visor en escritorio, botones abrir/descargar en celular |
| `/gallery` | `pages/Gallery.jsx` | Galería de trabajos entregados, con filtros por producto y visor de fotos |
| `/size-guides` | `pages/SizeGuides.jsx` | Guías de tallas, se amplían al tocarlas |
| `/about` | `pages/About.jsx` | Historia, técnicas, proceso de pedido |
| `/contact` | `pages/Contact.jsx` | WhatsApp, teléfono, Facebook, Instagram |
| cualquier otra | `pages/NotFound.jsx` | Página 404 |

La página de inicio se carga de inmediato; las demás se cargan cuando se visitan
(`lazy` en `App.jsx`). Al agregar una página nueva: créala en `pages/`, regístrala en
`App.jsx` con `lazy`, llama a `usePageTitle('Nombre')` y, si va en el menú, agrégala a
`config/nav.js`.

### Código en desarrollo (existe, pero no está enrutado)

No lo borres ni lo des por terminado; todavía no se muestra al público:

- `pages/Catalog.jsx` — catálogo en HTML con filtros y precios desde `data/products.js`.
  Pendiente: fotos propias de cada producto (hoy usa imágenes de otros sitios como prueba)
  y verificar los precios contra el PDF vigente.
- `pages/ProductDetail.jsx` — detalle de producto. Tiene un botón "Añadir al carrito" sin función.
- `pages/DesignStudio.jsx` — vista previa 3D de una taza con el diseño del cliente
  (usa `three` y `@react-three/*`; el modelo está en `mug/`).
- `components/Filters.jsx`, `ProductCard.jsx`, `Pagination.jsx`, `hooks/useQueryParams.js`
  — piezas de una versión anterior con API; sin uso actual.
- `pages/wip.css` — estilos de `Catalog.jsx` y `ProductDetail.jsx`, sin adaptar al diseño actual.

### Asistente de preguntas (chatbot)

`components/ChatBot.jsx`, presente en todas las páginas (botón negro sobre el de WhatsApp).
**No usa IA ni servidor:** compara la pregunta con palabras clave (`config/faq.js`,
lógica en `utils/faqMatch.js`) y responde con textos ya escritos. Si no encuentra
respuesta, ofrece seguir por WhatsApp con la pregunta ya escrita. Son 12 temas; el de
"Ver trabajos hechos" lleva a `/gallery`.

- Responde **solo con datos confirmados del negocio**. Horarios, dirección del taller y
  costo de envío no están confirmados: el asistente manda a WhatsApp para eso. Cuando
  se confirmen, agrégalos a `faq.js`.
- Al cambiar precios, tiempos o condiciones en el sitio, revisa también `faq.js`.
- La burbuja "¿Tienes dudas?" aparece una vez por visita (`sessionStorage`).

## Reglas de diseño

El sistema vive en `src/theme.css`. Antes de escribir CSS nuevo, revisa si ya existe la pieza.

- **Colores y medidas:** usa siempre las variables (`--brand`, `--ink`, `--muted`, `--line`,
  `--radius`…). No escribas colores sueltos. Los colores de redes (`--whatsapp`,
  `--facebook`, `--instagram`) son solo para sus íconos.
- **El rojo es acento:** botón principal, enlaces, íconos y una palabra destacada por título.
  Nada de fondos rojos grandes ni degradados.
- **Tipografía:** Montserrat solo para títulos y botones; el texto usa la fuente del sistema.
- **Piezas listas:** `.container`, `.section`, `.section-alt`, `.section-head`, `.grid`
  (`.grid-2/3/4`), `.card`, `.btn` (`.btn-primary`, `.btn-outline`, `.btn-ghost`),
  `.eyebrow`, `.lead`, `.link-arrow`, `.icon-badge`, `.check-list`, `.split`, `.cta-band`.
  Para fotos de trabajos: `.work-grid` (rejilla cuadrada con descripción al pie y lupa),
  `.filter-row` + `.chip` (filtros) y `.lightbox` (visor a pantalla completa).
- **Fotos de trabajos:** se muestran con `<WorkGrid works={...} />`, que ya incluye el visor
  (`Lightbox`): teclas Esc y flechas, bloqueo del scroll de fondo y foco atrapado dentro.
- **Íconos:** `<Icon name="..." />` (`components/Icon.jsx`). No uses emojis como íconos.
  Son de Lucide (lucide.dev) y los logotipos de marca de Simple Icons; para agregar uno,
  copia su SVG de esos sitios a `Icon.jsx`. No mezcles otros estilos de íconos.
- **Ilustraciones:** estilo Open Doodles (línea negra con acento rojo de marca), en
  `src/assets/ilustraciones/`. Van en encabezados de página; en celular se ocultan donde
  empujarían los botones hacia abajo (`.hero-illustration.is-desktop-only`).
- **Imágenes de terceros:** solo con licencia que permita uso comercial sin atribución
  (CC0 / dominio público), y registradas en `media/originales/stock/CREDITOS.md`.
- **Navbar:** blanca arriba del todo y roja con logo blanco al bajar (`is-scrolled` en
  `NavBar.jsx`, umbral `SCROLL_THRESHOLD`). El logo blanco es el mismo `logo.webp` con
  `filter` en CSS. La barra del navegador del celular (`theme-color`) cambia junto con ella.
  Los enlaces llevan ícono en escritorio; entre 901 y 1080 px se ocultan para que quepan.
- **Animación:** sutil y con propósito. Usa `--ease-out` y duraciones de 0.15–0.5 s. Las
  entradas al hacer scroll usan `animation-timeline: view()` dentro de `@supports`, así que
  en navegadores sin soporte el contenido se ve normal. Anima con `translate` y no con
  `transform` cuando el elemento ya tiene un hover con `transform` (tarjetas). Todo respeta
  `prefers-reduced-motion`.
- **WhatsApp:** usa `<WhatsAppLink>` o `waLink()`; nunca escribas el número a mano.
- **Una acción principal por pantalla:** un solo `.btn-primary`; lo demás, `.btn-outline` o enlace.
- **Móvil:** todo debe verse bien a 390 px sin scroll horizontal; botones de 44 px de alto o más.
- **Accesibilidad:** texto alternativo en imágenes con contenido (`alt=""` si son decorativas),
  `aria-label` en botones que solo tienen ícono, y que todo funcione con teclado.

## Imágenes

Las imágenes pesan: son lo que más afecta la velocidad del sitio.

- Los **originales** van en `vitelas/client/media/originales/` y nunca se importan desde el código.
- El sitio solo usa los **WebP** de `src/assets/`, generados por `scripts/optimize-images.mjs`.

Para agregar o cambiar una imagen:

1. Guarda el original en `media/originales/`.
2. Agrega una línea en la lista `JOBS` de `scripts/optimize-images.mjs` (nombre, tamaño, calidad).
3. Corre `npm run images`.
4. Importa el `.webp` generado desde `src/assets/`.

Las imágenes que no están al inicio de la página llevan `loading="lazy"`.

**Galería de trabajos.** Las fotos de `/gallery` y de "Trabajos realizados" del inicio NO
van en `JOBS`: se listan en `src/data/works.js` y el script les genera dos tamaños en
`src/assets/galeria/` (`<nombre>.webp`, recorte cuadrado de 520 px para la rejilla, y
`<nombre>-lg.webp`, foto completa de 1100 px para el visor). Para agregar un trabajo basta
con una línea en `works.js` y `npm run images`.

Las fotos que el sitio recorta (categorías, técnicas, galería) se generan ya recortadas
(`crop: [ancho, alto]` en `JOBS`), para no mandar píxeles que nunca se ven.

**Fotos propias de Facebook.** `media/originales/facebook/<categoría>/` tiene las fotos de la
página de Facebook del negocio que muestran un producto: fotos reales y mockups (estos llevan
`-mockup` al final del nombre). No incluye diseños planos sin producto ni fotos con datos
personales de clientes. Categorías: `playeras` (586), `tazas` (140), `sudaderas` (11),
`llaveros-placas` (7), `otros` (5: posavasos y frazada), `vidrio-tequileros` (2), `acero` (1).
Son las primeras 816 de 5,734 fotos de la página; el resto aún no está clasificado. Para usar
una en el sitio, sigue los pasos de arriba: nunca se importan directo.

Al elegir una foto para el sitio: que sea producto real ya entregado (no mockup), enfocado y
**sin caras ni datos personales de clientes**.

## Tareas frecuentes

| Quiero… | Qué hacer |
| --- | --- |
| Actualizar el catálogo | Reemplaza `vitelas/client/public/catalog.pdf` (mismo nombre) |
| Cambiar WhatsApp, teléfono o redes | `src/config/socials.js` |
| Cambiar el menú | `src/config/nav.js` |
| Cambiar o agregar respuestas del asistente | `src/config/faq.js` (instrucciones al inicio del archivo) |
| Cambiar fotos del carrusel del inicio | Lista `SLIDES` en `pages/Home.jsx` |
| Agregar o quitar fotos de la galería | `src/data/works.js` y luego `npm run images` |
| Cambiar qué fotos salen en "Trabajos realizados" | Lista `HOME_WORKS` en `src/data/works.js` |
| Agregar una guía de tallas | Lista `GUIDES` en `pages/SizeGuides.jsx` |
| Cambiar título o descripción para Google y redes | `vitelas/client/index.html` |
| Cambiar colores o tipografía | Variables al inicio de `src/theme.css` |

## Despliegue

Netlify construye y publica al recibir cambios en `main`, según `netlify.toml`
(base `vitelas/client`, comando `npm run build`, carpeta `dist`). Todas las rutas se
redirigen a `index.html` porque es una SPA.

## Pendientes

- [ ] Confirmar las cifras de "Nosotros" (5+ años, 1000+ clientes, 5000+ productos) con datos reales.
- [ ] Reemplazar el catálogo en PDF por el catálogo en HTML (`pages/Catalog.jsx`): es más
      rápido y cómodo en celular. Requiere fotos propias y precios verificados. Las fotos de
      `media/originales/facebook/` ya sirven para varios productos.
- [ ] Agregar dirección del taller, horario y mapa en Contacto.
- [ ] Clasificar el resto de las fotos de Facebook (quedan ~4,900 de 5,734) y ampliar la
      galería: hoy tiene 47 trabajos, faltan más de sudaderas, termos y llaveros.
- [ ] Reemplazar las fotos de banco que quedan (`producto-kits`, `promesa-*.webp`) por fotos
      propias: son las únicas que ya no muestran productos de Vitela's.
- [ ] Carrusel del inicio: hoy son renders de producto sobre fondo transparente. Valorar
      cambiarlos por fotos reales (habría que unificar el estilo de la sección).
- [ ] Confirmar horario, dirección del taller y costo de envío, y agregarlos al asistente.
- [ ] Definir el dominio final y agregar `sitemap.xml` y la URL absoluta de `og:image`.
- [ ] Decidir si el Estudio de diseño 3D se publica.

## Historial de cambios

Lo más reciente arriba. Una línea por cambio relevante.

- **2026-12-06** — Fotos propias en todo el sitio. Nueva página **Galería** (`/gallery`) con
  47 trabajos entregados, filtros por producto y visor a pantalla completa (`WorkGrid` y
  `Lightbox`). La lista vive en `src/data/works.js` y `npm run images` genera sus dos tamaños
  en `src/assets/galeria/`. El inicio muestra 8 de esas fotos en "Trabajos realizados"; las
  tarjetas de categorías del inicio y de "Lo que creamos" y las técnicas (DTF y sublimación)
  de Nosotros ya usan fotos propias en lugar de fotos de banco. Nuevo tema "Ver trabajos
  hechos" en el asistente y enlace "Galería" en el menú.

- **2026-12-06** — Originales de fotos propias: 752 fotos de productos reales y mockups de
  la página de Facebook en `media/originales/facebook/<categoría>/`. Aún no se usan en el sitio.
- **2026-11-22** — Asistente de preguntas frecuentes (chatbot sin IA ni servidor) en todas
  las páginas: 11 temas, sugerencias rápidas, respuesta a preguntas escritas por palabras
  clave y paso a WhatsApp cuando no sabe. Nosotros: tarjetas con foto en "¿A qué nos
  dedicamos?" (fotos propias de playera DTF y taza sublimada), "Lo que creamos" y "Nuestra
  promesa" (fotos CC0 de rawpixel), con el mismo diseño de las categorías del inicio.

- **2026-11-22** — Contacto: tarjetas con el ícono en el color oficial de cada red
  (WhatsApp, Facebook, Instagram con degradado; teléfono en rojo de marca) y el mismo ícono
  en grande como marca de agua. Nosotros: cada paso de "¿Cómo trabajamos?" tiene un ícono
  alusivo (WhatsApp, paleta, monedas, impresora, paquete entregado) con su número, unidos
  por una línea punteada; en celular se ven como línea de tiempo vertical. Nuevas variables
  de color en `theme.css` (`--brand-line`, `--facebook`, `--instagram`…).

- **2026-11-22** — Imágenes e íconos de internet (todo con licencia libre, ver
  `media/originales/stock/CREDITOS.md`): íconos oficiales de Lucide y logotipos de
  WhatsApp, Facebook e Instagram de Simple Icons; ilustraciones de Open Doodles con los
  colores de la marca en Nosotros, Contacto, Catálogo y 404; fotos CC0 de rawpixel en las
  tarjetas de categorías del inicio (provisionales).

- **2026-11-22** — Navbar con vida: vuelve el cambio de blanco a rojo al hacer scroll (con
  transición de color, logo que cambia a blanco y barra de progreso de lectura), íconos en
  los enlaces de escritorio y botón hamburguesa animado. Menú móvil rediseñado: opciones
  con entrada escalonada, botón de WhatsApp y accesos a teléfono y redes. Pulido móvil:
  respuesta al toque en botones y tarjetas, entrada animada del hero, fundido entre
  páginas, aparición de secciones al hacer scroll y botón flotante de WhatsApp que se
  oculta con el menú abierto. `logo-white.webp` ya no se usa.

- **2026-11-15** — Rediseño minimalista y optimización general: sistema de diseño en
  `theme.css`; navbar blanca fija con botón "Cotizar"; footer con enlaces y contacto; botón
  flotante de WhatsApp; íconos SVG en lugar de emojis; página 404; título por página;
  metadatos para buscadores y redes. Imágenes convertidas a WebP (de ~23 MB a ~0.8 MB) con
  `npm run images`. Catálogo en PDF adaptado a celular. Carga diferida de páginas. Se
  eliminaron restos de Create React App y dependencias sin uso (`react-scripts`, `axios`,
  librerías de testing). Se quitó la ruta `/product/:id` (página sin terminar).
