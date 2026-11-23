// Genera las imágenes optimizadas (WebP) que usa el sitio a partir de los
// originales en media/originales/.
//
// Uso (desde vitelas/client):  npm run images
//
// Los originales NO se despliegan ni se importan desde el código; el sitio
// solo importa lo que este script escribe en src/assets/ y public/.
// Para agregar una imagen: pon el original en media/originales/, añade una
// entrada en JOBS y vuelve a correr el script.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'media/originales');
const OUT = path.join(root, 'src/assets');

// name: archivo de salida (sin extensión) · from: original · width/height: tamaño máximo
// trim: recorta el borde transparente · q: calidad WebP
const JOBS = [
  // Marca
  { name: 'logo', from: 'vitela-logo-red.png', width: 640, trim: true, q: 90 },
  { name: 'logo-white', from: 'vitela-logo-white.png', width: 640, trim: true, q: 90 },

  // Hero (PNG con transparencia)
  { name: 'hero-sudadera', from: 'modelosenna.png', height: 1100, q: 82 },
  { name: 'hero-taza-blanca', from: 'taza-blanca-11oz.png', width: 900, trim: true, q: 82 },
  { name: 'hero-taza-corazon', from: 'taza-asaCorazon-11oz.png', width: 900, trim: true, q: 82 },
  { name: 'hero-taza-color', from: 'taza-intColor.11oz.png', width: 900, trim: true, q: 82 },

  // Galería de trabajos
  { name: 'trabajo-playera-charro', from: 'slider4.png', width: 900, q: 78 },
  { name: 'trabajo-playera-azteca', from: 'slider5.png', width: 900, q: 78 },
  { name: 'trabajo-playera-catrina', from: 'slider6.png', width: 900, q: 78 },
  { name: 'trabajo-playera-guerrero', from: 'slider7.png', width: 900, q: 78 },
  { name: 'trabajo-taza-magica', from: 'taza-magica-11oz.png', width: 700, trim: true, q: 80 },
  { name: 'trabajo-taza-conica', from: 'taza-magicaConica-12oz.png', width: 700, trim: true, q: 80 },

  // Categorías del inicio: fotos de banco libres (CC0). Origen en media/originales/stock/CREDITOS.md.
  // Reemplázalas por fotos propias cuando las haya (mismo nombre de salida).
  { name: 'categoria-playeras', from: 'stock/categoria-playeras.webp', width: 720, q: 76 },
  { name: 'categoria-sudaderas', from: 'stock/categoria-sudaderas.webp', width: 720, q: 76 },
  { name: 'categoria-tazas', from: 'stock/categoria-tazas.webp', width: 720, q: 76 },
  { name: 'categoria-accesorios', from: 'stock/categoria-accesorios.webp', width: 720, q: 76 },

  // Nosotros: "Lo que creamos" y "Nuestra promesa" (también CC0, ver CREDITOS.md)
  { name: 'producto-llaveros', from: 'stock/producto-llaveros.webp', width: 720, q: 76 },
  { name: 'producto-kits', from: 'stock/producto-kits.webp', width: 720, q: 76 },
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
  if (job.width || job.height) {
    img = img.resize({ width: job.width, height: job.height, fit: 'inside', withoutEnlargement: true });
  }
  const output = path.join(OUT, `${job.name}.webp`);
  const info = await img.webp({ quality: job.q ?? 80, effort: 6 }).toFile(output);
  const inSize = fs.statSync(input).size;
  before += inSize;
  after += info.size;
  console.log(`${job.name}.webp  ${info.width}x${info.height}  ${kb(inSize)} -> ${kb(info.size)}`);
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
