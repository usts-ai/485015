import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre FitPass', () => {
  render(<App />);
  const titleElement = screen.getAllByText(/FitPass/i);
  expect(titleElement.length).toBeGreaterThan(0);
});
