// src/tests/utils/testUtils.tsx
import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import GlobalStyle from '../../styles/GlobalStyles';

// Tema básico para las pruebas si es necesario
const testTheme = {};

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={testTheme}>
      <GlobalStyle />
      {children}
    </ThemeProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };

// Utilidades adicionales para las pruebas
export const createMockEvent = (name: string, value: string) => ({
  target: { name, value },
  preventDefault: jest.fn(),
});

export const expectElementToHaveRole = (element: HTMLElement, role: string) => {
  expect(element).toHaveAttribute('role', role);
};

export const expectElementToBeAccessible = (element: HTMLElement) => {
  // Verificaciones básicas de accesibilidad
  const tagName = element.tagName.toLowerCase();
  
  if (tagName === 'img') {
    expect(element).toHaveAttribute('alt');
  }
  
  if (tagName === 'a') {
    expect(element).toHaveAttribute('href');
  }
  
  if (tagName === 'input') {
    const type = element.getAttribute('type');
    expect(['text', 'email', 'password', 'tel', 'url']).toContain(type);
  }
};