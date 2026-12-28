import Titulo from '../componentes/Titulo.jsx';
import VideoYoutube from '../componentes/VideoYoutube.jsx';
import { videoDestacado, videos, canal } from '../datos/videos.js';

export default function Videos() {
  return (
    <section className="seccion videos" aria-labelledby="videos-titulo">
      <div className="contenedor">
        <Titulo id="videos-titulo">Videos</Titulo>
        <VideoYoutube {...videoDestacado} grande />
        <ul className="videos__grilla">
          {videos.map((video) => (
            <li key={video.id}>
              <VideoYoutube {...video} />
            </li>
          ))}
        </ul>
        <a className="enlace videos__canal" href={canal} target="_blank" rel="noreferrer">
          Todos los videos en su canal de YouTube<span aria-hidden="true"> ↗</span>
        </a>
      </div>
    </section>
  );
}
