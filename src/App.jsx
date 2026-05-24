import { useState } from 'react';
import Header from './components/Header.jsx';
import CodeInput from './components/CodeInput.jsx';
import ModeSelector from './components/ModeSelector.jsx';
import ResultPanel from './components/ResultPanel.jsx';
import { analyzeCode } from './services/geminiService.js';

const languages = [
  'JavaScript',
  'Python',
  'Java',
  'C++',
  'C#',
  'SQL',
  'HTML',
  'CSS',
  'Swift',
  'Otro'
];

const modes = [
  'Detectar errores',
  'Corregir código',
  'Explicar código',
  'Mejorar código',
  'Modo profesor',
  'Generar quiz'
];

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [mode, setMode] = useState('Detectar errores');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError('Primero pega un fragmento de código.');
      setResult('');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await analyzeCode({ code, language, mode });
      setResult(response);
    } catch (apiError) {
      setError(apiError.message || 'No se pudo conectar con la API de Gemini.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setResult('');
    setError('');
  };

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="input-column">
          <Header />

          <div className="control-grid" aria-label="Configuración del análisis">
            <label className="field-group">
              <span>Lenguaje</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <ModeSelector modes={modes} mode={mode} onModeChange={setMode} />
          </div>

          <CodeInput code={code} onCodeChange={setCode} language={language} />

          <div className="action-row">
            <button className="primary-button" type="button" onClick={handleAnalyze} disabled={loading}>
              {loading ? 'Analizando...' : 'Analizar código'}
            </button>
            <button className="secondary-button" type="button" onClick={handleClear}>
              Limpiar
            </button>
          </div>
        </div>

        <ResultPanel result={result} loading={loading} error={error} />
      </section>
    </main>
  );
}

export default App;
