// src/components/__tests__/UrlScanner.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import UrlScanner from '../UrlScanner';


jest.mock('react-redux', () => ({
  useDispatch: () => jest.fn(),
}));

describe('UrlScanner Component', () => {
  test('renders scanner', () => {
    render(<UrlScanner />);
    
    expect(screen.getByText(/Проверка URL/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Введите URL для проверки\.\.\./i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Сканировать/i })).toBeInTheDocument();
  });

  test('updates input value', () => {
    render(<UrlScanner />);
    
    const input = screen.getByPlaceholderText(/Введите URL для проверки\.\.\./i);
    fireEvent.change(input, { target: { value: 'https://example.com' } });
    
    expect(input.value).toBe('https://example.com');
  });

  test('clears input on scan', () => {
    render(<UrlScanner />);
    
    const input = screen.getByPlaceholderText(/Введите URL для проверки\.\.\./i);
    const button = screen.getByRole('button', { name: /Сканировать/i });
    
    fireEvent.change(input, { target: { value: 'https://example.com' } });
    fireEvent.click(button);
    
    
    expect(input.value).toBe('');
  });
});