import { useEffect, useRef } from 'react';
import Cabecera from './componentes/Cabecera.jsx';
import Pie from './componentes/Pie.jsx';
import Botonera from './componentes/Botonera.jsx';
import Inicio from './paginas/Inicio.jsx';
import Bio from './paginas/Bio.jsx';
import Discos from './paginas/Discos.jsx';
import Videos from './paginas/Videos.jsx';
import EnVivo from './paginas/EnVivo.jsx';
import Clases from './paginas/Clases.jsx';
import Taller from './paginas/Taller.jsx';
import Contacto from './paginas/Contacto.jsx';
import NoEncontrada from './paginas/NoEncontrada.jsx';
import { botoneraVisible } from './datos/diseno.js';
import { paginas } from './recursos.js';
import { useRuta } from './ruta.js';

const PAGINAS = {
  '': Inicio,
  bio: Bio,
  discos: Discos,
  videos: Videos,
  'en-vivo': EnVivo,
  clases: Clases,
  taller: Taller,
  contacto: Contacto,
};

const TITULO_INICIO = 'Flavio Romero · Contrabajista y compositor de jazz';

const tituloDe = (pagina) => {
  if (pagina === '') return TITULO_INICIO;
  const datos = paginas.find(({ ruta }) => ruta === pagina);
  return `${datos ? datos.nombre : 'Página no encontrada'} · Flavio Romero`;
};

// Los títulos entran «desenfocándose», como el trazo movido de las tapas de Paisajes y Lienzo.
// Se vuelve a armar en cada página, porque cada una trae sus propios títulos.
function useRevelar(pagina) {
  useEffect(() => {
    const elementos = document.querySelectorAll('.revelar:not(.visible)');
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('visible'));
      return undefined;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [pagina]);
}

// Al cambiar de página: título nuevo, arriba de todo (o al ancla) y el foco en el contenido.
// En la primera carga no se mueve el foco, salvo que la dirección traiga un ancla.
function useCambioDePagina({ pagina, ancla }, contenido) {
  // La última dirección atendida: en desarrollo React corre el efecto dos veces al montar,
  // y con una simple marca de «primera vez» la segunda pasada movía el foco al recargar.
  const anterior = useRef(null);

  useEffect(() => {
    document.title = tituloDe(pagina);
    const direccion = `${pagina}/${ancla}`;
    if (anterior.current === direccion) return;
    const esPrimera = anterior.current === null;
    anterior.current = direccion;
    const destino = ancla ? document.getElementById(ancla) : null;
    if (esPrimera && !destino) return;

    if (destino) {
      destino.scrollIntoView({ behavior: 'instant', block: 'start' });
      destino.focus({ preventScroll: true });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Si el cambio vino de la botonera de diseño, el foco se queda ahí para seguir probando.
    if (!document.activeElement?.closest('.botonera')) contenido.current?.focus({ preventScroll: true });
  }, [pagina, ancla, contenido]);
}

export default function App() {
  const ruta = useRuta();
  const contenido = useRef(null);
  const Pagina = PAGINAS[ruta.pagina] ?? NoEncontrada;

  useRevelar(ruta.pagina);
  useCambioDePagina(ruta, contenido);

  // El salto no usa el link «#contenido»: cambiaría la dirección y, con las rutas de «#/», la página.
  const irAlContenido = (evento) => {
    evento.preventDefault();
    contenido.current?.focus();
  };

  return (
    <>
      <a className="saltar" href="#contenido" onClick={irAlContenido}>
        Ir al contenido
      </a>
      <Cabecera pagina={ruta.pagina} />
      <main id="contenido" ref={contenido} tabIndex={-1}>
        <Pagina key={ruta.pagina} />
      </main>
      <Pie />
      {botoneraVisible && <Botonera pagina={ruta.pagina} />}
    </>
  );
}
