// Textos generales del sitio. Lo que va entre asteriscos se muestra en cursiva (títulos de discos).
// Fuentes: bio de Real Book Argentina, su Instagram y el del Atelier de Contrabajos, descripciones de sus videos
// de YouTube, Club del Disco, Ponte Producciones (Premio Gardel y gira de 2026), Spotify y Deezer.

export const perfil = {
  nombre: 'Flavio Romero',
  oficio: 'Contrabajista y compositor',
  lugar: 'Avellaneda · Buenos Aires',
  reciente: 'Lo último: *Electric Quartet – Bebop Club*, en vivo con Carlos Michelini, Hernán Jacinto y Juan Martín Rodríguez.',
  creditos:
    'Fotos: tapas de sus discos, cuadros de sus videos, el afiche del Thelonious Club y posteos del Atelier de Contrabajos y de Pablo Passini.',
};

export const bio = {
  // Para el inicio: lo justo para invitar a leer la bio completa.
  corta:
    'Nació en Avellaneda en 1983 y empezó con el bajo eléctrico; el contrabajo y la composición llegaron después. Toca en el trío de Hernán Jacinto, que ganó el Premio Gardel 2025 con *Gardel*, y prepara su cuarto disco.',
  parrafos: [
    'Flavio Romero nació en Avellaneda en 1983. Empezó de adolescente con el bajo eléctrico; el contrabajo y la composición llegaron después. Hoy toca los dos instrumentos y escribe casi toda la música de sus discos.',
    'Estudió jazz en la Escuela de Música Popular de Avellaneda y en la Escuela de Música Contemporánea. Aprendió contrabajo con Javier Dragun, solista de la Filarmónica de Buenos Aires, y con Sergio Rivas, solista de la Orquesta Nacional de Música Argentina Juan de Dios Filiberto, y armonía, composición, contrapunto y arreglos con Osvaldo Suárez. En Nueva York tomó clases con Scott Colley, Drew Gress, Marco Panascia y Harvie S.',
    '*Umbral*, su primer disco, salió en 2010, y la Rolling Stone lo eligió entre las mejores producciones de jazz del año. Con él tocó en 2011 en el festival Jazz a la Calle, en Uruguay, y en el Festival Internacional de Jazz de Naguanagua, en Venezuela. Después grabó *Ideario* (2013) con su sexteto, *Paisajes de un venidero retorno* (2021) en cuarteto y *Ad Cordis* (2024), un EP para trío y cuarteto de cuerdas. Ahora prepara su cuarto disco, que empezó a estrenar en vivo en septiembre de 2026, en el Thelonious Club.',
    'En 2017 se sumó al Supertrío! de Oscar Giunta, con Hernán Jacinto en piano. Arrancaron con una gira por Ucrania y Turquía y siguieron por Chile, la Patagonia y Nueva York, donde en 2019 grabaron *Apaláp!* y tocaron en el Gin Fizz de Harlem. En trío con Jacinto y Fernando Moreno grabó *Hope* (2022) y *Gardel* (2024), que ganó el Premio Gardel 2025 al mejor álbum de jazz. En julio de 2026 lo presentaron en una gira por Londres, París, Madrid, Barcelona y Mallorca.',
    'Grabó además con Facundo Guevara, Guillermo Capocci, Darío Iscaro, Carlos Michelini, Martín Vicente y Hernán Ríos. Enseña bajo y contrabajo jazz en la Escuela de Música Popular de Avellaneda, da clases particulares de bajo eléctrico, contrabajo y armonía, y dio clínicas en Buenos Aires y en el exterior.',
    'Fuera del escenario, restaura, ajusta y vende contrabajos en el Atelier de Contrabajos, que lleva con Mauro Olmos.',
  ],
  ficha: [
    { termino: 'Nació', valor: 'Avellaneda, Buenos Aires, 1983' },
    { termino: 'Toca', valor: 'Contrabajo y bajo eléctrico' },
    { termino: 'Discos propios', valor: '*Umbral*, *Ideario*, *Paisajes de un venidero retorno*, *Ad Cordis*' },
    { termino: 'Premio', valor: 'Premio Gardel 2025 al mejor álbum de jazz, con *Gardel* (Hernán Jacinto Trío)' },
    { termino: 'Enseña', valor: 'Bajo y contrabajo jazz en la EMPA' },
    { termino: 'Taller', valor: 'Atelier de Contrabajos, con Mauro Olmos' },
    { termino: 'Sello', valor: 'Club del Disco' },
  ],
  partituras: {
    texto: 'Partituras de «Bluezarro» y «Heart» en Real Book Argentina',
    url: 'https://realbookargentina.com/compositor-detalle.php?IDCompositor=233',
  },
  // Fotos de la bio, por año. PROVISORIO: ninguna trae el nombre del fotógrafo, salvo la del Thelonious (2021).
  fotos: [
    {
      archivo: 'fotos/ensamble-2015.webp',
      alt: 'Flavio Romero en blanco y negro, con el contrabajo, mirando hacia un costado',
      pie: 'Con su ensamble, 2015',
    },
    {
      archivo: 'fotos/thelonious-2021.webp',
      alt: 'Flavio Romero sonríe mientras toca el contrabajo, con luces cálidas atrás',
      pie: 'En el Thelonious Club, 2021. Filmación de Hernán Gnesutta',
      // La que va en el bloque de la bio del inicio.
      inicio: true,
    },
    {
      archivo: 'fotos/estudio-lito-vitale.webp',
      alt: 'Flavio Romero toca el contrabajo en un estudio, con bajos eléctricos colgados en la pared',
      pie: 'Grabando con el Hernán Jacinto Trío en el estudio de Lito Vitale',
    },
    {
      archivo: 'fotos/afiche-2026.webp',
      alt: 'Flavio Romero, con anteojos de marco grueso, abrazado al contrabajo',
      pie: 'Del afiche del Thelonious Club, septiembre de 2026',
    },
  ],
};

// Las marcas con las que toca. Según su bio de Real Book Argentina (endorser) y el video de 2020.
// Magma sigue vigente: el atelier la nombra en diciembre de 2026. PROVISORIO: confirmar las otras tres.
export const equipo = {
  titulo: 'Con qué toca',
  marcas: [
    { marca: 'Massa Guitars', detalle: 'Bajos de Pablo Massa, luthier' },
    { marca: 'Magma Strings', detalle: 'Cuerdas' },
    { marca: 'Gallien-Krueger', detalle: 'Amplificación' },
    { marca: 'Cool Sound', detalle: 'Cables' },
  ],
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
    texto: 'Bajo y contrabajo jazz en la EMPA, clases particulares y, en el verano, un programa de ensambles.',
  },
};
