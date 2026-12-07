// Galería de trabajos realizados: fotos propias de productos ya entregados.
//
// Este archivo es la ÚNICA lista de la galería. Lo usan dos cosas:
//   1. `scripts/optimize-images.mjs` (npm run images), que lee `from` y genera
//      en `src/assets/galeria/` dos WebP por foto:
//        <name>.webp      → recorte cuadrado de 520 px para la rejilla
//        <name>-lg.webp   → foto completa de 1100 px para el visor
//   2. `pages/Gallery.jsx` y `pages/Home.jsx`, que los muestran.
//
// Para agregar un trabajo: elige una foto de
// `media/originales/facebook/<categoría>/`, agrega una línea aquí y corre
// `npm run images`. No hace falta tocar nada más.
//
// Reglas para elegir foto:
// - Producto real ya entregado (no mockups, que llevan `-mockup` en el nombre).
// - Sin caras ni datos personales de clientes.
// - Que se vea el producto completo y enfocado.
//
// Campos:
//   name  → nombre del archivo que genera el script (sin extensión)
//   from  → ruta del original dentro de media/originales/facebook/
//   cat   → categoría, debe existir en WORK_CATEGORIES
//   alt   → descripción para lectores de pantalla y para el pie en el visor

export const WORK_CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'playeras', label: 'Playeras' },
  { id: 'sudaderas', label: 'Sudaderas' },
  { id: 'tazas', label: 'Tazas' },
  { id: 'accesorios', label: 'Accesorios' },
];

