import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event'; // Más avanzado y realista que fireEvent
import Converter from './Converter';
import { obtenerTasasActuales } from '../api/fastForexService';

// 1. Mockeamos el servicio externo para que el componente no intente acceder a la red real
jest.mock('../api/fastForexService');

describe('Componente UI: Converter', () => {
  // Como hicimos "Lifting State Up" en App.jsx, el Converter espera estas props
  const defaultProps = {
    baseCurrency: 'USD',
    setBaseCurrency: jest.fn(),
    targetCurrency: 'VES',
    setTargetCurrency: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debe renderizar correctamente los inputs y el estado inicial', () => {
    // Renderizamos el componente
    render(<Converter {...defaultProps} />);

    // A. Verificamos que exista el título del componente
    expect(screen.getByText('Conversión en Vivo')).toBeInTheDocument();

    // B. Verificamos que exista el input numérico (type="number" se traduce al rol 'spinbutton')
    const inputAmount = screen.getByRole('spinbutton');
    expect(inputAmount).toBeInTheDocument();
    
    // Verificamos que tenga el valor 1 por defecto
    expect(inputAmount).toHaveValue(1);

    // C. Verificamos que existan los dos desplegables de monedas (rol 'combobox')
    const selects = screen.getAllByRole('combobox');
    expect(selects).toHaveLength(2);

    // D. Al montarse por primera vez, el useEffect dispara inmediatamente el temporizador,
    // por lo tanto, el usuario debe ver el texto de carga inicial.
    expect(screen.getByText('Calculando...')).toBeInTheDocument();
  });

  it('debe simular escritura y actualizar el resultado dinámicamente', async () => {
    // Preparamos nuestro mock para que devuelva una tasa simulada de 600 VES por cada USD
    obtenerTasasActuales.mockResolvedValue({
      results: { VES: 600 }
    });

    // userEvent.setup() inicializa la simulación realista del teclado
    const user = userEvent.setup();
    render(<Converter {...defaultProps} />);

    // 1. Esperamos a que pase la carga inicial (del montaje) para tener el componente estable
    await waitFor(() => {
      expect(screen.queryByText('Calculando...')).not.toBeInTheDocument();
    });

    // 2. Localizamos el input de cantidad
    const inputAmount = screen.getByRole('spinbutton');

    // 3. Simulación de usuario: Borramos el valor inicial (1) y escribimos un '5'
    await user.clear(inputAmount);
    await user.type(inputAmount, '5');

    // 4. Verificación intermedia: Mientras tipeamos, isTyping pasa a true
    expect(screen.getByText('Calculando...')).toBeInTheDocument();

    // 5. Verificación final: Esperamos que termine el debounce de 500ms
    await waitFor(() => {
      // El texto "Calculando..." debe desaparecer
      expect(screen.queryByText('Calculando...')).not.toBeInTheDocument();
    }, { timeout: 1000 }); // Damos un margen de tiempo seguro

    // 6. Validación del cálculo (5 USD * 600 VES = 3000 VES)
    // Usamos una expresión regular /3\.000/ para ignorar los decimales específicos de toLocaleString
    expect(screen.getByText(/3\.000/)).toBeInTheDocument();
    
    // 7. Comprobamos que el componente hizo la llamada al backend con los parámetros correctos
    expect(obtenerTasasActuales).toHaveBeenCalledWith('USD', 'VES');
  });
});