import Titulo from '../componentes/Titulo.jsx';
import { contacto, redes } from '../datos/perfil.js';
import { enlace } from '../ruta.js';

const instagram = redes.find((red) => red.nombre === 'Instagram');

export default function Contacto() {
  return (
    <section className="seccion contacto" aria-labelledby="contacto-titulo">
      <div className="contenedor contacto__grilla">
        <div className="contacto__principal">
          <Titulo id="contacto-titulo">Contacto</Titulo>
          <p className="contacto__texto">{contacto.texto}</p>
          <div className="contacto__acciones">
            <a className="boton boton--lleno" href={instagram.url} target="_blank" rel="noreferrer">
              Escribile por Instagram
            </a>
            {contacto.correo && (
              <a className="boton" href={`mailto:${contacto.correo}`}>
                {contacto.correo}
              </a>
            )}
          </div>
        </div>

        <aside className="contacto__clases" aria-labelledby="clases-titulo">
          <h2 id="clases-titulo" className="contacto__clases-titulo">
            {contacto.clases.titulo}
          </h2>
          <p>{contacto.clases.texto}</p>
          <a className="enlace" href={enlace('clases')}>
            Ver las clases<span aria-hidden="true"> →</span>
          </a>
        </aside>

        <ul className="redes">
          {redes.map((red) => (
            <li key={red.nombre}>
              <a href={red.url} target="_blank" rel="noreferrer">
                <span className="redes__nombre">{red.nombre}</span>
                <span className="redes__usuario">{red.usuario}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
