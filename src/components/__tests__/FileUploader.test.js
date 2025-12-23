// src/components/__tests__/FileUploader.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FileUploader from '../FileUploader';


jest.mock('react-redux', () => ({
  useDispatch: () => jest.fn(),
}));

describe('FileUploader Component', () => {
  test('renders upload area', () => {
    render(<FileUploader />);
    
    expect(screen.getByText(/Перетащите файл сюда или нажмите для выбора/i)).toBeInTheDocument();
    expect(screen.getByText(/Поддерживаются все типы файлов/i)).toBeInTheDocument();
  });

  test('has file input', () => {
    const { container } = render(<FileUploader />);
    
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toBeInTheDocument();
  });
});