// Clases. Fuentes: la bio de su Instagram («Profesor de bajo & contrabajo jazz en la Escuela de Música
// Popular de Avellaneda»), la bio de Real Book Argentina (clases particulares y clínicas) y los posteos de
// Pablo Passini del 1/12 y el 8/12/2026 sobre el programa de verano.

export const clases = {
  bajada: 'Enseña bajo y contrabajo jazz en la escuela donde estudió, da clases particulares y coordina ensambles.',
  lugares: [
    {
      titulo: 'En la EMPA',
      texto: 'Es profesor de las cátedras de Bajo y Contrabajo Jazz de la Escuela de Música Popular de Avellaneda.',
    },
    {
      titulo: 'Clases particulares',
      texto: 'De bajo eléctrico, contrabajo y armonía. Se arreglan por Instagram.',
    },
  ],
  // Programa de verano 2027, con Pablo Passini. Deja de mostrarse solo cuando termina (ver programaVigente).
  programa: {
    antetitulo: 'Programa de verano',
    // El aviso corto que va en En vivo y en el inicio.
    aviso: 'En enero y febrero de 2027 coordina, con Pablo Passini, un programa de verano para ensambles.',
    titulo: 'Desarrollo y acompañamiento de ensambles',
    // Último día de febrero: hasta ahí se muestra como algo que viene.
    hasta: '2027-02-28',
    cuando: 'Enero y febrero de 2027 · ocho semanas, un encuentro por semana',
    // La línea del inicio.
    corto: 'Enero y febrero de 2027 · PR Estudio, San Cristóbal · con Pablo Passini',
    donde: 'PR Estudio, San Cristóbal',
    con: 'Con Pablo Passini, guitarrista y docente del Conservatorio Ernesto Mogavero y de la EMPA',
    texto:
      'Para grupos ya formados, con o sin trayectoria, y para músicos que quieran sumarse solos. Todos los instrumentos.',
    ejes: [
      'Arreglos y desarrollo del repertorio',
      'Identidad y sonoridad del grupo',
      'Ensamble y groove',
      'Recursos de improvisación',
      'Disparadores creativos',
      'Adaptación a los recursos de cada formación',
    ],
    cupos: 'Los cupos son limitados. Los detalles, por mensaje en Instagram.',
    enlaces: [
      { nombre: 'PR Estudio', usuario: '@prestudio_sc', url: 'https://www.instagram.com/prestudio_sc/' },
      { nombre: 'Pablo Passini', usuario: '@pablo.passini', url: 'https://www.instagram.com/pablo.passini/' },
    ],
    foto: {
      archivo: 'fotos/con-pablo-passini-2026.webp',
      alt: 'Flavio Romero con su contrabajo y Pablo Passini con una guitarra eléctrica, sonriendo',
      pie: 'Con Pablo Passini. Foto del posteo del programa, 2026.',
    },
  },
  antecedentes: [
    {
      cuando: 'Julio de 2026',
      texto: 'Workshop «Ritmos argentinos, jazz e improvisación», con el Hernán Jacinto Trío, en la Embajada Argentina en Londres.',
    },
    { cuando: 'Antes', texto: 'Clínicas en Buenos Aires y en el exterior.' },
  ],
};

// El programa se muestra mientras no haya terminado.
export const programaVigente = () => {
  const ahora = new Date();
  const hoy = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`;
  return hoy <= clases.programa.hasta;
};
