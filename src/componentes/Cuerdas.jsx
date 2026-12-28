import { useEffect, useRef } from 'react';

// Las cuatro cuerdas del contrabajo (Mi, La, Re, Sol), de la más gruesa a la más fina.
// En reposo se mecen apenas, cada una a su ritmo. Al cruzarlas con el puntero, o al tocarlas
// en el celular, vibran y se apagan de a poco hasta volver al vaivén.
const CUERDAS = [
  { x: 24, grosor: 2.4, frecuencia: 4.6, vaiven: 0.29, fase: 0 },
  { x: 48, grosor: 1.9, frecuencia: 5.6, vaiven: 0.37, fase: 1.9 },
  { x: 72, grosor: 1.5, frecuencia: 6.8, vaiven: 0.44, fase: 3.6 },
  { x: 96, grosor: 1.15, frecuencia: 8.1, vaiven: 0.53, fase: 5.2 },
];
const ANCHO = 120;
const ALTO = 100;
const AMORTIGUACION = 2.4;
const AMPLITUD_MAXIMA = 13;
// Unidades del dibujo (120 de ancho): un par de píxeles en la portada, lo justo para que se vea vivo.
const AMPLITUD_REPOSO = 1.7;

const redondear = (valor) => Math.round(valor * 100) / 100;

const trazo = (x, desvio, altura) => {
  // Con el punto de control en 2·pico − alto/2, la curva pasa justo por la altura del toque.
  const control = 2 * altura * ALTO - ALTO / 2;
  return `M${x} 0Q${redondear(x + 2 * desvio)} ${redondear(control)} ${x} ${ALTO}`;
};

// El vaivén mezcla una onda lenta con otra más lenta que le cambia la fuerza y el punto más abierto:
// así las cuatro nunca se mueven juntas ni repiten el mismo dibujo.
const reposo = (cuerda, segundos) => {
  const fuerza = 0.6 + 0.4 * Math.sin(2 * Math.PI * 0.07 * segundos + cuerda.fase * 1.7);
  return {
    desvio: AMPLITUD_REPOSO * fuerza * Math.sin(2 * Math.PI * cuerda.vaiven * segundos + cuerda.fase),
    altura: 0.5 + 0.1 * Math.sin(2 * Math.PI * 0.045 * segundos + cuerda.fase),
  };
};

export default function Cuerdas({ className = '' }) {
  const zona = useRef(null);
  const trazos = useRef([]);

  useEffect(() => {
    // Con movimiento reducido quedan quietas y no responden al puntero.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const elemento = zona.current;
    const estados = CUERDAS.map(() => ({ amplitud: 0, altura: 0.5, inicio: 0 }));
    let cuadro = 0;
    let anterior = null;

    const dibujar = (ahora) => {
      const segundos = ahora / 1000;
      estados.forEach((estado, i) => {
        const cuerda = CUERDAS[i];
        const quieta = reposo(cuerda, segundos);
        const t = (ahora - estado.inicio) / 1000;
        const envolvente = estado.amplitud * Math.exp(-t * AMORTIGUACION);
        let pulso = 0;
        if (Math.abs(envolvente) < 0.12) estado.amplitud = 0;
        else pulso = envolvente * Math.cos(2 * Math.PI * cuerda.frecuencia * t);
        // Mientras suena manda la altura del toque; a medida que se apaga, vuelve la del vaivén.
        const peso = Math.min(1, Math.abs(envolvente) / 3);
        const altura = quieta.altura + (estado.altura - quieta.altura) * peso;
        trazos.current[i]?.setAttribute('d', trazo(cuerda.x, quieta.desvio + pulso, altura));
      });
      cuadro = requestAnimationFrame(dibujar);
    };

    // Solo se anima mientras se ve: fuera de pantalla no gasta nada.
    const arrancar = () => {
      if (!cuadro) cuadro = requestAnimationFrame(dibujar);
    };
    const frenar = () => {
      cancelAnimationFrame(cuadro);
      cuadro = 0;
    };
    const vigia = new IntersectionObserver(([entrada]) => (entrada.isIntersecting ? arrancar() : frenar()));
    vigia.observe(elemento);

    const tocar = (i, altura, fuerza) => {
      const estado = estados[i];
      estado.amplitud = Math.max(-AMPLITUD_MAXIMA, Math.min(AMPLITUD_MAXIMA, fuerza));
      estado.altura = Math.min(0.9, Math.max(0.1, altura));
      estado.inicio = performance.now();
    };

    const posicion = (evento) => {
      const caja = elemento.getBoundingClientRect();
      return {
        x: ((evento.clientX - caja.left) / caja.width) * ANCHO,
        altura: (evento.clientY - caja.top) / caja.height,
      };
    };

    const mover = (evento) => {
      const { x, altura } = posicion(evento);
      if (anterior !== null && x !== anterior) {
        const desde = Math.min(anterior, x);
        const hasta = Math.max(anterior, x);
        const empuje = x - anterior;
        CUERDAS.forEach((cuerda, i) => {
          if (cuerda.x < desde || cuerda.x > hasta) return;
          tocar(i, altura, Math.sign(empuje) * Math.min(AMPLITUD_MAXIMA, 4 + Math.abs(empuje) * 0.7));
        });
      }
      anterior = x;
    };

    const apoyar = (evento) => {
      const { x, altura } = posicion(evento);
      const cercana = CUERDAS.reduce(
        (mejor, cuerda, i) => (Math.abs(cuerda.x - x) < Math.abs(CUERDAS[mejor].x - x) ? i : mejor),
        0,
      );
      if (Math.abs(CUERDAS[cercana].x - x) < 16) tocar(cercana, altura, 9);
      anterior = x;
    };

    const salir = () => {
      anterior = null;
    };

    // Un rasguido suave al cargar, de la Mi a la Sol, para que se note que se pueden tocar.
    const rasguidos = CUERDAS.map((_, i) => setTimeout(() => tocar(i, 0.55, 5), 1100 + i * 90));

    elemento.addEventListener('pointermove', mover);
    elemento.addEventListener('pointerdown', apoyar);
    elemento.addEventListener('pointerleave', salir);
    elemento.addEventListener('pointercancel', salir);
    return () => {
      rasguidos.forEach(clearTimeout);
      vigia.disconnect();
      frenar();
      elemento.removeEventListener('pointermove', mover);
      elemento.removeEventListener('pointerdown', apoyar);
      elemento.removeEventListener('pointerleave', salir);
      elemento.removeEventListener('pointercancel', salir);
    };
  }, []);

  return (
    <div ref={zona} className={`cuerdas ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} preserveAspectRatio="none" focusable="false">
        <defs>
          {/* Los colores salen de la paleta elegida (--cuerda y --cuerda-luz, en styles.css). */}
          <linearGradient id="cuerda-brillo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={ALTO}>
            <stop className="cuerdas__tono" offset="0" stopOpacity="0" />
            <stop className="cuerdas__tono" offset="0.22" stopOpacity="0.55" />
            <stop className="cuerdas__luz" offset="0.62" stopOpacity="0.8" />
            <stop className="cuerdas__tono" offset="1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {CUERDAS.map((cuerda, i) => (
          <path
            key={cuerda.x}
            ref={(nodo) => {
              trazos.current[i] = nodo;
            }}
            className="cuerdas__cuerda"
            d={trazo(cuerda.x, 0, 0.5)}
            fill="none"
            stroke="url(#cuerda-brillo)"
            strokeWidth={cuerda.grosor}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
