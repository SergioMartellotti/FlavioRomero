// El taller: Atelier de Contrabajos, que Flavio lleva con Mauro Olmos.
// Todo sale del Instagram del atelier (@atelierdecontrabajos): su bio y sus posteos de 2026.
// Las fotos son de esos posteos. No se ponen precios ni si un instrumento está a la venta: cambia rápido.

export const taller = {
  nombre: 'Atelier de Contrabajos',
  bajada:
    'Flavio lo lleva con Mauro Olmos: restauran, ajustan y venden contrabajos, y también construyen guitarras y bajos eléctricos.',
  servicios: ['Restauración', 'Setup', 'Venta'],
  lugares: [
    { nombre: 'Flavio Romero', lugar: 'San Cristóbal, Buenos Aires' },
    { nombre: 'Mauro Olmos', lugar: 'La Plata' },
  ],
  instagram: { usuario: '@atelierdecontrabajos', url: 'https://www.instagram.com/atelierdecontrabajos/' },
  // Para el apartado del inicio.
  resumen: 'Además de tocar, restaura, ajusta y vende contrabajos con Mauro Olmos: Flavio en San Cristóbal y Mauro en La Plata.',
  foto: {
    archivo: 'taller/hungaro-restaurado.webp',
    alt: 'Un contrabajo húngaro restaurado, parado en el taller, con las herramientas colgadas atrás',
  },
  // Posteo del 14/4/2026: «Restauración terminada».
  restauracion: {
    titulo: 'Restauración de un contrabajo húngaro',
    fecha: 'Abril de 2026',
    trabajos: [
      'Desarme total: se sacaron el fondo, la tapa y el mango',
      'Corte de fajas, para reducir el ancho y el aire que circula adentro',
      'Corrección de los espesores del fondo y de la tapa',
      'Cadena nueva',
      'Nueva proyección del mango, para corregir tensiones',
      'Setup de la tastiera y puente regulable nuevo',
      'Botón nuevo para el tiracordal',
      'Barniz y acabado final',
    ],
    foto: {
      archivo: 'taller/hungaro-restaurado-detalle.webp',
      alt: 'El mismo contrabajo húngaro de cerca: las efes, el puente y el cordal',
    },
  },
  // Del más nuevo al más viejo. `fecha` es año y mes del posteo; la página los ordena sola con trabajosPorFecha().
  trabajos: [
    {
      archivo: 'taller/fretless6.webp',
      titulo: 'Bajo fretless, el número 6',
      detalle:
        'Telecaster semihollow de escala corta (30"): jacarandá, cancharana, maple y guayacán. Micrófono Mazzarino, preamp de Mariano Maese y cuerdas Magma.',
      fecha: '2026-12',
      alt: 'Bajo eléctrico sin trastes, de madera clara con pájaros calados, en el taller',
    },
    {
      archivo: 'taller/maire-1901.webp',
      titulo: 'Contrabajo franco-catalán',
      detalle: 'Étienne Maire Fils & Cie., Barcelona, 1901. Tapa de pino abeto, fondo plano de arce, tastiera y cordal de ébano y puente regulable.',
      fecha: '2026-09',
      alt: 'Contrabajo antiguo de madera rojiza, de frente, contra una pared clara',
      // La que va en el apartado del taller del inicio.
      inicio: true,
    },
    {
      archivo: 'taller/rumano-2026-08.webp',
      titulo: 'Contrabajo rumano',
      detalle: 'De arce flameado, con mango en D y fondo bombé. Setup nuevo y cuerdas Spirocore Weich.',
      fecha: '2026-08',
      alt: 'Contrabajo rumano de frente, con paneles amarillos atrás',
    },
    {
      archivo: 'taller/rumano-2026-02.webp',
      titulo: 'Contrabajo rumano',
      detalle: 'Con puente belga regulable.',
      fecha: '2026-02',
      alt: 'Contrabajo de barniz oscuro, de frente',
    },
    {
      archivo: 'taller/tele5.webp',
      titulo: 'Telecaster JTF, la número 5',
      detalle:
        'Construida para Juan Torres Fernández. Cuerpo de okume, mango de maple, clavijas Gotoh, puente Wilkinson, micrófonos Fender y escala de 25,5".',
      fecha: '2026-02',
      alt: 'Guitarra eléctrica tipo Telecaster celeste, sobre el banco del taller',
    },
  ],
};

const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// Los trabajos del más nuevo al más viejo, aunque se agregue uno en otro lugar de la lista.
export const trabajosPorFecha = () => [...taller.trabajos].sort((a, b) => b.fecha.localeCompare(a.fecha));

// «2026-09» → «Septiembre de 2026».
export const mesDelTrabajo = (fecha) => {
  const [anio, mes] = fecha.split('-').map(Number);
  const nombre = meses[mes - 1];
  return `${nombre[0].toUpperCase()}${nombre.slice(1)} de ${anio}`;
};
