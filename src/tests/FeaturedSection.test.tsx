// src/tests/FeaturedSection.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import FeaturedSection from '../components/FeaturedSection';

// Mock de las imágenes
jest.mock('../assets/benefit1.png', () => 'benefit1-mock.png');
jest.mock('../assets/benefit2.png', () => 'benefit2-mock.png');
jest.mock('../assets/benefit3.png', () => 'benefit3-mock.png');

describe('FeaturedSection', () => {
  describe('Renderizado', () => {
    test('debe renderizar el título de la sección', () => {
      render(<FeaturedSection />);
      
      expect(screen.getByText('Beneficios de Suscribirse')).toBeInTheDocument();
    });

    test('debe renderizar todos los beneficios', () => {
      render(<FeaturedSection />);
      
      expect(screen.getByText('Recibe noticias exclusivas y actualizaciones antes que nadie.')).toBeInTheDocument();
      expect(screen.getByText('Accede a contenido premium y ofertas especiales.')).toBeInTheDocument();
      expect(screen.getByText('Participa en sorteos y concursos exclusivos para suscriptores.')).toBeInTheDocument();
    });

    test('debe renderizar todas las imágenes de beneficios', () => {
      render(<FeaturedSection />);
      
      const images = screen.getAllByAltText(/Benefit \d+/);
      expect(images).toHaveLength(3);
      
      expect(images[0]).toHaveAttribute('src', 'benefit1-mock.png');
      expect(images[0]).toHaveAttribute('alt', 'Benefit 1');
      
      expect(images[1]).toHaveAttribute('src', 'benefit2-mock.png');
      expect(images[1]).toHaveAttribute('alt', 'Benefit 2');
      
      expect(images[2]).toHaveAttribute('src', 'benefit3-mock.png');
      expect(images[2]).toHaveAttribute('alt', 'Benefit 3');
    });
  });

  describe('Estructura de datos', () => {
    test('debe mostrar el número correcto de beneficios', () => {
      render(<FeaturedSection />);
      
      const benefitTexts = [
        'Recibe noticias exclusivas y actualizaciones antes que nadie.',
        'Accede a contenido premium y ofertas especiales.',
        'Participa en sorteos y concursos exclusivos para suscriptores.'
      ];
      
      benefitTexts.forEach(text => {
        expect(screen.getByText(text)).toBeInTheDocument();
      });
    });

    test('debe mantener el orden correcto de beneficios', () => {
      render(<FeaturedSection />);
      
      const benefitElements = screen.getAllByAltText(/Benefit \d+/);
      const textElements = screen.getAllByText(/Recibe noticias|Accede a contenido|Participa en sorteos/);
      
      expect(benefitElements[0]).toHaveAttribute('alt', 'Benefit 1');
      expect(textElements[0]).toHaveTextContent('Recibe noticias exclusivas y actualizaciones antes que nadie.');
      
      expect(benefitElements[1]).toHaveAttribute('alt', 'Benefit 2');
      expect(textElements[1]).toHaveTextContent('Accede a contenido premium y ofertas especiales.');
      
      expect(benefitElements[2]).toHaveAttribute('alt', 'Benefit 3');
      expect(textElements[2]).toHaveTextContent('Participa en sorteos y concursos exclusivos para suscriptores.');
    });
  });

  describe('Estructura HTML', () => {
    test('debe tener la estructura correcta de sección', () => {
      render(<FeaturedSection />);
      
      const section = screen.getByRole('heading', { level: 2 }).closest('section');
      expect(section).toBeInTheDocument();
    });

    test('debe usar elementos semánticos apropiados', () => {
      render(<FeaturedSection />);
      
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Beneficios de Suscribirse');
    });
  });

  describe('Accesibilidad', () => {
    test('debe tener imágenes con texto alternativo descriptivo', () => {
      render(<FeaturedSection />);
      
      const images = screen.getAllByRole('img');
      images.forEach((img, index) => {
        expect(img).toHaveAttribute('alt', `Benefit ${index + 1}`);
      });
    });

    test('debe tener jerarquía de encabezados correcta', () => {
      render(<FeaturedSection />);
      
      const heading = screen.getByRole('heading', { level: 2 });
      expect(heading).toHaveTextContent('Beneficios de Suscribirse');
    });
  });

  describe('Contenido dinámico', () => {
    test('debe renderizar contenido basado en el array de beneficios', () => {
      render(<FeaturedSection />);
      
      // Verifica que se rendericen exactamente 3 beneficios
      const benefitImages = screen.getAllByAltText(/Benefit \d+/);
      const benefitTexts = screen.getAllByText(/Recibe noticias|Accede a contenido|Participa en sorteos/);
      
      expect(benefitImages).toHaveLength(3);
      expect(benefitTexts).toHaveLength(3);
    });
  });
});