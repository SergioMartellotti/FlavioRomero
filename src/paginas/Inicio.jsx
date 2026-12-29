import { useState } from 'react';
import Portada from '../componentes/Portada.jsx';
import Disco from '../componentes/Disco.jsx';
import FichaDisco from '../componentes/FichaDisco.jsx';
import VideoYoutube from '../componentes/VideoYoutube.jsx';
import FilaFecha from '../componentes/FilaFecha.jsx';
import Texto from '../componentes/Texto.jsx';
import { discos } from '../datos/discos.js';
import { enInicio, videoDestacado, videos } from '../datos/videos.js';
import { pasadas, proximas } from '../datos/escenarios.js';
import { clases, programaVigente } from '../datos/clases.js';
import { taller } from '../datos/taller.js';
import { bio, contacto, redes } from '../datos/perfil.js';
import { img } from '../recursos.js';
import { enlace } from '../ruta.js';

const ultimo = discos[0];
const instagram = redes.find((red) => red.nombre === 'Instagram');
const dosVideos = enInicio.map((id) => videos.find((video) => video.id === id));
const fotoBio = bio.fotos.find((foto) => foto.inicio);
const fotoTaller = taller.trabajos.find((trabajo) => trabajo.inicio);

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

// Un poco de cada página, en el orden en que alguien conoce a un músico: quién es, qué grabó, cómo suena,
// dónde toca, qué enseña y su taller. En el celular cada bloque muestra menos (ver «Inicio» en styles.css).
export default function Inicio() {
  const [fichaAbierta, setFichaAbierta] = useState(false);
  const siguientes = proximas();
  const fechas = siguientes.length > 0 ? siguientes : pasadas();

  return (
    <>
      <Portada />

      <section className="seccion inicio-bio" aria-labelledby="inicio-bio">
        <div className="contenedor">
          <Cabeza id="inicio-bio" titulo="Bio" texto="La bio completa" destino={enlace('bio')} />
          <div className="inicio-bio__fila">
            <figure className="inicio-bio__foto">
              <div className="duotono">
                <img src={img(fotoBio.archivo)} width="720" height="720" loading="lazy" alt={fotoBio.alt} />
              </div>
            </figure>
            <div className="inicio-bio__texto">
              <Texto como="p" className="inicio-bio__resumen">
                {bio.corta}
              </Texto>
              <a className="boton" href={enlace('bio')}>
                Leé la bio completa
              </a>
            </div>
          </div>
        </div>
      </section>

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
          <Cabeza id="inicio-video" titulo="En video" texto="Todos los videos" destino={enlace('videos')} />
          <VideoYoutube {...videoDestacado} lado nivel="h3" />
          <ul className="inicio-video__fila">
            {dosVideos.map((video) => (
              <li key={video.id}>
                <VideoYoutube {...video} nivel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion inicio-fechas" aria-labelledby="inicio-fechas">
        <div className="contenedor">
          <Cabeza
            id="inicio-fechas"
            titulo={siguientes.length > 0 ? 'Próximas fechas' : 'Últimas fechas'}
            texto="Todas las fechas"
            destino={enlace('en-vivo')}
          />
          <ul className="agenda agenda--inicio">
            {fechas.slice(0, 3).map((fecha) => (
              <FilaFecha key={fecha.fecha + fecha.lugar} fecha={fecha} />
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion inicio-clases" aria-labelledby="inicio-clases">
        <div className="contenedor">
          <Cabeza id="inicio-clases" titulo="Clases" texto="Más sobre las clases" destino={enlace('clases')} />
          <div className="inicio-clases__fila">
            <p className="inicio-clases__texto">{clases.bajada}</p>
            {programaVigente() && (
              <a className="inicio-clases__programa" href={enlace('clases')}>
                <span className="etiqueta">{clases.programa.antetitulo}</span>
                <span className="inicio-clases__titulo">{clases.programa.titulo}</span>
                <span className="inicio-clases__datos">{clases.programa.corto}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="inicio-taller" aria-labelledby="inicio-taller">
        <div className="contenedor inicio-taller__fila">
          <figure className="inicio-taller__foto">
            <img src={img(fotoTaller.archivo)} width="900" height="1200" loading="lazy" alt={fotoTaller.alt} />
          </figure>
          <div className="inicio-taller__texto">
            <p className="etiqueta">Taller</p>
            <h2 id="inicio-taller" className="inicio-taller__titulo">
              {taller.nombre}
            </h2>
            <p className="inicio-taller__resumen">{taller.resumen}</p>
            <ul className="taller__trabajos">
              {taller.servicios.map((servicio) => (
                <li key={servicio}>{servicio}</li>
              ))}
            </ul>
            <div className="inicio-taller__acciones">
              <a className="boton boton--crema" href={enlace('taller')}>
                Conocé el taller
              </a>
              <a className="enlace" href={taller.instagram.url} target="_blank" rel="noreferrer">
                {taller.instagram.usuario}
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>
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
