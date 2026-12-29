import Titulo from '../componentes/Titulo.jsx';
import { mesDelTrabajo, taller, trabajosPorFecha } from '../datos/taller.js';
import { img } from '../recursos.js';

// La única página de día: madera al sol, como las tapas de Liviandad y Ad Cordis (2024).
export default function Taller() {
  const { restauracion } = taller;

  return (
    <section className="seccion taller" aria-labelledby="taller-titulo">
      <div className="contenedor taller__grilla">
        <figure className="taller__foto">
          <img src={img(taller.foto.archivo)} width="900" height="1198" alt={taller.foto.alt} />
        </figure>

        <div className="taller__texto">
          <Titulo id="taller-titulo">Taller</Titulo>
          <p className="taller__nombre">{taller.nombre}</p>
          <p className="taller__bajada">{taller.bajada}</p>
          <ul className="taller__trabajos">
            {taller.servicios.map((servicio) => (
              <li key={servicio}>{servicio}</li>
            ))}
          </ul>
          <dl className="taller__lugares">
            {taller.lugares.map(({ nombre, lugar }) => (
              <div key={nombre}>
                <dt>{nombre}</dt>
                <dd>{lugar}</dd>
              </div>
            ))}
          </dl>
          <a className="boton boton--crema" href={taller.instagram.url} target="_blank" rel="noreferrer">
            Consultá en {taller.instagram.usuario}
          </a>
        </div>
      </div>

      <div className="contenedor restauracion">
        <figure className="restauracion__foto">
          <img src={img(restauracion.foto.archivo)} width="900" height="1200" loading="lazy" alt={restauracion.foto.alt} />
        </figure>
        <div>
          <p className="taller__fecha">{restauracion.fecha}</p>
          <h2 className="subtitulo">{restauracion.titulo}</h2>
          <ol className="restauracion__pasos">
            {restauracion.trabajos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="contenedor">
        <h2 className="subtitulo taller__galeria-titulo">Pasaron por el atelier</h2>
        <ul className="taller__galeria">
          {trabajosPorFecha().map((trabajo) => (
            <li key={trabajo.archivo}>
              <figure className="trabajo">
                <img src={img(trabajo.archivo)} width="900" height="1200" loading="lazy" alt={trabajo.alt} />
                <figcaption>
                  <p className="taller__fecha">
                    <time dateTime={trabajo.fecha}>{mesDelTrabajo(trabajo.fecha)}</time>
                  </p>
                  <h3 className="trabajo__titulo">{trabajo.titulo}</h3>
                  <p className="trabajo__detalle">{trabajo.detalle}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a className="enlace taller__instagram" href={taller.instagram.url} target="_blank" rel="noreferrer">
          Más trabajos en el Instagram del atelier<span aria-hidden="true"> ↗</span>
        </a>
      </div>
    </section>
  );
}
