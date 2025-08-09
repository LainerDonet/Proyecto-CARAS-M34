// src/setupTests.ts
import '@testing-library/jest-dom';

// Configuración global para las pruebas
beforeEach(() => {
  // Limpiar mocks entre pruebas
  jest.clearAllMocks();
  
  // Mock console.error para capturar errores no esperados
  const originalError = console.error;
  beforeEach(() => {
    console.error = jest.fn();
  });
  
  afterEach(() => {
    console.error = originalError;
  });
});

// Mock global de window.matchMedia para pruebas de responsive
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock global de IntersectionObserver si es necesario
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Configuración para manejar errores de elementos no encontrados
const originalGetComputedStyle = window.getComputedStyle;
window.getComputedStyle = (element: Element) => {
  return originalGetComputedStyle(element);
};