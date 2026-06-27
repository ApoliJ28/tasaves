import axios from 'axios';
import { obtenerTasasActuales } from './fastForexService';

// 1. Inicializamos la función DENTRO de la fábrica para evitar el error de inicialización
jest.mock('axios', () => {
  const mockGetFn = jest.fn();
  
  return {
    // Simulamos axios.create()
    create: jest.fn(() => ({
      get: mockGetFn
    })),
    // Exponemos una referencia secreta para poder manipularla en los tests
    _mockGet: mockGetFn 
  };
});

// 2. Rescatamos la referencia exacta que usó tu servicio
const mockGet = axios._mockGet;

describe('Servicio API: fastForexService', () => {

    // Agrega esto para silenciar la consola durante estas pruebas
    beforeAll(() => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterAll(() => {
        console.error.mockRestore(); // Restaura la consola a la normalidad al terminar
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    beforeEach(() => {
        // Limpiamos los contadores antes de cada test
        jest.clearAllMocks();
    });

  describe('obtenerTasasActuales', () => {
    
    it('debe llamar al endpoint correcto y devolver la data esperada (Caso de Éxito)', async () => {
      // Preparación (Arrange)
      const mockResponse = {
        data: {
          base: 'VES',
          results: {
            USD: 0.027,
            EUR: 0.025
          },
          updated: '2026-06-27T00:00:00Z'
        }
      };
      
      mockGet.mockResolvedValueOnce(mockResponse);

      // Ejecución (Act)
      const resultado = await obtenerTasasActuales('VES', 'USD,EUR');

      // Comprobación (Assert)
      expect(mockGet).toHaveBeenCalledWith('/fetch-multi', {
        params: {
          from: 'VES',
          to: 'USD,EUR'
        }
      });
      expect(mockGet).toHaveBeenCalledTimes(1);
      expect(resultado).toEqual(mockResponse.data);
    });

    it('debe manejar la excepción si la API devuelve un error (Caso de Error)', async () => {
      // Preparación (Arrange)
      const errorSimulado = new Error('Límite de API excedido (Rate Limit)');
      
      mockGet.mockRejectedValueOnce(errorSimulado);

      // Comprobación (Assert)
      await expect(obtenerTasasActuales('VES', 'USD,EUR')).rejects.toThrow('Límite de API excedido (Rate Limit)');
      
      // Verificamos que la petición sí intentó salir
      expect(mockGet).toHaveBeenCalledTimes(1);
    });

  });
});