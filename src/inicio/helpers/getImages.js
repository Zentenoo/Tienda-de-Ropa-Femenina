// Galería de la página de inicio.
// Antes consultaba la API de Pexels; ahora usa imágenes de ejemplo locales
// para que el proyecto funcione sin claves de terceros.
const placeholders = [
  'Nueva colección',
  'Vestidos',
  'Accesorios',
].map((titulo, i) => ({
  id: i + 1,
  alt: titulo,
  src: { landscape: `/placeholders/placeholder-${i + 1}.svg` },
}))

export const getImages = async () => ({ data: { photos: placeholders } })
