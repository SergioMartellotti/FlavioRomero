import Titulo from '../componentes/Titulo.jsx';
import Texto from '../componentes/Texto.jsx';
import { bio, equipo } from '../datos/perfil.js';
import { img } from '../recursos.js';

export default function Bio() {
  return (
    <section className="seccion bio" aria-labelledby="bio-titulo">
      <div className="contenedor bio__grilla">
        <figure className="bio__retrato">
          <div className="duotono">
            <img src={img('retrato.webp')} width="720" height="720" alt="Flavio Romero de perfil, tocando el contrabajo" />
          </div>
        </figure>

        <div className="bio__texto">
          <Titulo id="bio-titulo">Bio</Titulo>
          <div className="bio__parrafos">
            {bio.parrafos.map((parrafo) => (
              <Texto como="p" key={parrafo.slice(0, 24)}>
                {parrafo}
              </Texto>
            ))}
          </div>

          <dl className="ficha-bio">
            {bio.ficha.map(({ termino, valor }) => (
              <div key={termino}>
                <dt>{termino}</dt>
                <Texto como="dd">{valor}</Texto>
              </div>
            ))}
          </dl>
          <a className="enlace" href={bio.partituras.url} target="_blank" rel="noreferrer">
            {bio.partituras.texto}
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </div>

      {/* Las fotos van en duotono, como el retrato: salen de videos y afiches distintos y así parecen una serie. */}
      <div className="contenedor bio__fotos">
        <ul className="fotos">
          {bio.fotos.map((foto) => (
            <li key={foto.archivo}>
              <figure>
                <div className="duotono">
                  <img src={img(foto.archivo)} width="720" height="720" loading="lazy" alt={foto.alt} />
                </div>
                <figcaption>{foto.pie}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <section className="contenedor equipo" aria-labelledby="equipo-titulo">
        <h2 id="equipo-titulo" className="etiqueta">
          {equipo.titulo}
        </h2>
        <ul className="marcas">
          {equipo.marcas.map(({ marca, detalle }) => (
            <li key={marca}>
              <span className="marcas__nombre">{marca}</span>
              <span className="marcas__detalle">{detalle}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
