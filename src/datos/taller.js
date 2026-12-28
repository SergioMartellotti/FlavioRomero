// PROVISORIO: la página sale de lo que contó Sergio (que Flavio tiene una cuenta de luthería
// y restauraciones). Falta confirmar con él qué trabajos hace y el usuario de esa cuenta.

export const taller = {
  texto: 'Además de tocar, Flavio trabaja como luthier.',
  trabajos: ['Restauración', 'Reparación', 'Puesta a punto'],
  // PROVISORIO: usuario de Instagram del taller. Mientras sea null, el botón lleva a su cuenta personal.
  instagram: null,
  // PROVISORIO: no es un trabajo suyo. Es un contrabajo de The Met (Open Access, CC0), recortado y sin el fondo.
  // Cambiarla por una foto del taller cuando Flavio la mande.
  foto: {
    archivo: 'taller/contrabajo.webp',
    alt: 'La efe, el puente y el cordal de un contrabajo antiguo',
    pie: 'Contrabajo de Bartolomeo Cristofori, el inventor del piano. Italia, siglo XVIII. Foto: The Met.',
  },
  equipo: {
    titulo: 'Con qué toca',
    // Según su bio de Real Book Argentina (endorser) y el video de 2020. PROVISORIO: confirmar que sigue vigente.
    marcas: [
      { marca: 'Massa Guitars', detalle: 'bajos de Pablo Massa Luthier' },
      { marca: 'Magma Strings', detalle: 'cuerdas' },
      { marca: 'Gallien-Krueger', detalle: 'amplificación' },
      { marca: 'Cool Sound', detalle: 'cables' },
    ],
  },
  video: { id: 'NzetC26hGwk', titulo: 'Massa Guitars · Magma Strings', detalle: 'Bajo eléctrico · 2020' },
};
