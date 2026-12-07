// Resuelve las dos versiones de cada foto de la galería que `npm run images`
// dejó en src/assets/galeria/ (ver src/data/works.js).
//
// Vite necesita conocer las rutas en tiempo de compilación, así que se toman
// todas de golpe con import.meta.glob: lo que se guarda es solo la URL final
// de cada archivo, no la imagen.
const FILES = import.meta.glob('../assets/galeria/*.webp', {
  eager: true,
  import: 'default',
});

/**
 * @param {string} name nombre de la foto en src/data/works.js
 * @returns {{ thumb: string, full: string }} recorte cuadrado y foto completa
 */
export function workImages(name) {
  return {
    thumb: FILES[`../assets/galeria/${name}.webp`],
    full: FILES[`../assets/galeria/${name}-lg.webp`],
  };
}
