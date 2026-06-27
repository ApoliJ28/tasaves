import { useState, useEffect } from 'react';
import { obtenerTasasActuales } from '../api/fastForexService';

const MONEDAS = ['USD', 'EUR', 'VES', 'COP', 'BRL', 'MXN', 'ARS', 'GBP'];

export default function Converter({ baseCurrency, setBaseCurrency, targetCurrency, setTargetCurrency }) {
  const [amount, setAmount] = useState(1);
  const [rate, setRate] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setIsTyping(true);
    const delayTimer = setTimeout(async () => {
      try {
        const data = await obtenerTasasActuales(baseCurrency, targetCurrency);
        if (data?.results?.[targetCurrency]) {
          setRate(data.results[targetCurrency]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsTyping(false);
      }
    }, 500);
    return () => clearTimeout(delayTimer);
  }, [amount, baseCurrency, targetCurrency]);

  const result = rate ? (amount * rate) : 0;

  return (
    <div className="trading-card" style={{ textAlign: 'center', marginBottom: '20px' }}>
      <h3 style={{ color: 'var(--text-muted)', marginTop: 0, textTransform: 'uppercase', fontSize: '0.9rem' }}>Conversión en Vivo</h3>
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
        <input 
          type="number" value={amount} onChange={(e) => setAmount(e.target.value)} min="0"
          className="trading-input" style={{ width: '150px' }}
        />
        <select value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)} className="trading-select">
          {MONEDAS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <span style={{ fontWeight: 'bold', color: 'var(--text-muted)' }}>▶</span>
        <select value={targetCurrency} onChange={(e) => setTargetCurrency(e.target.value)} className="trading-select">
          {MONEDAS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div style={{ marginTop: '30px', minHeight: '80px' }}>
        {isTyping ? (
          <h2 style={{ color: 'var(--accent-green)' }}>Calculando...</h2>
        ) : (
          <h1 className="trading-number" style={{ color: 'var(--accent-green)', fontSize: '2.5rem', margin: '10px 0' }}>
            {result.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
          </h1>
        )}
        {rate && !isTyping && (
          <p className="trading-number" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            1 {baseCurrency} = {rate.toLocaleString('es-VE', { minimumFractionDigits: 4 })} {targetCurrency}
          </p>
        )}
      </div>
    </div>
  );
}