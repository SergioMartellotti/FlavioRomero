import { useEffect, useRef, useState } from 'react';
import { CLAVE_DISENO, grupos, predeterminado } from '../datos/diseno.js';

// Lo guardado puede ser de una versión vieja de la botonera: si una opción ya no existe, vale la base.
const leerGuardado = () => {
  let guardado = {};
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE_DISENO)) ?? {};
  } catch {
    // Sin almacenamiento, o con algo roto adentro: se arranca de la base.
  }
  return Object.fromEntries(
    grupos.map(({ clave, opciones }) => {
      const valido = opciones.some(({ valor }) => valor === guardado[clave]);
      return [clave, valido ? guardado[clave] : predeterminado[clave]];
    }),
  );
};

const guardar = (eleccion) => {
  try {
    localStorage.setItem(CLAVE_DISENO, JSON.stringify(eleccion));
  } catch {
    // Si no se puede guardar, la elección dura hasta recargar.
  }
};

function Muestra({ colores }) {
  return (
    <span className="botonera__muestra" aria-hidden="true">
      {colores.map((color) => (
        <span key={color} style={{ background: color }} />
      ))}
    </span>
  );
}

// Panel flotante para probar letras, colores y forma de portada. Escribe atributos en <html>
// (data-letras, data-colores, data-portada) y el CSS hace el resto.
export default function Botonera({ pagina }) {
  const [abierta, setAbierta] = useState(false);
  const [eleccion, setEleccion] = useState(leerGuardado);
  const caja = useRef(null);
  const boton = useRef(null);

  useEffect(() => {
    const raiz = document.documentElement;
    grupos.forEach(({ clave }) => {
      raiz.dataset[clave] = eleccion[clave];
    });
    // La barra del navegador en el celular toma el color de fondo de la paleta.
    const fondo = getComputedStyle(raiz).getPropertyValue('--tinta').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', fondo);
  }, [eleccion]);

  useEffect(() => {
    if (!abierta) return undefined;
    const cerrar = () => setAbierta(false);
    const alTeclear = (evento) => {
      if (evento.key !== 'Escape') return;
      cerrar();
      boton.current?.focus();
    };
    const alTocarAfuera = (evento) => {
      if (!caja.current?.contains(evento.target)) cerrar();
    };
    document.addEventListener('keydown', alTeclear);
    document.addEventListener('pointerdown', alTocarAfuera);
    return () => {
      document.removeEventListener('keydown', alTeclear);
      document.removeEventListener('pointerdown', alTocarAfuera);
    };
  }, [abierta]);

  const elegir = (clave, valor) => {
    const nueva = { ...eleccion, [clave]: valor };
    setEleccion(nueva);
    guardar(nueva);
    // La portada solo se ve en el inicio: si se la cambia desde otra página, se va al inicio a verla.
    if (clave !== 'portada') return;
    if (pagina === '') window.scrollTo({ top: 0 });
    else window.location.hash = '#/';
  };

  const restablecer = () => {
    setEleccion({ ...predeterminado });
    try {
      localStorage.removeItem(CLAVE_DISENO);
    } catch {
      // Nada guardado que borrar.
    }
  };

  return (
    <div ref={caja} className="botonera">
      <button
        ref={boton}
        type="button"
        className="botonera__boton"
        aria-expanded={abierta}
        aria-controls="botonera-panel"
        onClick={() => setAbierta((valor) => !valor)}
      >
        <span className="botonera__icono" aria-hidden="true" />
        Diseño
      </button>

      <div id="botonera-panel" className="botonera__panel" hidden={!abierta}>
        {grupos.map(({ clave, nombre, opciones }) => (
          <fieldset key={clave} className="botonera__grupo">
            <legend>{nombre}</legend>
            <div className="botonera__opciones">
              {opciones.map((opcion) => (
                <button
                  key={opcion.valor}
                  type="button"
                  className="botonera__opcion"
                  aria-pressed={eleccion[clave] === opcion.valor}
                  style={opcion.familia ? { fontFamily: opcion.familia } : undefined}
                  onClick={() => elegir(clave, opcion.valor)}
                >
                  {opcion.muestra && <Muestra colores={opcion.muestra} />}
                  {opcion.nombre}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="botonera__pie">
          <p>Queda guardado en este navegador.</p>
          <button type="button" className="botonera__restablecer" onClick={restablecer}>
            Restablecer
          </button>
        </div>
      </div>
    </div>
  );
}
