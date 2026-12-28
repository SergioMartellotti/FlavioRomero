// Textos generales del sitio. Lo que va entre asteriscos se muestra en cursiva (títulos de discos).
// Fuentes: bio de Real Book Argentina, descripciones de sus videos de YouTube, Club del Disco, Spotify y Deezer.

export const perfil = {
  nombre: 'Flavio Romero',
  oficio: 'Contrabajista y compositor',
  lugar: 'Avellaneda · Buenos Aires',
  reciente: 'Lo último: *Electric Quartet – Bebop Club*, en vivo con Carlos Michelini, Hernán Jacinto y Juan Martín Rodríguez.',
  creditos: 'Fotos: tapas de sus discos y cuadros de sus videos. El contrabajo del taller es de The Met, de dominio público.',
};

export const bio = {
  parrafos: [
    'Flavio Romero nació en Avellaneda en 1983. Empezó de adolescente con el bajo eléctrico; el contrabajo y la composición llegaron después. Hoy toca los dos y escribe casi toda la música de sus discos.',
    'Estudió jazz en la Escuela de Música Popular de Avellaneda y en la Escuela de Música Contemporánea. Aprendió contrabajo con Javier Dragun, solista de la Filarmónica de Buenos Aires, y con Sergio Rivas, solista de la Orquesta Nacional de Música Argentina Juan de Dios Filiberto. Armonía, composición, contrapunto y arreglos los estudió con Osvaldo Suárez. En Nueva York tomó clases con Scott Colley, Drew Gress, Marco Panascia y Harvie S.',
    '*Umbral*, su primer disco, salió en 2010. La Rolling Stone lo eligió entre las mejores producciones de jazz del año, y en 2011 lo llevó al festival Jazz a la Calle, en Uruguay, y al Festival Internacional de Jazz de Naguanagua, en Venezuela. Después grabó *Ideario* (2013) con su sexteto, *Paisajes de un venidero retorno* (2021) en cuarteto y *Ad Cordis* (2024), un EP para trío y cuarteto de cuerdas.',
    'En 2017 se sumó al Supertrío! de Oscar Giunta, con Hernán Jacinto en piano. Arrancaron con una gira por Ucrania y Turquía y siguieron por Chile, la Patagonia y Nueva York, donde en 2019 grabaron *Apaláp!* y tocaron en el Gin Fizz de Harlem. En trío con Jacinto y Fernando Moreno grabó *Hope* (2022) y *Gardel* (2024).',
    'Grabó además con Facundo Guevara, Guillermo Capocci, Darío Iscaro, Carlos Michelini, Martín Vicente y Hernán Ríos. Da clases particulares de bajo eléctrico, contrabajo y armonía, y dio clínicas en Buenos Aires y en el exterior.',
  ],
  ficha: [
    { termino: 'Nació', valor: 'Avellaneda, Buenos Aires, 1983' },
    { termino: 'Toca', valor: 'Contrabajo y bajo eléctrico' },
    { termino: 'Discos propios', valor: '*Umbral*, *Ideario*, *Paisajes de un venidero retorno*, *Ad Cordis*' },
    { termino: 'Sello', valor: 'Club del Disco' },
  ],
  partituras: {
    texto: 'Partituras de «Bluezarro» y «Heart» en Real Book Argentina',
    url: 'https://realbookargentina.com/compositor-detalle.php?IDCompositor=233',
  },
};

export const redes = [
  { nombre: 'Instagram', usuario: '@flavio_a_romero', url: 'https://www.instagram.com/flavio_a_romero/' },
  { nombre: 'YouTube', usuario: '@flavioromerobass', url: 'https://www.youtube.com/@flavioromerobass' },
  { nombre: 'Spotify', usuario: 'Flavio Romero', url: 'https://open.spotify.com/artist/3ijppPVPUI69GgojvRikVl' },
  { nombre: 'Deezer', usuario: 'Flavio Romero', url: 'https://www.deezer.com/artist/5379448' },
];

export const contacto = {
  texto: 'Para shows, grabaciones o clases, escribile por Instagram.',
  // La franja del final del inicio.
  franja: 'Shows, grabaciones y clases',
  // PROVISORIO: falta un mail o un teléfono de contacto. Cuando esté, se muestra como segundo botón.
  correo: null,
  clases: {
    titulo: 'Clases',
    texto: 'Clases particulares de bajo eléctrico, contrabajo y armonía.',
    // PROVISORIO: según su Instagram también enseña bajo y contrabajo jazz en una escuela de Avellaneda. Confirmar cuál.
  },
};
