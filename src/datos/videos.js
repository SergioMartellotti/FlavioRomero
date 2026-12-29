// Videos de su canal de YouTube (@flavioromerobass) y de los canales de los grupos en que toca.
// Las miniaturas están en public/img/videos/<id>.webp. Datos y duraciones, de las páginas de cada video.

// Los filtros de la página de videos. `tipo` de cada video dice en cuál entra.
export const filtros = [
  { id: 'solos', nombre: 'Solos' },
  { id: 'propios', nombre: 'Sus grupos' },
  { id: 'con-otros', nombre: 'Con otros músicos' },
];

export const videoDestacado = {
  id: 'L6H1EwRCMCY',
  titulo: 'Mi Buenos Aires querido',
  detalle: 'Solo de contrabajo en vivo · Thelonious Club, Buenos Aires · abril de 2021',
  nota: 'Con Hernán Jacinto en piano y Fer Moreno en batería. Filmación: Hernán Gnesutta.',
  duracion: '2:26',
};

// Del más nuevo al más viejo, más o menos: los que no tienen año quedan cerca de los de su grupo.
export const videos = [
  {
    id: 'jqSTco-iDDU',
    titulo: 'Puna',
    detalle: 'Hugo Muñoz, con Santiago Arias en bandoneón · Klaster Estudio · 2026',
    duracion: '5:59',
    tipo: 'con-otros',
  },
  {
    id: 'dNkKF4pnuqM',
    titulo: 'Ad Cordis',
    detalle: 'El EP completo, para trío y cuarteto de cuerdas · Club del Disco · 2024',
    duracion: '12:08',
    tipo: 'propios',
  },
  {
    id: 'crGtRlxd2jE',
    titulo: 'Mi Buenos Aires querido',
    detalle: 'Hernán Jacinto Trío, con Fernando Moreno · estudio de Lito Vitale · 2024',
    tipo: 'con-otros',
  },
  { id: 'zcBpa-3yFP4', titulo: 'Paisajes de un venidero retorno', detalle: 'Cuarteto · 2021', duracion: '4:01', tipo: 'propios' },
  { id: 'NzetC26hGwk', titulo: 'Massa Guitars · Magma Strings', detalle: 'Bajo eléctrico · 2020', duracion: '0:55', tipo: 'solos' },
  { id: 'R9jDIcZ-FNU', titulo: 'Montreux', detalle: 'De Hermeto Pascoal, a dúo con Pablo Passini en guitarra · 2020', duracion: '3:43', tipo: 'con-otros' },
  {
    id: '98YWsFVAn-8',
    titulo: 'En Casa de Salud',
    detalle: 'Oscar Giunta Supertrío! · Concepción, Chile · 2020 · concierto completo',
    duracion: '1:17:28',
    tipo: 'con-otros',
  },
  { id: 'sbcgtIb5uKo', titulo: 'Cabrera’s Blues', detalle: 'Oscar Giunta Supertrío! · Gin Fizz, Harlem · 2019', duracion: '9:37', tipo: 'con-otros' },
  {
    id: '48Y_0vjj5SY',
    titulo: 'Aiá',
    detalle: 'Oscar Giunta Supertrío! · Consulado argentino en Nueva York · 2019',
    duracion: '6:04',
    tipo: 'con-otros',
  },
  { id: 'IcQu3gH4XdU', titulo: 'ECT', detalle: 'Oscar Giunta Supertrío! · Nueva York · 2019', duracion: '9:05', tipo: 'con-otros' },
  { id: 'a_2oUL_QVeY', titulo: 'Moose the Mooche', detalle: 'Dúo con Inti Sabev en clarinete bajo · 2019', duracion: '6:09', tipo: 'con-otros' },
  { id: 'ZMIRlewMRPg', titulo: 'Naima', detalle: 'De John Coltrane, solo de contrabajo · 2019', duracion: '1:01', tipo: 'solos' },
  { id: '5YVMqFuIVek', titulo: 'Make Music Argentina', detalle: 'Solo de contrabajo · 2019', duracion: '0:40', tipo: 'solos' },
  { id: 'Xd1Z1TMyV_s', titulo: 'Sus ojos se cerraron', detalle: 'Oscar Giunta Supertrío! · Santiago de Chile', duracion: '9:56', tipo: 'con-otros' },
  { id: 'xAUtaAQHlVs', titulo: 'Al horizonte', detalle: 'Flavio Romero Sexteto · del disco Ideario', duracion: '8:55', tipo: 'propios' },
  { id: 'h85OXCskoj0', titulo: 'Children’s Song N.º 6', detalle: 'De Chick Corea · Flavio Romero Sexteto', duracion: '8:08', tipo: 'propios' },
  { id: 'azJlr-eO4RM', titulo: 'Lunes', detalle: 'Flavio Romero & Ensamble · 2015', duracion: '7:28', tipo: 'propios' },
  { id: 'MU4fu_TsKgk', titulo: 'Contextura física', detalle: 'Flavio Romero & Ensamble', duracion: '6:50', tipo: 'propios' },
  { id: '-lJdGclJENM', titulo: 'Fragmentos', detalle: 'Flavio Romero & Ensamble', duracion: '3:15', tipo: 'propios' },
  { id: 'KR2BkBlFoOo', titulo: 'Umbral', detalle: 'Su primer disco, completo · 2010', duracion: '1:06:21', tipo: 'propios' },
];

// Los dos que van debajo del destacado en el inicio.
export const enInicio = ['jqSTco-iDDU', 'sbcgtIb5uKo'];

// Cuántos se ven antes de tocar «Ver más videos».
export const primeros = 6;
