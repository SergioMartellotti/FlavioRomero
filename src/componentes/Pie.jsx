import Efe from './Efe.jsx';
import { perfil } from '../datos/perfil.js';

export default function Pie() {
  // Con rutas de «#/», un link a «#inicio» cambiaría de página: vuelve arriba a mano y deja el foco en el contenido.
  const volverArriba = () => {
    window.scrollTo({ top: 0 });
    document.getElementById('contenido')?.focus({ preventScroll: true });
  };

  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <Efe className="pie__efe" />
        <p>© {new Date().getFullYear()} Flavio Romero</p>
        <p>{perfil.creditos}</p>
        <button type="button" className="pie__arriba" onClick={volverArriba}>
          Volver arriba<span aria-hidden="true"> ↑</span>
        </button>
      </div>
    </footer>
  );
}
