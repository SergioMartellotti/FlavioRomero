import { useState } from 'react';
import Portada from '../componentes/Portada.jsx';
import Disco from '../componentes/Disco.jsx';
import FichaDisco from '../componentes/FichaDisco.jsx';
import VideoYoutube from '../componentes/VideoYoutube.jsx';
import { discos } from '../datos/discos.js';
import { videoDestacado } from '../datos/videos.js';
import { contacto, redes } from '../datos/perfil.js';
import { enlace } from '../ruta.js';

const ultimo = discos[0];
const instagram = redes.find((red) => red.nombre === 'Instagram');

// Encabezado chico de cada bloque del inicio, con el link a la página que tiene todo.
function Cabeza({ id, titulo, texto, destino }) {
  return (
    <div className="bloque__cabeza">
      <h2 id={id} className="etiqueta">
        {titulo}
      </h2>
      <a className="enlace" href={destino}>
        {texto}
        <span aria-hidden="true"> →</span>
      </a>
    </div>
  );
}

// El inicio muestra poco: la portada, el último disco, un video y cómo escribirle. El resto está en cada página.
export default function Inicio() {
  const [fichaAbierta, setFichaAbierta] = useState(false);

  return (
    <>
      <Portada />

      <section className="seccion inicio-disco" aria-labelledby="inicio-disco">
        <div className="contenedor">
          <Cabeza id="inicio-disco" titulo="Último disco" texto="Todos los discos" destino={enlace('discos')} />
          <div className="disco disco--ultimo">
            <Disco disco={ultimo} nivel="h3" onAbrir={() => setFichaAbierta(true)} />
          </div>
        </div>
        {fichaAbierta && <FichaDisco disco={ultimo} onCerrar={() => setFichaAbierta(false)} />}
      </section>

      <section className="seccion inicio-video" aria-labelledby="inicio-video">
        <div className="contenedor">
          <Cabeza id="inicio-video" titulo="En video" texto="Más videos" destino={enlace('videos')} />
          <VideoYoutube {...videoDestacado} grande nivel="h3" />
        </div>
      </section>

      <section className="franja" aria-labelledby="inicio-contacto">
        <div className="contenedor franja__fila">
          <h2 id="inicio-contacto" className="franja__texto revelar">
            <span className="estela" aria-hidden="true" />
            {contacto.franja}
          </h2>
          <a className="boton boton--lleno" href={instagram.url} target="_blank" rel="noreferrer">
            Escribile por Instagram
          </a>
        </div>
      </section>
    </>
  );
}
