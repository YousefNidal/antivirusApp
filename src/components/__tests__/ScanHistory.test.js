// src/components/__tests__/ScanHistory.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ScanHistory from '../ScanHistory';


const mockUseSelector = jest.fn();
jest.mock('react-redux', () => ({
  useSelector: (selector) => mockUseSelector(selector),
}));

describe('ScanHistory Component', () => {
  test('shows empty state', () => {
    mockUseSelector.mockReturnValue({ 
      scanHistory: [] 
    });
    
    render(<ScanHistory />);
    
    expect(screen.getByText(/История сканирований пуста/i)).toBeInTheDocument();
  });

  test('shows history items', () => {
    const mockHistory = [
      {
        filename: 'virus.exe',
        threatLevel: 'malicious',
        timestamp: '2024-01-01T12:00:00.000Z',
        type: 'file'
      },
    ];
    
    mockUseSelector.mockReturnValue({ 
      scanHistory: mockHistory 
    });
    
    render(<ScanHistory />);
    
    expect(screen.getByText(/virus\.exe/i)).toBeInTheDocument();
  });

  test('opens popup on click', () => {
    const mockHistory = [
      {
        filename: 'test.exe',
        threatLevel: 'malicious',
        timestamp: '2024-01-01T12:00:00.000Z',
        type: 'file'
      },
    ];
    
    mockUseSelector.mockReturnValue({ 
      scanHistory: mockHistory 
    });
    
    render(<ScanHistory />);
    
    // Находим и кликаем по элементу истории
    const historyItem = screen.getByText(/test\.exe/i);
    fireEvent.click(historyItem);
    
  
    expect(screen.getByText(/Детали сканирования/i)).toBeInTheDocument();
  });
});