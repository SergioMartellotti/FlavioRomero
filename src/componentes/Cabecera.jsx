import { useEffect, useRef, useState } from 'react';
import Efe from './Efe.jsx';
import { paginas } from '../recursos.js';
import { enlace } from '../ruta.js';

export default function Cabecera({ pagina }) {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const boton = useRef(null);

  useEffect(() => {
    const revisar = () => setDesplazado(window.scrollY > 24);
    revisar();
    window.addEventListener('scroll', revisar, { passive: true });
    return () => window.removeEventListener('scroll', revisar);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto);
    if (!abierto) return undefined;
    const alTeclear = (evento) => {
      if (evento.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  // Un link a la página en la que ya se está no cambia la dirección: en ese caso, solo vuelve arriba.
  const navegar = (destino) => () => {
    setAbierto(false);
    if (destino === pagina) window.scrollTo({ top: 0 });
  };

  // Transparente solo arriba de todo en el inicio, sobre la foto; en las demás páginas va sólida
  // (la del taller es naranja y el menú no se leería).
  const solida = desplazado || pagina !== '';
  const clases = ['cabecera', solida && 'cabecera--solida', abierto && 'cabecera--abierta'].filter(Boolean).join(' ');

  return (
    <header className={clases}>
      <div className="cabecera__fila contenedor">
        <a className="marca" href={enlace()} onClick={navegar('')} aria-current={pagina === '' ? 'page' : undefined}>
          <Efe className="marca__efe" />
          <span>Flavio Romero</span>
        </a>
        <button
          ref={boton}
          type="button"
          className="cabecera__boton"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((valor) => !valor)}
        >
          <span className="cabecera__icono" aria-hidden="true" />
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu-principal" className="menu" aria-label="Principal">
          <ul>
            {paginas.map(({ ruta, nombre }) => (
              <li key={ruta}>
                <a href={enlace(ruta)} aria-current={pagina === ruta ? 'page' : undefined} onClick={navegar(ruta)}>
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
