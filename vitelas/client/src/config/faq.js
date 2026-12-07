// Preguntas frecuentes del asistente del sitio (components/ChatBot).
//
// Cómo funciona: el asistente compara lo que escribe el visitante con las `keywords`
// de cada tema (sin acentos ni mayúsculas) y responde con el tema que más coincida.
// Si ninguno coincide, ofrece seguir la conversación por WhatsApp.
//
// Para agregar o cambiar una respuesta:
// - `label`: texto del botón de sugerencia (corto).
// - `keywords`: palabras o raíces que suelen aparecer en la pregunta. Sin acentos.
//   Una raíz corta ("envi") coincide con "envio", "envian", "enviar"…
//   Las que empiezan con "~" son genéricas ("cuanto", "cuando") y valen la mitad, para
//   que "¿cuánto tardan?" gane Tiempos y no Precios.
// - `answer`: lista de párrafos. Solo datos confirmados del negocio: si algo no está
//   seguro (horarios, costos de envío), manda a WhatsApp en lugar de inventarlo.
// - `actions` (opcional): botones bajo la respuesta. `to` = página del sitio,
//   `whatsapp` = mensaje inicial para WhatsApp, `href` = enlace externo.
import { SOCIAL } from './socials.js';

export const BOT_NAME = 'Asistente Vitela’s';

export const GREETING = [
  '¡Hola! 👋 Soy el asistente de Vitela’s.',
  'Puedo resolver dudas sobre productos, precios, tiempos de entrega y pedidos. Elige un tema o escribe tu pregunta.',
];

export const FALLBACK = [
  'Mmm, esa no la sé responder todavía. 🤔',
  'Escríbenos por WhatsApp y una persona del equipo te contesta.',
];

