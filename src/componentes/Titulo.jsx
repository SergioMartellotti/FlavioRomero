// El título de cada página, como en las tapas de Paisajes y Lienzo: en cursiva, con la estela movida adelante.
export default function Titulo({ id, children }) {
  return (
    <div className="titulo revelar">
      <h1 className="titulo__texto" id={id}>
        <span className="estela" aria-hidden="true" />
        {children}
      </h1>
    </div>
  );
}
