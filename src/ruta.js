import { useEffect, useState } from 'react';

// Las páginas van después de «#/» (#/bio, #/discos/colaboraciones): GitHub Pages sirve siempre
// el mismo index.html y no hace falta configurar nada. La segunda parte, si está, es un ancla.
const leer = () => {
  const [pagina = '', ancla = ''] = window.location.hash.replace(/^#\/?/, '').split('/');
  return { pagina, ancla };
};

export const enlace = (pagina = '', ancla = '') => (ancla ? `#/${pagina}/${ancla}` : `#/${pagina}`);

export function useRuta() {
  const [ruta, setRuta] = useState(leer);

  useEffect(() => {
    const alCambiar = () => setRuta(leer());
    window.addEventListener('hashchange', alCambiar);
    return () => window.removeEventListener('hashchange', alCambiar);
  }, []);

  return ruta;
}
