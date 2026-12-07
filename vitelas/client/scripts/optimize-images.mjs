// Genera las imágenes optimizadas (WebP) que usa el sitio a partir de los
// originales en media/originales/.
//
// Uso (desde vitelas/client):  npm run images
//
// Los originales NO se despliegan ni se importan desde el código; el sitio
// solo importa lo que este script escribe en src/assets/ y public/.
// Para agregar una imagen: pon el original en media/originales/, añade una
// entrada en JOBS y vuelve a correr el script.
// Las fotos de la galería de trabajos NO van en JOBS: se listan en
// src/data/works.js y este script genera sus dos tamaños automáticamente.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORKS } from '../src/data/works.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'media/originales');
const OUT = path.join(root, 'src/assets');
const FB = path.join(SRC, 'facebook');
const GALLERY_OUT = path.join(OUT, 'galeria');

// name: archivo de salida (sin extensión) · from: original · width/height: tamaño máximo
// crop: [ancho, alto] recorta a esa medida exacta (para fotos que el sitio muestra
// recortadas: así no se envían píxeles que nunca se ven) · trim: recorta el borde
// transparente · q: calidad WebP
const JOBS = [
  // Marca
  { name: 'logo', from: 'vitela-logo-red.png', width: 640, trim: true, q: 90 },
  { name: 'logo-white', from: 'vitela-logo-white.png', width: 640, trim: true, q: 90 },

  // Hero (PNG con transparencia)
  { name: 'hero-sudadera', from: 'modelosenna.png', height: 1100, q: 82 },
  { name: 'hero-taza-blanca', from: 'taza-blanca-11oz.png', width: 900, trim: true, q: 82 },
  { name: 'hero-taza-corazon', from: 'taza-asaCorazon-11oz.png', width: 900, trim: true, q: 82 },
  { name: 'hero-taza-color', from: 'taza-intColor.11oz.png', width: 900, trim: true, q: 82 },

  // Categorías del inicio y "Lo que creamos" de Nosotros: fotos propias de
  // productos ya entregados (de media/originales/facebook/).
  // Se recortan a 4/3, que es como las muestra la tarjeta (.category-photo).
  { name: 'categoria-playeras', from: 'facebook/playeras/playera-negra-guerrero-dorado.jpg', crop: [620, 465], q: 70 },
  { name: 'categoria-sudaderas', from: 'facebook/sudaderas/sudadera-blanca-senna-formula-1.jpg', crop: [620, 465], q: 70 },
  { name: 'categoria-tazas', from: 'facebook/tazas/taza-calavera-azteca-colorida.jpg', crop: [620, 465], q: 70 },
  { name: 'categoria-accesorios', from: 'facebook/otros/posavasos-vitela-s-dad-coffee.jpg', crop: [620, 465], q: 70 },
  { name: 'producto-llaveros', from: 'facebook/llaveros-placas/placa-hueso-para-mascota-dante.jpg', crop: [620, 465], q: 70 },

  // Nosotros: técnicas (DTF y sublimación). Tarjetas anchas: se recortan a 16/9.
  { name: 'tecnica-dtf', from: 'facebook/playeras/playera-hombre-lobo-detalle-del-estampado.jpg', crop: [760, 428], q: 64 },
  { name: 'tecnica-sublimacion', from: 'facebook/tazas/taza-girasoles-nombre-jossie.jpg', crop: [760, 428], q: 72 },

  // Nosotros: lo que todavía es foto de banco libre (CC0, ver media/originales/stock/CREDITOS.md).
  // Reemplázalas por fotos propias cuando las haya (mismo nombre de salida).
  { name: 'producto-kits', from: 'stock/producto-kits.webp', crop: [620, 465], q: 74 },
  { name: 'promesa-calidad', from: 'stock/promesa-calidad.webp', width: 720, q: 76 },
  { name: 'promesa-comunicacion', from: 'stock/promesa-comunicacion.webp', width: 720, q: 76 },
  { name: 'promesa-confianza', from: 'stock/promesa-confianza.webp', width: 720, q: 76 },

  // Guías de tallas (texto pequeño: calidad alta, sin reducir)
  { name: 'guia-caballero', from: 'caballero.png', q: 90 },
  { name: 'guia-dama', from: 'dama.png', q: 90 },
  { name: 'guia-nino', from: 'nino.png', q: 90 },
  { name: 'guia-sudadera-capucha', from: 'sudaderaCapucha.png', q: 90 },
  { name: 'guia-sudadera-lisa', from: 'sudaderaLisa.png', q: 90 },
];

fs.mkdirSync(OUT, { recursive: true });

const kb = (n) => `${Math.round(n / 1024)} KB`;
let before = 0;
let after = 0;

for (const job of JOBS) {
  const input = path.join(SRC, job.from);
  let img = sharp(input);
  if (job.trim) img = img.trim();
  if (job.crop) {
    img = img.resize({ width: job.crop[0], height: job.crop[1], fit: 'cover', position: 'attention' });
  } else if (job.width || job.height) {
    img = img.resize({ width: job.width, height: job.height, fit: 'inside', withoutEnlargement: true });
  }
  const output = path.join(OUT, `${job.name}.webp`);
  const info = await img.webp({ quality: job.q ?? 80, effort: 6 }).toFile(output);
  const inSize = fs.statSync(input).size;
  before += inSize;
  after += info.size;
  console.log(`${job.name}.webp  ${info.width}x${info.height}  ${kb(inSize)} -> ${kb(info.size)}`);
}

// Galería de trabajos: dos tamaños por foto a partir de la lista de src/data/works.js.
//   <name>.webp     → recorte cuadrado de 520 px para la rejilla
//   <name>-lg.webp  → foto completa de 1100 px para el visor
fs.mkdirSync(GALLERY_OUT, { recursive: true });

for (const work of WORKS) {
  const input = path.join(FB, work.from);
  const thumb = await sharp(input)
    .resize({ width: 520, height: 520, fit: 'cover', position: 'attention' })
    .webp({ quality: 68, effort: 6, smartSubsample: true })
    .toFile(path.join(GALLERY_OUT, `${work.name}.webp`));
  const large = await sharp(input)
    .resize({ width: 1100, height: 1100, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 74, effort: 6, smartSubsample: true })
    .toFile(path.join(GALLERY_OUT, `${work.name}-lg.webp`));
  const inSize = fs.statSync(input).size;
  before += inSize;
  after += thumb.size + large.size;
  console.log(`galeria/${work.name}  ${kb(inSize)} -> ${kb(thumb.size)} + ${kb(large.size)}`);
}

// Imagen para compartir en redes (Open Graph): logo centrado sobre blanco.
const ogLogo = await sharp(path.join(SRC, 'vitela-logo-red.png'))
  .trim()
  .resize({ height: 430, fit: 'inside' })
  .toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([{ input: ogLogo, gravity: 'center' }])
  .jpeg({ quality: 85 })
  .toFile(path.join(root, 'public/og-image.jpg'));

// Ícono para "Agregar a inicio" en celulares.
await sharp(path.join(SRC, 'vitela-logo.png'))
  .trim()
  .resize({ width: 140, height: 140, fit: 'contain', background: '#ffffff' })
  .extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .png()
  .toFile(path.join(root, 'public/apple-touch-icon.png'));

console.log(`\nTotal: ${kb(before)} -> ${kb(after)}`);
