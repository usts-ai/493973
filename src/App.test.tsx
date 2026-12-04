import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders boutique name', () => {
  const { container } = render(<App />);
  expect(container.textContent).toMatch(/Fleurs de Nancy/);
});
