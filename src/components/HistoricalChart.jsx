import { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { obtenerHistorico } from '../api/fastForexService';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

export default function HistoricalChart({ baseCurrency, targetCurrency, isDarkMode }) {
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const history = await obtenerHistorico(baseCurrency, targetCurrency);
        if (isMounted) setChartData(history);
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    // Debounce de 500ms para evitar múltiples peticiones simultáneas
    // especialmente útil por el React Strict Mode en desarrollo
    const timer = setTimeout(() => {
      if (baseCurrency && targetCurrency) {
        fetchHistory();
      }
    }, 500);

    return () => { 
      isMounted = false; 
      clearTimeout(timer); // Limpiamos el timer si el componente se desmonta rápido
    };
  }, [baseCurrency, targetCurrency]);

  const textColor = isDarkMode ? '#e2e8f0' : '#0f172a';
  const gridColor = isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const accentGreen = isDarkMode ? '#00ff9d' : '#10b981';

  const data = {
    labels: chartData.map(item => new Date(item.date).toLocaleDateString('es-VE', { day: '2-digit', month: 'short' })),
    datasets: [{
      label: `Tasa ${baseCurrency}/${targetCurrency}`,
      data: chartData.map(item => item.rate),
      borderColor: accentGreen,
      backgroundColor: isDarkMode ? 'rgba(0, 255, 157, 0.1)' : 'rgba(16, 185, 129, 0.1)',
      borderWidth: 2,
      pointRadius: 0, // Ocultar los puntos al estilo TradingView (aparecen en hover)
      pointHoverRadius: 6,
      tension: 0.1, // Línea más recta y técnica
      fill: true,
    }],
  };

  const options = {
    responsive: true, maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      // Actualizado a 7 Días
      title: { display: true, text: `Evolución 7 Días (${baseCurrency} a ${targetCurrency})`, color: textColor, font: { size: 14 } }
    },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: textColor, maxTicksLimit: 7 } }, // maxTicksLimit a 7
      y: { grid: { color: gridColor }, ticks: { color: textColor } }
    }
  };

  return (
    <div className="trading-card">
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>Cargando datos del mercado...</div>
      ) : chartData.length > 0 ? (
        <div style={{ height: '350px', width: '100%' }}>
          <Line data={data} options={options} />
        </div>
      ) : null}
    </div>
  );
}