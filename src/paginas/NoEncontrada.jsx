import Titulo from '../componentes/Titulo.jsx';
import { enlace } from '../ruta.js';

export default function NoEncontrada() {
  return (
    <section className="seccion no-encontrada" aria-labelledby="no-encontrada-titulo">
      <div className="contenedor">
        <Titulo id="no-encontrada-titulo">Esta página no existe</Titulo>
        <p className="no-encontrada__texto">Puede que el link esté mal escrito o que la página se haya mudado.</p>
        <a className="boton" href={enlace()}>
          Ir al inicio
        </a>
      </div>
    </section>
  );
}
