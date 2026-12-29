// Las imágenes de public/ necesitan la base del sitio adelante: en GitHub Pages es /FlavioRomero/.
export const img = (ruta) => `${import.meta.env.BASE_URL}img/${ruta}`;

// Las páginas del menú, en orden. La ruta vacía es el inicio y no va en el menú.
export const paginas = [
  { ruta: 'bio', nombre: 'Bio' },
  { ruta: 'discos', nombre: 'Discos' },
  { ruta: 'videos', nombre: 'Videos' },
  { ruta: 'en-vivo', nombre: 'En vivo' },
  { ruta: 'clases', nombre: 'Clases' },
  { ruta: 'taller', nombre: 'Taller' },
  { ruta: 'contacto', nombre: 'Contacto' },
];
