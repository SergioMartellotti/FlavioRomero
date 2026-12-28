import Cuerdas from './Cuerdas.jsx';
import Texto from './Texto.jsx';
import { perfil, redes } from '../datos/perfil.js';
import { img } from '../recursos.js';
import { enlace } from '../ruta.js';

const spotify = redes.find((red) => red.nombre === 'Spotify');

// La forma de la portada (lateral, tapa, completa o cuerdas) la elige la botonera de diseño
// con un atributo en <html>; el marcado es el mismo y el CSS hace el resto.
export default function Portada() {
  return (
    <section className="portada" aria-labelledby="portada-titulo">
      <picture className="portada__foto">
        <source media="(max-width: 759px)" srcSet={img('portada-movil.webp')} width="640" height="640" />
        <img
          src={img('portada.webp')}
          width="1000"
          height="750"
          fetchPriority="high"
          alt="Flavio Romero con los ojos cerrados, en la foto movida de la tapa de «Paisajes de un venidero retorno»"
        />
      </picture>
      <Cuerdas className="portada__cuerdas" />

      <div className="portada__texto contenedor">
        <div className="revelar">
          <p className="portada__lugar">{perfil.lugar}</p>
          <h1 id="portada-titulo" className="portada__nombre">
            <span>Flavio</span> <span>Romero</span>
          </h1>
          <p className="portada__oficio">
            <span className="estela" aria-hidden="true" />
            {perfil.oficio}
          </p>
        </div>
        <div className="portada__acciones">
          <a className="boton boton--lleno" href={spotify.url} target="_blank" rel="noreferrer">
            Escuchá en Spotify
          </a>
          <a className="boton" href={enlace('discos')}>
            Ver los discos
          </a>
        </div>
        <a className="portada__reciente" href={enlace('discos', 'colaboraciones')}>
          <Texto>{perfil.reciente}</Texto>
        </a>
      </div>
    </section>
  );
}
