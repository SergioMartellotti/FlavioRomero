import { useEffect, useRef } from 'react';
import Escuchar from './Escuchar.jsx';
import { img } from '../recursos.js';

const duracionTotal = (temas) => {
  const segundos = temas.reduce((total, { duracion }) => {
    const [minutos, resto] = duracion.split(':').map(Number);
    return total + minutos * 60 + resto;
  }, 0);
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.round((segundos % 3600) / 60);
  return horas ? `${horas} h ${minutos} min` : `${minutos} min`;
};

// La «ficha» es como abrir el sobre del disco: temas, músicos y datos de grabación.
// Usa <dialog> nativo: atrapa el foco, cierra con Escape y devuelve el foco al botón que lo abrió.
export default function FichaDisco({ disco, onCerrar }) {
  const dialogo = useRef(null);
  const alCerrar = useRef(onCerrar);

  useEffect(() => {
    alCerrar.current = onCerrar;
  });

  useEffect(() => {
    const elemento = dialogo.current;
    const avisar = () => alCerrar.current();
    elemento.addEventListener('close', avisar);
    if (!elemento.open) elemento.showModal();
    return () => elemento.removeEventListener('close', avisar);
  }, []);

  const cerrar = () => dialogo.current.close();
  // Un clic en el fondo oscuro (fuera del contenido) también cierra.
  const alHacerClic = (evento) => {
    if (evento.target === dialogo.current) cerrar();
  };

  const meta = [disco.fecha ?? disco.anio, disco.formato, disco.formacion, disco.sello].join(' · ');

  return (
    <dialog ref={dialogo} className="ficha" aria-labelledby="ficha-titulo" onClick={alHacerClic}>
      <div className="ficha__contenido">
        <button type="button" className="ficha__cerrar" onClick={cerrar}>
          Cerrar <span aria-hidden="true">×</span>
        </button>

        <img className="ficha__tapa" src={img(disco.tapa)} width="720" height="720" alt={`Tapa de «${disco.titulo}»`} />

        <div className="ficha__texto">
          <p className="ficha__etiqueta">Ficha del disco</p>
          <h2 id="ficha-titulo" className="ficha__titulo">
            {disco.titulo}
          </h2>
          {disco.subtitulo && <p className="ficha__subtitulo">{disco.subtitulo}</p>}
          <p className="ficha__meta">{meta}</p>

          <h3 className="ficha__apartado">Temas</h3>
          <ol className="temas" role="list">
            {disco.temas.map((tema) => (
              <li key={tema.titulo}>
                <span className="temas__titulo">
                  {tema.titulo}
                  {tema.autor && <span className="temas__autor"> ({tema.autor})</span>}
                </span>
                <span className="temas__duracion">{tema.duracion}</span>
              </li>
            ))}
          </ol>
          <p className="ficha__total">Duración total: {duracionTotal(disco.temas)}</p>

          {disco.musicos.length > 0 && (
            <>
              <h3 className="ficha__apartado">Músicos</h3>
              <dl className="musicos">
                {disco.musicos.map((musico) => (
                  <div key={musico.nombre}>
                    <dt>{musico.nombre}</dt>
                    <dd>{musico.instrumento}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {disco.grabacion.length > 0 && (
            <>
              <h3 className="ficha__apartado">Grabación</h3>
              <ul className="ficha__grabacion">
                {disco.grabacion.map((dato) => (
                  <li key={dato}>{dato}</li>
                ))}
              </ul>
            </>
          )}

          <h3 className="ficha__apartado">Escuchalo</h3>
          <Escuchar enlaces={disco.enlaces} titulo={disco.titulo} />
        </div>
      </div>
    </dialog>
  );
}