export const FAQ = [
  {
    id: 'productos',
    label: '¿Qué productos hacen?',
    keywords: ['producto', 'venden', '~hacen', 'ofrecen', 'manejan', '~tienen', 'articulo', 'que personaliz', 'playera', 'sudadera', 'taza', 'termo', 'botella', 'llavero', 'placa', 'destapador', 'kit'],
    answer: [
      'Personalizamos playeras, sudaderas, tazas (de cerámica, mágicas y cónicas), termos y botellas, llaveros, placas y destapadores.',
      'También armamos kits de regalo para bodas, XV años, eventos corporativos y más.',
    ],
    actions: [
      { label: 'Ver catálogo', to: '/catalog' },
      { label: 'Ver trabajos', to: '/gallery' },
    ],
  },
  {
    id: 'precios',
    label: 'Precios',
    keywords: ['precio', 'cuesta', 'cuestan', 'costo', '~cuanto', 'cobran', 'vale', 'tarifa', 'barato', 'caro', 'lista de precios'],
    answer: [
      'Todos los precios están en nuestro catálogo, por menudeo y por mayoreo.',
      'Si tu pedido es especial o de varias piezas, escríbenos y te mandamos una cotización sin compromiso.',
    ],
    actions: [
      { label: 'Ver catálogo', to: '/catalog' },
      { label: 'Cotizar por WhatsApp', whatsapp: 'Hola Vitela’s 👋, quiero una cotización.' },
    ],
  },
  {
    id: 'mayoreo',
    label: 'Mayoreo',
    keywords: ['mayoreo', '~mayor', 'volumen', 'muchas', 'cantidad', 'piezas', 'empresa', 'evento', 'uniforme', 'equipo', 'minimo', 'una sola', 'una pieza', 'menudeo'],
    answer: [
      'Sí, vendemos por mayoreo y por menudeo: puedes pedir desde una pieza.',
      'Para pedidos grandes (empresas, eventos, uniformes) te hacemos un precio especial. Cuéntanos cuántas piezas necesitas.',
    ],
    actions: [{ label: 'Cotizar mayoreo', whatsapp: 'Hola Vitela’s 👋, quiero cotizar un pedido de mayoreo.' }],
  },
  {
    id: 'tiempos',
    label: 'Tiempos de entrega',
    keywords: ['tiempo', 'tarda', 'tardan', 'dias', '~cuando', 'rapido', 'urgente', 'entrega', 'listo', 'demora', 'plazo', 'para manana', '~hoy'],
    answer: [
      'Tu pedido está listo de 1 a 5 días, según la cantidad.',
      '¿Lo necesitas urgente? Escríbenos y revisamos si podemos tenerlo antes.',
    ],
    actions: [{ label: 'Preguntar por WhatsApp', whatsapp: 'Hola Vitela’s 👋, ¿para cuándo podrían tener mi pedido?' }],
  },
  {
    id: 'pago',
    label: 'Formas de pago',
    keywords: ['pago', 'pagar', 'anticipo', 'transferencia', 'efectivo', 'tarjeta', 'deposito', 'liquidar', 'adelanto', 'mitad'],
    answer: [
      'Para iniciar tu pedido pedimos un anticipo del 50%, por transferencia o en efectivo.',
      'El resto lo liquidas al recibir tu pedido.',
    ],
  },
  {
    id: 'envios',
    label: 'Envíos y entrega',
    keywords: ['envio', 'envian', 'enviar', 'domicilio', 'recoger', 'recojo', 'paso', 'taller', 'direccion', 'ubicacion', 'donde estan', 'donde se ubican', 'aguascalientes', 'local', 'tienda', 'otra ciudad', 'foraneo'],
    answer: [
      'Estamos en Aguascalientes, México. Puedes recoger tu pedido en nuestro taller sin costo o recibirlo a domicilio.',
      'Para la dirección del taller o el costo de envío a tu zona, pregúntanos por WhatsApp.',
    ],
    actions: [{ label: 'Preguntar por WhatsApp', whatsapp: 'Hola Vitela’s 👋, quisiera saber sobre la entrega de mi pedido.' }],
  },
  {
    id: 'diseno',
    label: '¿Puedo mandar mi diseño?',
    keywords: ['diseno', 'disenar', 'imagen', 'foto', 'logo', 'archivo', 'idea', 'mi propio', 'personalizar', 'personalizado', 'nombre', 'frase', 'muestra', 'aprobar', 'boceto'],
    answer: [
      '¡Claro! Envíanos tu diseño, foto o logo, o cuéntanos tu idea y lo creamos contigo.',
      'Antes de imprimir te mandamos una muestra digital para que la apruebes.',
    ],
    actions: [{ label: 'Enviar mi diseño', whatsapp: 'Hola Vitela’s 👋, quiero enviarles mi diseño para un pedido.' }],
  },
  {
    id: 'galeria',
    label: 'Ver trabajos hechos',
    keywords: ['galeria', 'trabajo', 'ejemplo', 'muestra de', 'portafolio', 'han hecho', 'hicieron', 'fotos de', 'ver fotos', 'como quedan', 'como queda', 'modelo', 'catalogo de diseno'],
    answer: [
      'Tenemos una galería con fotos de pedidos reales que ya entregamos: playeras, sudaderas, tazas y accesorios.',
      'Si ves algo que te guste, mándanos la foto por WhatsApp y lo hacemos con tu diseño.',
    ],
    actions: [{ label: 'Ver galería', to: '/gallery' }],
  },
  {
    id: 'tecnicas',
    label: 'DTF y sublimación',
    keywords: ['dtf', 'sublimacion', 'sublimado', 'tecnica', 'impresion', 'imprimen', 'estampado', 'vinil', 'serigrafia', 'como imprimen', '~calidad', 'dura', 'lavad', 'despinta', 'desgasta', 'se cae'],
    answer: [
      'Usamos dos técnicas. DTF para playeras y sudaderas: colores vivos, funciona en cualquier color de tela y resiste muchas lavadas.',
      'Sublimación para tazas, termos y accesorios: el diseño se fusiona con el producto, cubre toda la superficie y no se desgasta.',
    ],
    actions: [{ label: 'Conocer más', to: '/about' }],
  },
  {
    id: 'tallas',
    label: 'Tallas',
    keywords: ['talla', 'medida', 'tamano', 'chica', 'mediana', 'grande', 'extra', 'nino', 'dama', 'caballero', 'unisex', 'xl', 'cm'],
    answer: [
      'Tenemos guías de tallas para caballero, dama, niño y sudaderas, con las medidas en centímetros.',
      'Si dudas entre dos tallas, escríbenos y te ayudamos a elegir.',
    ],
    actions: [{ label: 'Ver guías de tallas', to: '/size-guides' }],
  },
  {
    id: 'regalo',
    label: 'Empaque de regalo',
    keywords: ['regalo', 'empaque', 'envuelto', 'envolver', 'caja', 'bolsa', 'presentacion', 'cumpleanos', 'aniversario', 'boda', 'xv', 'navidad', 'san valentin', 'dia de las madres'],
    answer: [
      'Todos nuestros productos incluyen empaque para regalo sin costo extra. 🎁',
      'Para bodas, XV años o eventos también armamos kits de regalo completos.',
    ],
  },
  {
    id: 'contacto',
    label: 'Hablar con alguien',
    keywords: ['contacto', 'contactar', 'telefono', 'llamar', '~numero', 'whatsapp', 'whats', 'facebook', 'instagram', 'redes', 'persona', 'humano', 'asesor', 'atencion', 'horario', 'abren', 'cierran'],
    answer: [
      `Con gusto. Escríbenos por WhatsApp o llámanos al ${SOCIAL.phone.label}; también estamos en Facebook e Instagram.`,
      'Por WhatsApp te respondemos más rápido, y ahí puedes preguntar también nuestro horario.',
    ],
    actions: [
      { label: 'Abrir WhatsApp', whatsapp: SOCIAL.whatsapp.message },
      { label: 'Llamar', href: `tel:${SOCIAL.phone.tel}` },
    ],
  },
];

// Saludos y agradecimientos: se responden sin buscar en las preguntas.
export const SMALL_TALK = [
  {
    keywords: ['hola', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches', 'que tal', 'hey'],
    answer: ['¡Hola! 😊 ¿En qué te puedo ayudar? Puedes elegir uno de los temas de abajo.'],
  },
  {
    keywords: ['gracias', 'muchas gracias', 'grax', 'excelente', 'perfecto', 'genial', 'ok gracias'],
    answer: ['¡Con gusto! Si tienes otra duda, aquí estoy. 🙌'],
  },
];
