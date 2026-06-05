import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the Faculty360 AI workflow shell', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Faculty360 AI/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Dashboard/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Documents/i })).toBeInTheDocument();
  expect(screen.getByText(/IBM Granite/i)).toBeInTheDocument();
});
