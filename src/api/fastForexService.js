import axios from 'axios';

const API_KEY = import.meta.env.VITE_FASTFOREX_API_KEY;
const BASE_URL = 'https://api.fastforex.io';

const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY
  }
});

// Utilidad para crear una pausa (freno) artificial y no saturar la API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const obtenerTasasActuales = async (baseCurrency = 'VES', targets = 'USD,EUR') => {
  try {
    const response = await apiClient.get('/fetch-multi', {
      params: { from: baseCurrency, to: targets }
    });
    return response.data;
  } catch (error) {
    console.error("Error en obtenerTasasActuales:", error);
    throw error;
  }
};

export const obtenerHistorico = async (baseCurrency = 'USD', targetCurrency = 'VES') => {
  try {
    const historicalData = [];
    const today = new Date();

    // Limitado a 7 iteraciones (7 días)
    for (let i = 0; i < 7; i++) {
      const pastDate = new Date(today);
      pastDate.setDate(today.getDate() - i);
      
      const year = pastDate.getFullYear();
      const month = String(pastDate.getMonth() + 1).padStart(2, '0');
      const day = String(pastDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;

      try {
        // AWAIT detiene el bucle hasta que la API responda este día específico
        const response = await apiClient.get('/historical', {
          params: {
            date: formattedDate,
            from: baseCurrency
          }
        });

        // Solo guardamos si la API devolvió la moneda correctamente
        if (response.data?.results?.[targetCurrency]) {
          historicalData.push({
            date: response.data.date,
            rate: response.data.results[targetCurrency]
          });
        }
        
        // PAUSA de 250 milisegundos antes de pedir el siguiente día
        await delay(250); 
        
      } catch (err) {
        // Si un día específico falla (ej. límite de prueba), mostramos advertencia pero NO rompemos la app
        console.warn(`Error obteniendo fecha ${formattedDate}:`, err.message);
      }
    }

    // Ordenar de la fecha más antigua a la más nueva para el gráfico
    return historicalData.sort((a, b) => new Date(a.date) - new Date(b.date));
    
  } catch (error) {
    console.error(`Error general en obtenerHistorico:`, error);
    throw error;
  }
};