import "./Results.css";

function Results({ results }) {
  return (
    <div className="results">
      {results === 0 ? (
        <p>Nenhum item encontrado.</p>
      ) : (
        <p>Foram encontrados {results} resultados:</p>
      )}
    </div>
  );
}

export default Results;
