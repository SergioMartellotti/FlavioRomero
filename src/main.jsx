import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Las tres familias de la botonera de diseño. El navegador baja solo la que se usa.
import '@fontsource-variable/eb-garamond';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/bodoni-moda/standard.css';
import '@fontsource-variable/bodoni-moda/standard-italic.css';
import '@fontsource-variable/jost';
import '@fontsource-variable/jost/wght-italic.css';
import './styles.css';
import App from './App.jsx';
import { botoneraVisible, CLAVE_DISENO, grupos } from './datos/diseno.js';

// Sin botonera vale el diseño base: se borra lo que haya quedado guardado de las pruebas.
if (!botoneraVisible) {
  try {
    localStorage.removeItem(CLAVE_DISENO);
  } catch {
    // Sin acceso al almacenamiento no hay nada guardado que borrar.
  }
  grupos.forEach(({ clave }) => delete document.documentElement.dataset[clave]);
}

createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
