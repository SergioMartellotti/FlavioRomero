import { useEffect, useRef, useState } from 'react';
import Titulo from '../componentes/Titulo.jsx';
import VideoYoutube from '../componentes/VideoYoutube.jsx';
import { filtros, primeros, videoDestacado, videos } from '../datos/videos.js';

const opciones = [{ id: '', nombre: 'Todos' }, ...filtros];
const cuantos = (id) => videos.filter((video) => !id || video.tipo === id).length;

// Arriba el video destacado; abajo, todos los demás, con filtros y «Ver más» en lugar de mandar a YouTube.
export default function Videos() {
  const [filtro, setFiltro] = useState('');
  const [todos, setTodos] = useState(false);
  const lista = useRef(null);
  const recienAbierto = useRef(false);

  const elegidos = videos.filter((video) => !filtro || video.tipo === filtro);
  const visibles = todos ? elegidos : elegidos.slice(0, primeros);
  const ocultos = elegidos.length - primeros;

  useEffect(() => {
    // Al desplegar, el foco pasa al primer video nuevo: así el teclado sigue donde estaba la vista.
    if (!todos || !recienAbierto.current) return;
    recienAbierto.current = false;
    lista.current?.querySelectorAll('.video__boton')[primeros]?.focus();
  }, [todos]);

  const alternar = () => {
    recienAbierto.current = !todos;
    setTodos(!todos);
  };

  return (
    <section className="seccion videos" aria-labelledby="videos-titulo">
      <div className="contenedor">
        <Titulo id="videos-titulo">Videos</Titulo>
        <VideoYoutube {...videoDestacado} grande />

        <div className="videos__barra">
          <h2 className="etiqueta">Más videos</h2>
          <div className="filtros" role="group" aria-label="Filtrar los videos">
            {opciones.map((opcion) => (
              <button
                key={opcion.id || 'todos'}
                type="button"
                className="filtro"
                aria-pressed={filtro === opcion.id}
                onClick={() => setFiltro(opcion.id)}
              >
                {opcion.nombre}
                <span className="filtro__cuenta">{cuantos(opcion.id)}</span>
              </button>
            ))}
          </div>
          <p className="oculto" aria-live="polite">
            {elegidos.length} videos
          </p>
        </div>

        <ul className="videos__grilla" id="videos-lista" ref={lista}>
          {visibles.map((video) => (
            <li key={video.id}>
              <VideoYoutube {...video} nivel="h3" />
            </li>
          ))}
        </ul>

        {ocultos > 0 && (
          <button type="button" className="boton videos__mas" aria-expanded={todos} aria-controls="videos-lista" onClick={alternar}>
            {todos ? 'Ver menos videos' : `Ver más videos (${ocultos})`}
          </button>
        )}
      </div>
    </section>
  );
}
