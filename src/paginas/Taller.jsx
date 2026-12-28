import Titulo from '../componentes/Titulo.jsx';
import VideoYoutube from '../componentes/VideoYoutube.jsx';
import { taller } from '../datos/taller.js';
import { redes } from '../datos/perfil.js';
import { img } from '../recursos.js';

const personal = redes.find((red) => red.nombre === 'Instagram').url;

// La única página de día: madera al sol, como las tapas de Liviandad y Ad Cordis (2024).
export default function Taller() {
  const instagram = taller.instagram ?? personal;

  return (
    <section className="seccion taller" aria-labelledby="taller-titulo">
      <div className="contenedor taller__grilla">
        <figure className="taller__foto">
          <img src={img(taller.foto.archivo)} width="480" height="840" alt={taller.foto.alt} />
          <figcaption>{taller.foto.pie}</figcaption>
        </figure>

        <div className="taller__texto">
          <Titulo id="taller-titulo">Taller</Titulo>
          <p className="taller__bajada">{taller.texto}</p>
          <ul className="taller__trabajos">
            {taller.trabajos.map((trabajo) => (
              <li key={trabajo}>{trabajo}</li>
            ))}
          </ul>
          <a className="boton boton--crema" href={instagram} target="_blank" rel="noreferrer">
            Consultá por Instagram
          </a>

          <div className="equipo">
            <h2 className="equipo__titulo">{taller.equipo.titulo}</h2>
            <dl>
              {taller.equipo.marcas.map(({ marca, detalle }) => (
                <div key={marca}>
                  <dt>{marca}</dt>
                  <dd>{detalle}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="taller__video">
          <VideoYoutube {...taller.video} nivel="h3" />
        </div>
      </div>
    </section>
  );
}
