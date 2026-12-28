import { useEffect, useRef, useState } from 'react';
import { img } from '../recursos.js';

// Muestra solo la miniatura: el video de YouTube (sin cookies) se carga recién al tocarlo.
export default function VideoYoutube({ id, titulo, detalle, nota, grande = false, nivel: Encabezado = 'h2' }) {
  const [activo, setActivo] = useState(false);
  const marco = useRef(null);

  useEffect(() => {
    // El botón desaparece al reproducir: el foco pasa al video para no perderse.
    if (activo) marco.current?.focus();
  }, [activo]);

  return (
    <article className={grande ? 'video video--grande' : 'video'}>
      <div className="video__marco">
        {activo ? (
          <iframe
            ref={marco}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video__boton" onClick={() => setActivo(true)}>
            <img src={img(`videos/${id}.webp`)} width="640" height="360" loading="lazy" alt="" />
            <span className="video__play">
              <svg viewBox="0 0 12 14" aria-hidden="true" focusable="false">
                <path d="M0 0l12 7-12 7z" fill="currentColor" />
              </svg>
              Ver video<span className="oculto">: {titulo}</span>
            </span>
          </button>
        )}
      </div>
      <Encabezado className="video__titulo">{titulo}</Encabezado>
      <p className="video__detalle">{detalle}</p>
      {nota && <p className="video__nota">{nota}</p>}
    </article>
  );
}
