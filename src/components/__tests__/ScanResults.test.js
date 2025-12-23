// src/components/__tests__/ScanResults.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import ScanResults from '../ScanResults';


const mockUseSelector = jest.fn();
jest.mock('react-redux', () => ({
  useSelector: (selector) => mockUseSelector(selector),
  useDispatch: () => jest.fn(),
}));

describe('ScanResults Component', () => {
  test('shows loading state', () => {
    mockUseSelector.mockReturnValue({ 
      currentScan: null, 
      loading: true 
    });
    
    render(<ScanResults />);
    
    expect(screen.getByText(/Сканирование\.\.\./i)).toBeInTheDocument();
  });

  test('shows scan results', () => {
    const mockScan = {
      filename: 'test.exe',
      threatLevel: 'malicious',
      threats: ['Virus detected'],
      riskScore: 100,
      hashes: {
        md5: 'test-md5',
        sha1: 'test-sha1',
        sha256: 'test-sha256',
      },
    };
    
    mockUseSelector.mockReturnValue({ 
      currentScan: mockScan, 
      loading: false,
      riskScore: 100 
    });
    
    render(<ScanResults />);
    
    expect(screen.getByText(/test\.exe/i)).toBeInTheDocument();
    expect(screen.getByText(/100/i)).toBeInTheDocument();
  });

  test('shows nothing when no scan', () => {
    mockUseSelector.mockReturnValue({ 
      currentScan: null, 
      loading: false 
    });
    
    const { container } = render(<ScanResults />);
    
    
    expect(container.firstChild).toBeNull();
  });
});