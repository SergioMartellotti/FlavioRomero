import Escuchar from './Escuchar.jsx';
import { img } from '../recursos.js';

// Tarjeta de un disco propio. La usan la página de discos y el inicio, por eso el nivel del título es variable.
export default function Disco({ disco, aviso, nivel: Encabezado = 'h2', onAbrir }) {
  return (
    <article className="disco__tarjeta" aria-labelledby={`disco-${disco.id}`}>
      {/* La tapa también abre la ficha; para teclado y lectores ya está el botón «Temas y músicos». */}
      <button type="button" className="disco__tapa" onClick={onAbrir} tabIndex={-1} aria-hidden="true">
        <img src={img(disco.tapa)} width="720" height="720" loading="lazy" alt="" />
      </button>
      <div className="disco__datos">
        {aviso && <p className="disco__aviso">{aviso}</p>}
        <p className="disco__meta">
          {disco.anio} · {disco.formato} · {disco.formacion}
        </p>
        <Encabezado id={`disco-${disco.id}`} className="disco__titulo">
          {disco.titulo}
        </Encabezado>
        {disco.subtitulo && <p className="disco__subtitulo">{disco.subtitulo}</p>}
        <p className="disco__resumen">{disco.resumen}</p>
        <div className="disco__acciones">
          <button type="button" className="boton boton--chico" onClick={onAbrir} aria-haspopup="dialog">
            Temas y músicos
          </button>
          <Escuchar enlaces={disco.enlaces} titulo={disco.titulo} />
        </div>
      </div>
    </article>
  );
}
