// En los datos, los títulos de discos van entre asteriscos: *Umbral* se muestra en cursiva.
export default function Texto({ children, como: Etiqueta = 'span', ...resto }) {
  const partes = String(children).split('*');
  return (
    <Etiqueta {...resto}>
      {partes.map((parte, i) => (i % 2 === 1 ? <em key={i}>{parte}</em> : parte))}
    </Etiqueta>
  );
}
