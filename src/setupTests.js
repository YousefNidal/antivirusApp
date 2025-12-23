// src/setupTests.js
import '@testing-library/jest-dom';


jest.mock('crypto-js', () => ({
  lib: {
    WordArray: {
      create: jest.fn(() => ({})),
    },
  },
  MD5: jest.fn(() => ({
    toString: jest.fn(() => 'test-md5-hash'),
  })),
  SHA1: jest.fn(() => ({
    toString: jest.fn(() => 'test-sha1-hash'),
  })),
  SHA256: jest.fn(() => ({
    toString: jest.fn(() => 'test-sha256-hash'),
  })),
}));

// Мок для URL.createObjectURL
global.URL.createObjectURL = jest.fn();


global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));


Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});