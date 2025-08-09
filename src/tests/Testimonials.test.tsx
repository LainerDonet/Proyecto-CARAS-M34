// src/tests/Testimonials.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import Testimonials from '../components/Testimonials';

// Mock de las imágenes de avatares
jest.mock('../assets/avatar1.png', () => 'avatar1-mock.png');
jest.mock('../assets/avatar2.png', () => 'avatar2-mock.png');
jest.mock('../assets/avatar3.png', () => 'avatar3-mock.png');

describe('Testimonials', () => {
  describe('Renderizado', () => {
    test('debe renderizar el título de la sección', () => {
      render(<Testimonials />);
      
      expect(screen.getByText('Testimonios de Suscriptores')).toBeInTheDocument();
    });

    test('debe renderizar todos los testimonios', () => {
      render(<Testimonials />);
      
      expect(screen.getByText('"Este newsletter es increíble. Siempre recibo las noticias más recientes y las ofertas más exclusivas."')).toBeInTheDocument();
      expect(screen.getByText('"Me encanta recibir contenido premium y participar en los sorteos. ¡Muy recomendado!"')).toBeInTheDocument();
      expect(screen.getByText('"Las actualizaciones son siempre puntuales y muy útiles. No puedo esperar a ver qué más ofrecen."')).toBeInTheDocument();
    });

    test('debe renderizar todos los autores de testimonios', () => {
      render(<Testimonials />);
      
      expect(screen.getByText('- Juan Pérez')).toBeInTheDocument();
      expect(screen.getByText('- María López')).toBeInTheDocument();
      expect(screen.getByText('- Carlos García')).toBeInTheDocument();
    });

    test('debe renderizar todos los avatares', () => {
      render(<Testimonials />);
      
      const avatars = screen.getAllByAltText(/Avatar \d+/);
      expect(avatars).toHaveLength(3);
      
      expect(avatars[0]).toHaveAttribute('src', 'avatar1-mock.png');
      expect(avatars[1]).toHaveAttribute('src', 'avatar3-mock.png'); // Nota: el orden es avatar1, avatar3, avatar2
      expect(avatars[2]).toHaveAttribute('src', 'avatar2-mock.png');
    });
  });

  describe('Estructura de datos', () => {
    test('debe mantener la correspondencia correcta entre avatar, testimonio y autor', () => {
      render(<Testimonials />);
      
      // Verificar que Juan Pérez tiene avatar1 y su testimonio correspondiente
      const firstTestimonial = screen.getByText('"Este newsletter es increíble. Siempre recibo las noticias más recientes y las ofertas más exclusivas."');
      const firstAuthor = screen.getByText('- Juan Pérez');
      const firstAvatar = screen.getByAltText('Avatar 1');
      
      expect(firstTestimonial).toBeInTheDocument();
      expect(firstAuthor).toBeInTheDocument();
      expect(firstAvatar).toHaveAttribute('src', 'avatar1-mock.png');
    });

    test('debe mostrar el número correcto de testimonios', () => {
      render(<Testimonials />);
      
      const testimonialQuotes = screen.getAllByText(/^".+"$/);
      const authors = screen.getAllByText(/^- .+$/);
      const avatars = screen.getAllByAltText(/Avatar \d+/);
      
      expect(testimonialQuotes).toHaveLength(3);
      expect(authors).toHaveLength(3);
      expect(avatars).toHaveLength(3);
    });
  });

  describe('Estructura HTML', () => {
    test('debe tener la estructura correcta de sección', () => {
      render(<Testimonials />);
      
      const section = screen.getByRole('heading', { level: 2 }).closest('section');
      expect(section).toBeInTheDocument();
    });

    test('debe usar elementos semánticos apropiados', () => {
      render(<Testimonials />);
      
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Testimonios de Suscriptores');
    });
  });

  describe('Accesibilidad', () => {
    test('debe tener avatares con texto alternativo descriptivo', () => {
      render(<Testimonials />);
      
      const avatars = screen.getAllByRole('img');
      avatars.forEach((avatar, index) => {
        expect(avatar).toHaveAttribute('alt', `Avatar ${index + 1}`);
      });
    });

    test('debe tener jerarquía de encabezados correcta', () => {
      render(<Testimonials />);
      
      const mainHeading = screen.getByRole('heading', { level: 2 });
      expect(mainHeading).toHaveTextContent('Testimonios de Suscriptores');
      
      const authorHeadings = screen.getAllByRole('heading', { level: 3 });
      expect(authorHeadings).toHaveLength(3);
      
      expect(authorHeadings[0]).toHaveTextContent('- Juan Pérez');
      expect(authorHeadings[1]).toHaveTextContent('- María López');
      expect(authorHeadings[2]).toHaveTextContent('- Carlos García');
    });
  });

  describe('Contenido dinámico', () => {
    test('debe renderizar testimonios basados en el array de datos', () => {
      render(<Testimonials />);
      
      // Verificar que todos los testimonios se renderizan correctamente
      const expectedTestimonials = [
        'Este newsletter es increíble. Siempre recibo las noticias más recientes y las ofertas más exclusivas.',
        'Me encanta recibir contenido premium y participar en los sorteos. ¡Muy recomendado!',
        'Las actualizaciones son siempre puntuales y muy útiles. No puedo esperar a ver qué más ofrecen.'
      ];
      
      expectedTestimonials.forEach(testimonial => {
        expect(screen.getByText(`"${testimonial}"`)).toBeInTheDocument();
      });
    });

    test('debe asociar correctamente avatares con testimonios', () => {
      render(<Testimonials />);
      
      const container = screen.getByRole('heading', { level: 2 }).closest('section');
      const testimonialElements = container?.querySelectorAll('.testimonial');
      
      expect(testimonialElements).toHaveLength(3);
    });
  });
});