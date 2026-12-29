import { useState } from 'react';
import Titulo from '../componentes/Titulo.jsx';
import Disco from '../componentes/Disco.jsx';
import FichaDisco from '../componentes/FichaDisco.jsx';
import { discos, colaboraciones } from '../datos/discos.js';
import { img } from '../recursos.js';

function Colaboraciones() {
  return (
    // El id es el ancla de «#/discos/colaboraciones», el link de la portada al disco más nuevo.
    <div id="colaboraciones" className="colaboraciones" tabIndex={-1}>
      <h2 className="subtitulo revelar">
        <span className="estela" aria-hidden="true" />
        Con otros músicos
      </h2>
      <ul className="colaboraciones__lista">
        {colaboraciones.map((disco) => (
          <li key={disco.titulo} className="colaboracion">
            <img src={img(disco.tapa)} width="480" height="480" loading="lazy" alt="" />
            <div>
              <p className="colaboracion__anio">{disco.anio}</p>
              <h3 className="colaboracion__titulo">
                <a href={disco.url} target="_blank" rel="noreferrer">
                  {disco.titulo}
                  <span className="oculto"> (en {disco.plataforma})</span>
                </a>
              </h3>
              <p className="colaboracion__con">{disco.con}</p>
              {disco.premio && <p className="colaboracion__premio">{disco.premio}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Discos() {
  const [abierto, setAbierto] = useState(null);

  return (
    <section className="seccion discos" aria-labelledby="discos-titulo">
      <div className="contenedor">
        <Titulo id="discos-titulo">Discos</Titulo>
        <ul className="discos__lista">
          {discos.map((disco, i) => (
            <li key={disco.id} className={i === 0 ? 'disco disco--ultimo' : 'disco'}>
              <Disco disco={disco} aviso={i === 0 ? 'Último disco' : null} onAbrir={() => setAbierto(disco)} />
            </li>
          ))}
        </ul>
        <Colaboraciones />
      </div>
      {abierto && <FichaDisco disco={abierto} onCerrar={() => setAbierto(null)} />}
    </section>
  );
}