export const WORKS = [
  // ---------- Playeras ----------
  {
    name: 'trabajo-playera-guerrero-dorado',
    from: 'playeras/playera-negra-guerrero-dorado.jpg',
    cat: 'playeras',
    alt: 'Playera negra con un guerrero dorado estampado en DTF',
  },
  {
    name: 'trabajo-playera-detalle-dtf',
    from: 'playeras/playera-hombre-lobo-detalle-del-estampado.jpg',
    cat: 'playeras',
    alt: 'Acercamiento al estampado DTF de un hombre lobo: se ve el detalle del pelaje',
  },
  {
    name: 'trabajo-playera-godzilla',
    from: 'playeras/playera-negra-godzilla.jpg',
    cat: 'playeras',
    alt: 'Playera negra con un cartel de Godzilla a todo color',
  },
  {
    name: 'trabajo-playera-deadpool',
    from: 'playeras/playera-roja-deadpool.jpg',
    cat: 'playeras',
    alt: 'Playera roja con estampado de Deadpool en la espalda',
  },
  {
    name: 'trabajo-playera-la-monja',
    from: 'playeras/playera-negra-la-monja.jpg',
    cat: 'playeras',
    alt: 'Playera negra con el rostro de La Monja estampado en DTF',
  },
  {
    name: 'trabajo-playera-halo',
    from: 'playeras/playera-negra-halo.jpg',
    cat: 'playeras',
    alt: 'Playera negra con diseño de Halo al frente y en la manga',
  },
  {
    name: 'trabajo-playera-calaveras',
    from: 'playeras/playera-negra-pareja-de-calaveras-2.jpg',
    cat: 'playeras',
    alt: 'Playera negra con una pareja de calaveras entre rosas y luna llena',
  },
  {
    name: 'trabajo-playera-gatos',
    from: 'playeras/playera-roja-collage-de-gatos.jpg',
    cat: 'playeras',
    alt: 'Playera roja con un collage de fotos de gatos',
  },
  {
    name: 'trabajo-playera-blue-haze',
    from: 'playeras/playera-negra-blue-haze.jpg',
    cat: 'playeras',
    alt: 'Playera negra con el logotipo de una banda y una guitarra eléctrica',
  },
  {
    name: 'trabajo-playera-joker',
    from: 'playeras/playera-negra-joker-batman.jpg',
    cat: 'playeras',
    alt: 'Playera negra con el Joker estampado en rojo y blanco',
  },
  {
    name: 'trabajo-playera-loki',
    from: 'playeras/playera-negra-loki.jpg',
    cat: 'playeras',
    alt: 'Playera negra con un cartel de Loki impreso a todo color',
  },
  {
    name: 'trabajo-playera-spider-man',
    from: 'playeras/playera-blanca-spider-man-corazon.jpg',
    cat: 'playeras',
    alt: 'Playera blanca con Spider-Man dentro de un corazón, estilo cómic',
  },
  {
    name: 'trabajo-playera-punisher',
    from: 'playeras/playera-blanca-calavera-punisher.jpg',
    cat: 'playeras',
    alt: 'Playera blanca deportiva con una calavera estilo Punisher',
  },
  {
    name: 'trabajo-playera-mandalorian',
    from: 'playeras/playera-crema-mandalorian.jpg',
    cat: 'playeras',
    alt: 'Playera color crema con un casco mandaloriano en rojo y verde',
  },
  {
    name: 'trabajo-playera-gym',
    from: 'playeras/playera-sin-mangas-iron-titan-gym.jpg',
    cat: 'playeras',
    alt: 'Playera sin mangas negra personalizada para un gimnasio',
  },
  {
    name: 'trabajo-playera-toro-vitelas',
    from: 'playeras/playera-roja-toro-vitela-s.jpg',
    cat: 'playeras',
    alt: 'Playera roja con el toro del logotipo de Vitela’s',
  },
  {
    name: 'trabajo-playera-believe',
    from: 'playeras/playera-vino-believe-vitela-s.jpg',
    cat: 'playeras',
    alt: 'Playera color vino con el diseño “Believe” de Vitela’s',
  },
  {
    name: 'trabajo-playera-logo-vitelas',
    from: 'playeras/playera-negra-logo-vitela-s.jpg',
    cat: 'playeras',
    alt: 'Playera negra con el logotipo de Vitela’s en la espalda',
  },

  // ---------- Sudaderas ----------
  {
    name: 'trabajo-sudadera-spider-man',
    from: 'sudaderas/sudadera-negra-spider-man.jpg',
    cat: 'sudaderas',
    alt: 'Sudadera negra con capucha y un estampado de Spider-Man en la espalda',
  },
  {
    name: 'trabajo-sudadera-senna',
    from: 'sudaderas/sudadera-blanca-senna-formula-1.jpg',
    cat: 'sudaderas',
    alt: 'Sudadera blanca con capucha dedicada a Ayrton Senna y su monoplaza',
  },

  // ---------- Tazas ----------
  {
    name: 'trabajo-tazas-mayoreo',
    from: 'tazas/pedido-de-mayoreo-de-tazas-personalizadas.jpg',
    cat: 'tazas',
    alt: 'Pedido de mayoreo: decenas de tazas personalizadas listas para entregar',
  },
  {
    name: 'trabajo-taza-calavera-azteca',
    from: 'tazas/taza-calavera-azteca-colorida.jpg',
    cat: 'tazas',
    alt: 'Taza cónica con una calavera azteca a todo color',
  },
  {
    name: 'trabajo-taza-calavera-flores',
    from: 'tazas/taza-calavera-con-flores-moradas.jpg',
    cat: 'tazas',
    alt: 'Taza con una catrina rodeada de flores moradas',
  },
  {
    name: 'trabajo-taza-snoopy',
    from: 'tazas/taza-snoopy-noche-estrellada.jpg',
    cat: 'tazas',
    alt: 'Taza con Snoopy sobre su casa en una noche estrellada',
  },
  {
    name: 'trabajo-taza-girasoles',
    from: 'tazas/taza-girasoles-nombre-jossie.jpg',
    cat: 'tazas',
    alt: 'Taza con interior amarillo, girasoles y un nombre personalizado',
  },
  {
    name: 'trabajo-taza-dorada',
    from: 'tazas/taza-dorada-espejo-ulises.jpg',
    cat: 'tazas',
    alt: 'Taza espejo dorada con un nombre en letra manuscrita',
  },
  {
    name: 'trabajo-taza-cuchara',
    from: 'tazas/taza-con-cuchara-yael-quijano.jpg',
    cat: 'tazas',
    alt: 'Taza de colores con cuchara a juego y un nombre personalizado',
  },
  {
    name: 'trabajo-taza-perritos',
    from: 'tazas/taza-perritos-bull-terrier-y-shar-pei.jpg',
    cat: 'tazas',
    alt: 'Taza con la ilustración de dos perritos en un jardín',
  },
  {
    name: 'trabajo-taza-stitch',
    from: 'tazas/taza-stitch-luna-babel.jpg',
    cat: 'tazas',
    alt: 'Taza de interior rosa con Stitch y dos nombres personalizados',
  },
  {
    name: 'trabajo-taza-harry-potter',
    from: 'tazas/taza-harry-potter-con-nombre.jpg',
    cat: 'tazas',
    alt: 'Taza con un Harry Potter caricaturizado y un nombre en rojo',
  },
  {
    name: 'trabajo-taza-stranger-things',
    from: 'tazas/taza-stranger-things.jpg',
    cat: 'tazas',
    alt: 'Taza blanca con el logotipo de Stranger Things',
  },
  {
    name: 'trabajo-taza-mickey',
    from: 'tazas/taza-negra-mickey-mouse.jpg',
    cat: 'tazas',
    alt: 'Taza negra con Mickey Mouse dibujado en blanco',
  },
  {
    name: 'trabajo-taza-marvel',
    from: 'tazas/taza-negra-marvel-comics-2.jpg',
    cat: 'tazas',
    alt: 'Taza negra con viñetas de cómic y el logotipo de Marvel',
  },
  {
    name: 'trabajo-taza-candy',
    from: 'tazas/taza-conica-candy-candy.jpg',
    cat: 'tazas',
    alt: 'Taza cónica con una ilustración de Candy Candy',
  },
  {
    name: 'trabajo-taza-conica-arte',
    from: 'tazas/taza-conica-rostro-mujer-arte.jpg',
    cat: 'tazas',
    alt: 'Taza cónica con el rostro de una mujer sobre un fondo de texto',
  },
  {
    name: 'trabajo-taza-maestra',
    from: 'tazas/taza-se-necesita-un-gran-corazon-para-ensenar.jpg',
    cat: 'tazas',
    alt: 'Taza de interior rosa con una frase para una maestra',
  },
  {
    name: 'trabajo-taza-salon',
    from: 'tazas/taza-salon-de-belleza.jpg',
    cat: 'tazas',
    alt: 'Taza personalizada para un salón de belleza',
  },
  {
    name: 'trabajo-taza-corazon',
    from: 'tazas/taza-asa-de-corazon-te-kiero-takis.jpg',
    cat: 'tazas',
    alt: 'Taza con asa en forma de corazón y un diseño de “Te kiero”',
  },
  {
    name: 'trabajo-taza-america',
    from: 'tazas/taza-club-america.jpg',
    cat: 'tazas',
    alt: 'Taza con el escudo de un equipo de futbol',
  },
  {
    name: 'trabajo-taza-love',
    from: 'tazas/taza-blanca-love.jpg',
    cat: 'tazas',
    alt: 'Taza blanca con la palabra “love” repetida en varias tipografías',
  },

  // ---------- Accesorios ----------
  {
    name: 'trabajo-posavasos-dad-coffee',
    from: 'otros/posavasos-vitela-s-dad-coffee.jpg',
    cat: 'accesorios',
    alt: 'Posavasos redondo con un diseño de café personalizado para papá',
  },
  {
    name: 'trabajo-posavasos-deadpool',
    from: 'otros/posavasos-deadpool-y-wolverine.jpg',
    cat: 'accesorios',
    alt: 'Posavasos cuadrado con Deadpool y Wolverine impreso a todo color',
  },
  {
    name: 'trabajo-posavasos-darth-vader',
    from: 'otros/posavasos-darth-vader.jpg',
    cat: 'accesorios',
    alt: 'Posavasos cuadrado con Darth Vader en tonos neón',
  },
  {
    name: 'trabajo-placa-mascota',
    from: 'llaveros-placas/placa-hueso-para-mascota-dante.jpg',
    cat: 'accesorios',
    alt: 'Placa en forma de hueso para collar de mascota con el nombre grabado',
  },
  {
    name: 'trabajo-placa-hijo',
    from: 'llaveros-placas/placa-hijo-enfrenta-la-vida-con-valentia.jpg',
    cat: 'accesorios',
    alt: 'Placa metálica tipo llavero con un mensaje para un hijo',
  },
  {
    name: 'trabajo-tequileros',
    from: 'vidrio-tequileros/tequileros-tequila-por-favor.jpg',
    cat: 'accesorios',
    alt: 'Par de caballitos tequileros esmerilados con un diseño personalizado',
  },
  {
    name: 'trabajo-tarro-papa',
    from: 'vidrio-tequileros/tarro-de-vidrio-eres-un-papa-genial.jpg',
    cat: 'accesorios',
    alt: 'Tarro de vidrio con una frase personalizada para papá',
  },
];

// Fotos que se muestran en la portada (sección "Trabajos realizados").
// Son nombres de la lista de arriba; el orden es el que se ve en pantalla.
export const HOME_WORKS = [
  'trabajo-playera-guerrero-dorado',
  'trabajo-taza-calavera-azteca',
  'trabajo-playera-godzilla',
  'trabajo-tazas-mayoreo',
  'trabajo-sudadera-senna',
  'trabajo-taza-snoopy',
  'trabajo-playera-deadpool',
  'trabajo-posavasos-dad-coffee',
];
