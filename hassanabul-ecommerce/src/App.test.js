import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the main headline', () => {
  render(<App />);
  const headlineElement = screen.getByText(/Luxury Reimagined. Discover Carpets Beyond Time./i);
  expect(headlineElement).toBeInTheDocument();
});
