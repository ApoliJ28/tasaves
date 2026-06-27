import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renderiza el título del Dashboard correctamente', () => {
    render(<App />);
    
    // Busca el texto "TasaVES Terminal" ignorando si hay emojis
    const heading = screen.getByRole('heading', { name: /TasaVES Terminal/i });
    
    expect(heading).toBeInTheDocument();
  });
});