// src/tests/Footer.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

describe('Footer', () => {
  describe('Renderizado', () => {
    test('debe renderizar todos los enlaces de redes sociales', () => {
      render(<Footer />);
      
      const facebookLink = screen.getByText('Facebook');
      const twitterLink = screen.getByText('Twitter');
      const instagramLink = screen.getByText('Instagram');
      
      expect(facebookLink).toBeInTheDocument();
      expect(twitterLink).toBeInTheDocument();
      expect(instagramLink).toBeInTheDocument();
    });

    test('debe renderizar la información de contacto', () => {
      render(<Footer />);
      
      expect(screen.getByText('Contacto: info@caras.com')).toBeInTheDocument();
      expect(screen.getByText('Teléfono: +123 456 7890')).toBeInTheDocument();
    });

    test('debe renderizar los enlaces del footer', () => {
      render(<Footer />);
      
      expect(screen.getByText('Política de Privacidad')).toBeInTheDocument();
      expect(screen.getByText('Términos y Condiciones')).toBeInTheDocument();
    });
  });

  describe('Enlaces de redes sociales', () => {
    test('debe tener enlaces con URLs correctas', () => {
      render(<Footer />);
      
      const facebookLink = screen.getByText('Facebook').closest('a');
      const twitterLink = screen.getByText('Twitter').closest('a');
      const instagramLink = screen.getByText('Instagram').closest('a');
      
      expect(facebookLink).toHaveAttribute('href', 'https://facebook.com');
      expect(twitterLink).toHaveAttribute('href', 'https://twitter.com');
      expect(instagramLink).toHaveAttribute('href', 'https://instagram.com');
    });

    test('debe abrir enlaces en nueva ventana', () => {
      render(<Footer />);
      
      const socialLinks = [
        screen.getByText('Facebook').closest('a'),
        screen.getByText('Twitter').closest('a'),
        screen.getByText('Instagram').closest('a')
      ];
      
      socialLinks.forEach(link => {
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      });
    });
  });

  describe('Estructura HTML', () => {
    test('debe tener la estructura correcta de footer', () => {
      render(<Footer />);
      
      const footer = screen.getByRole('contentinfo');
      expect(footer).toBeInTheDocument();
    });

    test('debe contener todas las secciones del footer', () => {
      render(<Footer />);
      
      const footer = screen.getByRole('contentinfo');
      
      // Verificar que contiene las redes sociales
      expect(footer).toContainElement(screen.getByText('Facebook'));
      expect(footer).toContainElement(screen.getByText('Twitter'));
      expect(footer).toContainElement(screen.getByText('Instagram'));
      
      // Verificar que contiene información de contacto
      expect(footer).toContainElement(screen.getByText('Contacto: info@caras.com'));
      expect(footer).toContainElement(screen.getByText('Teléfono: +123 456 7890'));
      
      // Verificar que contiene enlaces del footer
      expect(footer).toContainElement(screen.getByText('Política de Privacidad'));
      expect(footer).toContainElement(screen.getByText('Términos y Condiciones'));
    });
  });

  describe('Accesibilidad', () => {
    test('debe usar elementos semánticos apropiados', () => {
      render(<Footer />);
      
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    test('debe tener enlaces accesibles', () => {
      render(<Footer />);
      
      const allLinks = screen.getAllByRole('link');
      expect(allLinks.length).toBeGreaterThan(0);
      
      allLinks.forEach(link => {
        expect(link).toHaveAttribute('href');
      });
    });
  });

  describe('Enlaces internos', () => {
    test('debe tener enlaces placeholder para políticas', () => {
      render(<Footer />);
      
      const privacyLink = screen.getByText('Política de Privacidad').closest('a');
      const termsLink = screen.getByText('Términos y Condiciones').closest('a');
      
      expect(privacyLink).toHaveAttribute('href', '#');
      expect(termsLink).toHaveAttribute('href', '#');
    });
  });
});