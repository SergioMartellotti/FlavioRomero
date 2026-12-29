import Titulo from '../componentes/Titulo.jsx';
import { clases, programaVigente } from '../datos/clases.js';
import { redes } from '../datos/perfil.js';
import { img } from '../recursos.js';

const instagram = redes.find((red) => red.nombre === 'Instagram');

export default function Clases() {
  const { programa } = clases;

  return (
    <section className="seccion clases" aria-labelledby="clases-titulo">
      <div className="contenedor">
        <Titulo id="clases-titulo">Clases</Titulo>
        <p className="clases__bajada">{clases.bajada}</p>

        <div className="clases__lugares">
          {clases.lugares.map((lugar) => (
            <article key={lugar.titulo} className="clases__lugar">
              <h2 className="clases__lugar-titulo">{lugar.titulo}</h2>
              <p>{lugar.texto}</p>
            </article>
          ))}
        </div>

        {/* El programa de verano se va solo de la página cuando termina (ver programaVigente). */}
        {programaVigente() && (
          <article className="programa" aria-labelledby="programa-titulo">
            <figure className="programa__foto">
              <img src={img(programa.foto.archivo)} width="900" height="900" loading="lazy" alt={programa.foto.alt} />
              <figcaption>{programa.foto.pie}</figcaption>
            </figure>
            <div className="programa__texto">
              <p className="etiqueta">{programa.antetitulo}</p>
              <h2 id="programa-titulo" className="subtitulo">
                {programa.titulo}
              </h2>
              <ul className="programa__datos">
                <li>{programa.cuando}</li>
                <li>{programa.donde}</li>
                <li>{programa.con}</li>
              </ul>
              <p className="programa__bajada">{programa.texto}</p>
              <h3 className="programa__ejes-titulo">Se trabaja</h3>
              <ul className="programa__ejes">
                {programa.ejes.map((eje) => (
                  <li key={eje}>{eje}</li>
                ))}
              </ul>
              <p className="programa__cupos">{programa.cupos}</p>
              <div className="programa__acciones">
                <a className="boton boton--lleno" href={instagram.url} target="_blank" rel="noreferrer">
                  Escribile a Flavio
                </a>
                {programa.enlaces.map((cuenta) => (
                  <a key={cuenta.url} className="boton" href={cuenta.url} target="_blank" rel="noreferrer">
                    {cuenta.usuario}
                  </a>
                ))}
              </div>
            </div>
          </article>
        )}

        <section className="clases__antes" aria-labelledby="clases-antes">
          <h2 id="clases-antes" className="etiqueta">
            Clínicas y workshops
          </h2>
          <ul>
            {clases.antecedentes.map(({ cuando, texto }) => (
              <li key={texto}>
                <span className="clases__cuando">{cuando}</span>
                <span>{texto}</span>
              </li>
            ))}
          </ul>
        </section>

        <a className="boton boton--lleno clases__consulta" href={instagram.url} target="_blank" rel="noreferrer">
          Consultá por clases en Instagram
        </a>
      </div>
    </section>
  );
}
