// Opciones de la botonera de diseño, para probar combinaciones con Flavio antes de elegir una.
// La primera de cada grupo es la base: la que se ve sin elegir nada, y la que arma styles.css.
// Para dejar fija otra combinación, pasarla al CSS base y poner botoneraVisible en false.
export const botoneraVisible = true;

// La misma clave usa el script de index.html, que aplica lo guardado antes de pintar la página.
export const CLAVE_DISENO = 'flavio-romero-diseno';

export const grupos = [
  {
    clave: 'letras',
    nombre: 'Letras',
    opciones: [
      { valor: 'garamond', nombre: 'Garamond', familia: "'EB Garamond Variable', serif" },
      { valor: 'bodoni', nombre: 'Bodoni', familia: "'Bodoni Moda Variable', serif" },
      { valor: 'geometrica', nombre: 'Geométrica', familia: "'Jost Variable', sans-serif" },
    ],
  },
  {
    clave: 'colores',
    nombre: 'Colores',
    opciones: [
      { valor: 'noche', nombre: 'Noche', muestra: ['#122432', '#dc8a4e'] },
      { valor: 'umbral', nombre: 'Umbral', muestra: ['#0f2a2c', '#e39a5f'] },
      { valor: 'madera', nombre: 'Madera', muestra: ['#24150f', '#e8a265'] },
      { valor: 'papel', nombre: 'Papel', muestra: ['#f1ede6', '#9a4313'] },
    ],
  },
  {
    clave: 'portada',
    nombre: 'Portada',
    opciones: [
      { valor: 'lateral', nombre: 'Lateral' },
      { valor: 'tapa', nombre: 'Tapa' },
      { valor: 'completa', nombre: 'Completa' },
      { valor: 'cuerdas', nombre: 'Cuerdas' },
    ],
  },
];

export const predeterminado = Object.fromEntries(grupos.map(({ clave, opciones }) => [clave, opciones[0].valor]));
