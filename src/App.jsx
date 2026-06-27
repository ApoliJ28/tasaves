import { useState, useEffect } from 'react';
import Converter from './components/Converter';
import HistoricalChart from './components/HistoricalChart';
import './index.css';

function App() {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('VES');
  const [isDarkMode, setIsDarkMode] = useState(true); // Oscuro por defecto (Estilo trading)

  // Aplicar la clase al body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
          📈 <span style={{ fontWeight: 800, letterSpacing: '-1px' }}>TasaVES Terminal</span>
        </h1>
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            background: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-color)',
            padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold'
          }}
        >
          {isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
        </button>
      </header>
      
      <Converter 
        baseCurrency={baseCurrency} setBaseCurrency={setBaseCurrency}
        targetCurrency={targetCurrency} setTargetCurrency={setTargetCurrency}
      />
      <HistoricalChart baseCurrency={baseCurrency} targetCurrency={targetCurrency} isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;