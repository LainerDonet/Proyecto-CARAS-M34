// src/tests/Header.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../components/Header';

// Mock de la imagen para evitar errores en las pruebas
jest.mock('../assets/Logo 2.png', () => 'logo-mock.png');

describe('Header', () => {
  describe('Renderizado', () => {
    test('debe renderizar el logo correctamente', () => {
      render(<Header />);
      
      const logo = screen.getByAltText('logo');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', 'logo-mock.png');
    });

    test('debe renderizar el título principal', () => {
      render(<Header />);
      
      expect(screen.getByText('Suscríbete a nuestro Newsletter')).toBeInTheDocument();
    });

    test('debe renderizar el subtítulo', () => {
      render(<Header />);
      
      expect(screen.getByText('Recibe las últimas noticias y actualizaciones directamente en tu bandeja de entrada')).toBeInTheDocument();
    });
  });

  describe('Estructura HTML', () => {
    test('debe tener la estructura correcta', () => {
      render(<Header />);
      
      const header = screen.getByRole('banner');
      expect(header).toBeInTheDocument();
      
      const logo = screen.getByAltText('logo');
      const title = screen.getByText('Suscríbete a nuestro Newsletter');
      const subtitle = screen.getByText('Recibe las últimas noticias y actualizaciones directamente en tu bandeja de entrada');
      
      expect(header).toContainElement(logo);
      expect(header).toContainElement(title);
      expect(header).toContainElement(subtitle);
    });

    test('debe tener los elementos en el orden correcto', () => {
      render(<Header />);
      
      const header = screen.getByRole('banner');
      const children = Array.from(header.children);
      
      expect(children).toHaveLength(2);
      expect(children[0]).toContainElement(screen.getByAltText('logo'));
      expect(children[1]).toContainElement(screen.getByText('Suscríbete a nuestro Newsletter'));
    });
  });

  describe('Accesibilidad', () => {
    test('debe tener el logo con texto alternativo apropiado', () => {
      render(<Header />);
      
      const logo = screen.getByAltText('logo');
      expect(logo).toBeInTheDocument();
    });

    test('debe usar elementos semánticos apropiados', () => {
      render(<Header />);
      
      // Verificar que hay un header semántico
      expect(screen.getByRole('banner')).toBeInTheDocument();
      
      // Verificar jerarquía de encabezados
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Suscríbete a nuestro Newsletter');
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Recibe las últimas noticias y actualizaciones directamente en tu bandeja de entrada');
    });
  });
});