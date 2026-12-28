const PLATAFORMAS = [
  ['spotify', 'Spotify'],
  ['deezer', 'Deezer'],
  ['youtube', 'YouTube'],
];

// Links para escuchar un disco. El nombre del disco queda oculto a la vista pero lo leen los lectores de pantalla.
export default function Escuchar({ enlaces, titulo }) {
  const disponibles = PLATAFORMAS.filter(([clave]) => enlaces[clave]);
  return (
    <ul className="escuchar" aria-label={`Escuchar «${titulo}»`}>
      {disponibles.map(([clave, nombre]) => (
        <li key={clave}>
          <a href={enlaces[clave]} target="_blank" rel="noreferrer">
            <span className="oculto">«{titulo}» en </span>
            {nombre}
          </a>
        </li>
      ))}
    </ul>
  );
}
