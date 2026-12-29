import { partes } from '../datos/escenarios.js';

// Una fecha como en una agenda: el día grande a la izquierda y el show al lado.
export default function FilaFecha({ fecha, nivel: Encabezado = 'h3' }) {
  const p = partes(fecha);
  const datos = [p.diaSemana, fecha.hora, fecha.ciudad].filter(Boolean).join(' · ');

  return (
    <li className="fecha">
      <time className="fecha__dia" dateTime={fecha.fecha}>
        <span className="oculto">{p.larga}</span>
        <span className="fecha__numero" aria-hidden="true">
          {p.dia}
        </span>
        <span className="fecha__mes" aria-hidden="true">
          {p.mesCorto} {p.anio}
        </span>
      </time>
      <div className="fecha__cuerpo">
        <p className="fecha__titulo">{fecha.titulo}</p>
        <Encabezado className="fecha__lugar">{fecha.lugar}</Encabezado>
        <p className="fecha__datos">{datos}</p>
        {fecha.nota && <p className="fecha__nota">{fecha.nota}</p>}
      </div>
    </li>
  );
}
