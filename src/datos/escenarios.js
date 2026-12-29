// Fechas de shows. Las que todavía no pasaron se muestran solas como «próximas»: no hace falta moverlas.
// `provisorio`: dato que se dedujo de un posteo y falta confirmar con Flavio.

export const escenarios = {
  aviso: 'Las fechas nuevas las anuncia en su Instagram:',
  fechas: [
    {
      // Posteo de Bluzz Bar del lunes 14/12/2026: «esta semana», en el ciclo de todos los miércoles. PROVISORIO: el día.
      fecha: '2026-12-16',
      hora: '20 h',
      titulo: 'Ottonello – Romero – Manzanares',
      lugar: 'Bluzz Bar',
      ciudad: 'Montevideo, Uruguay',
      nota: 'Ciclo Jazz Club, con entrada libre',
      provisorio: true,
    },
    {
      // Agenda de Música BA y posteos del grupo.
      fecha: '2026-10-11',
      hora: '19 h',
      titulo: 'Carlos Michelini Cuarteto Eléctrico',
      lugar: 'Anfiteatro del Parque Centenario',
      ciudad: 'Buenos Aires',
      nota: 'Con Hernán Jacinto y Juan Martín Rodríguez. Flavio, en bajo eléctrico. Versiones de Charly García, Cerati, León Gieco y el Cuchi Leguizamón',
    },
    {
      // Afiche del club (en su Instagram).
      fecha: '2026-09-23',
      hora: '22:30 h',
      titulo: 'Flavio Romero',
      lugar: 'Thelonious Club',
      ciudad: 'Buenos Aires',
      nota: 'Con Dante Picca, Joaquín Lombardo y Juan Cava, en el 26.º aniversario del club. Estrenó música de su cuarto disco',
    },
    // Gira europea del Hernán Jacinto Trío con «Gardel». Fuentes: Ponte Producciones y Ruta 66 (22/7/2026).
    {
      fecha: '2026-08-03',
      hora: '22:30 h',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Jazz Lounge by Florencio Cruz',
      ciudad: 'Palma de Mallorca, España',
      nota: 'Gira europea con «Gardel»',
    },
    {
      fecha: '2026-08-01',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Ca’n Met',
      ciudad: 'La Bisbal de l’Empordà, España',
      nota: 'Gira europea con «Gardel»',
    },
    {
      fecha: '2026-07-31',
      hora: '20:30 h',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Jamboree',
      ciudad: 'Barcelona, España',
      nota: 'Gira europea con «Gardel». Entradas agotadas',
    },
    {
      fecha: '2026-07-30',
      hora: '22 h',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Café Berlín',
      ciudad: 'Madrid, España',
      nota: 'Gira europea con «Gardel»',
    },
    {
      fecha: '2026-07-29',
      hora: '19 h',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Embajada Argentina en París',
      ciudad: 'París, Francia',
      nota: 'Gira europea con «Gardel»',
    },
    {
      fecha: '2026-07-23',
      hora: '21:30 h',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Sunset-Sunside',
      ciudad: 'París, Francia',
      nota: 'Gira europea con «Gardel»',
    },
    {
      fecha: '2026-07-21',
      hora: '18 h',
      titulo: 'Workshop «Ritmos argentinos, jazz e improvisación»',
      lugar: 'Embajada Argentina en Londres',
      ciudad: 'Londres, Reino Unido',
      nota: 'Con el Hernán Jacinto Trío',
    },
    {
      fecha: '2026-07-19',
      titulo: 'Hernán Jacinto Trío',
      lugar: 'Festival LatinoLife in the Park',
      ciudad: 'Londres, Reino Unido',
      nota: 'Décima edición del festival. Primera fecha de la gira europea con «Gardel»',
    },
  ],
  // Fechas de otros años, sin día: bio de Real Book Argentina, descripciones de sus videos
  // y notas de prensa (Río Negro, 28/8/2019; Unidiversidad, 3/2/2021). Del más nuevo al más viejo.
  antes: [
    { anio: 2021, lugar: 'Thelonious Club', ciudad: 'Buenos Aires', detalle: 'Trío con Hernán Jacinto y Fer Moreno' },
    { anio: 2021, lugar: 'Teatro Plaza', ciudad: 'Godoy Cruz, Mendoza', detalle: 'Oscar Giunta Supertrío!' },
    { anio: 2020, lugar: 'Casa de Salud', ciudad: 'Concepción, Chile', detalle: 'Oscar Giunta Supertrío! presenta *Apaláp!*' },
    {
      anio: 2019,
      lugar: 'Gira por la Patagonia',
      ciudad: 'Roca, Neuquén, Centenario y Zapala',
      detalle: 'Feria de la Música de Neuquén y Festival de Jazz de Zapala, con el Oscar Giunta Supertrío!',
    },
    {
      anio: 2019,
      lugar: 'Gin Fizz y Consulado argentino',
      ciudad: 'Nueva York',
      detalle: 'En ese viaje el Oscar Giunta Supertrío! grabó *Apaláp!*',
    },
    { anio: 2018, lugar: 'Festival Internacional de Jazz en el Bosque', ciudad: 'Santiago de Chile', detalle: 'Oscar Giunta Supertrío!' },
    { anio: 2017, lugar: 'Gira por Ucrania y Turquía', ciudad: '', detalle: 'Su primera gira con el Oscar Giunta Supertrío!' },
    { anio: 2015, lugar: 'Banfield Teatro Ensamble', ciudad: 'Banfield', detalle: 'Flavio Romero & Ensamble' },
    { anio: 2011, lugar: 'Festival Internacional de Jazz de Naguanagua', ciudad: 'Venezuela', detalle: 'Presentación de *Umbral*' },
    { anio: 2011, lugar: 'Festival Jazz a la Calle', ciudad: 'Uruguay', detalle: 'Presentación de *Umbral*' },
  ],
};

const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// La fecha se arma a mano (y al mediodía) para que el huso horario no la corra un día.
export const partes = ({ fecha }) => {
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const diaSemana = dias[new Date(anio, mes - 1, dia, 12).getDay()];
  return {
    anio,
    dia,
    mes: meses[mes - 1],
    mesCorto: meses[mes - 1].slice(0, 3),
    diaSemana,
    larga: `${diaSemana} ${dia} de ${meses[mes - 1]} de ${anio}`,
  };
};

const hoy = () => {
  const ahora = new Date();
  return `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`;
};

export const proximas = () => escenarios.fechas.filter((f) => f.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha));
export const pasadas = () => escenarios.fechas.filter((f) => f.fecha < hoy()).sort((a, b) => b.fecha.localeCompare(a.fecha));
