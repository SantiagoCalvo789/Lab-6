function ResultPanel({ result, loading, error }) {
  const content = loading
    ? 'Analizando código con IA...'
    : result || 'Pega tu código y selecciona un modo de análisis para comenzar.';

  return (
    <aside className="result-column" aria-live="polite">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Resultado</p>
          <h2>Análisis de la IA</h2>
        </div>
        <span className={loading ? 'status-dot loading' : 'status-dot'} />
      </div>

      {error ? (
        <div className="message error-message">{error}</div>
      ) : (
        <pre className={result ? 'message result-message' : 'message empty-message'}>{content}</pre>
      )}
    </aside>
  );
}

export default ResultPanel;
