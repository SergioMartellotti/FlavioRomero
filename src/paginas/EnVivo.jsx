import Titulo from '../componentes/Titulo.jsx';
import Texto from '../componentes/Texto.jsx';
import FilaFecha from '../componentes/FilaFecha.jsx';
import { escenarios, pasadas, proximas } from '../datos/escenarios.js';
import { clases, programaVigente } from '../datos/clases.js';
import { redes } from '../datos/perfil.js';
import { img } from '../recursos.js';
import { enlace } from '../ruta.js';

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
  const siguientes = proximas();
  const anteriores = pasadas();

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
            {escenarios.aviso}{' '}
            <a href={instagram.url} target="_blank" rel="noreferrer">
              {instagram.usuario}
            </a>
          </p>

          {siguientes.length > 0 && (
            <section className="escenarios__bloque" aria-labelledby="envivo-proximas">
              <h2 id="envivo-proximas" className="subtitulo">
                Próximas
              </h2>
              <ul className="agenda">
                {siguientes.map((fecha) => (
                  <FilaFecha key={fecha.fecha + fecha.lugar} fecha={fecha} />
                ))}
              </ul>
            </section>
          )}

          {programaVigente() && (
            <p className="escenarios__clases">
              {clases.programa.aviso}{' '}
              <a className="enlace" href={enlace('clases')}>
                Ver las clases<span aria-hidden="true"> →</span>
              </a>
            </p>
          )}

          <section className="escenarios__bloque" aria-labelledby="envivo-pasadas">
            <h2 id="envivo-pasadas" className="subtitulo">
              {siguientes.length > 0 ? 'Pasadas' : 'Las últimas'}
            </h2>
            <ul className="agenda">
              {anteriores.map((fecha) => (
                <FilaFecha key={fecha.fecha + fecha.lugar} fecha={fecha} />
              ))}
            </ul>
          </section>

          <section className="escenarios__bloque" aria-labelledby="envivo-antes">
            <h2 id="envivo-antes" className="subtitulo">
              Antes
            </h2>
            <ol className="linea" role="list">
              {porAnio(escenarios.antes).map(({ anio, fechas }) => (
                <li key={anio} className="linea__anio">
                  <h3 className="linea__numero">{anio}</h3>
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
          </section>
        </div>
      </div>
    </section>
  );
}
