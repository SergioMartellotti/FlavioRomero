import Titulo from '../componentes/Titulo.jsx';
import Texto from '../componentes/Texto.jsx';
import { escenarios } from '../datos/escenarios.js';
import { redes } from '../datos/perfil.js';
import { img } from '../recursos.js';

const instagram = redes.find((red) => red.nombre === 'Instagram');

// Junta las fechas del mismo año bajo un solo número, como en una lista de giras.
const porAnio = (fechas) =>
  fechas.reduce((grupos, fecha) => {
    const ultimo = grupos.at(-1);
    if (ultimo && ultimo.anio === fecha.anio) ultimo.fechas.push(fecha);
    else grupos.push({ anio: fecha.anio, fechas: [fecha] });
    return grupos;
  }, []);

export default function EnVivo() {
  return (
    <section className="seccion escenarios" aria-labelledby="envivo-titulo">
      <div className="contenedor escenarios__grilla">
        <figure className="escenarios__imagen">
          <img
            src={img('lienzo-voluta.webp')}
            width="1000"
            height="750"
            alt="La voluta y las cuerdas de un contrabajo en una foto movida, de la tapa de «Lienzo»"
          />
        </figure>

        <div>
          <Titulo id="envivo-titulo">En vivo</Titulo>
          {/* Lo primero que busca alguien acá son las fechas que vienen: por eso el aviso va arriba. */}
          <p className="escenarios__agenda">
            {escenarios.agenda}{' '}
            <a href={instagram.url} target="_blank" rel="noreferrer">
              {instagram.usuario}
            </a>
          </p>
          <ol className="linea" role="list">
            {porAnio(escenarios.fechas).map(({ anio, fechas }) => (
              <li key={anio} className="linea__anio">
                <h2 className="linea__numero">{anio}</h2>
                <ul>
                  {fechas.map((fecha) => (
                    <li key={fecha.lugar}>
                      <p className="linea__lugar">{fecha.lugar}</p>
                      {fecha.ciudad && <p className="linea__ciudad">{fecha.ciudad}</p>}
                      <Texto como="p" className="linea__detalle">
                        {fecha.detalle}
                      </Texto>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
