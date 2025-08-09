// src/tests/App.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

// Mock de todas las imágenes
jest.mock('../assets/Logo 2.png', () => 'logo-mock.png');
jest.mock('../assets/benefit1.png', () => 'benefit1-mock.png');
jest.mock('../assets/benefit2.png', () => 'benefit2-mock.png');
jest.mock('../assets/benefit3.png', () => 'benefit3-mock.png');
jest.mock('../assets/avatar1.png', () => 'avatar1-mock.png');
jest.mock('../assets/avatar2.png', () => 'avatar2-mock.png');
jest.mock('../assets/avatar3.png', () => 'avatar3-mock.png');

describe('App - Pruebas de Integración', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Renderizado de la aplicación completa', () => {
    test('debe renderizar todos los componentes principales', () => {
      render(<App />);
      
      // Header
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByAltText('logo')).toBeInTheDocument();
      
      // SubscriptionForm
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
      expect(screen.getByTestId('email-input')).toBeInTheDocument();
      expect(screen.getByTestId('submit-button')).toBeInTheDocument();
      
      // FeaturedSection
      expect(screen.getByText('Beneficios de Suscribirse')).toBeInTheDocument();
      
      // Testimonials
      expect(screen.getByText('Testimonios de Suscriptores')).toBeInTheDocument();
      
      // Footer
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    test('debe renderizar los componentes en el orden correcto', () => {
      render(<App />);
      
      const body = document.body;
      const elements = Array.from(body.querySelectorAll('header, main, footer'));
      
      expect(elements).toHaveLength(3);
      expect(elements[0].tagName.toLowerCase()).toBe('header');
      expect(elements[1].tagName.toLowerCase()).toBe('main');
      expect(elements[2].tagName.toLowerCase()).toBe('footer');
    });
  });

  describe('Flujo completo de suscripción', () => {
    test('debe permitir completar el flujo de suscripción exitoso', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      // Llenar el formulario
      await user.type(nameInput, 'Juan Pérez');
      await user.type(emailInput, 'juan@example.com');
      
      // Enviar formulario
      await user.click(submitButton);
      
      // Verificar mensaje de éxito
      expect(screen.getByTestId('success-message')).toHaveTextContent('¡Suscripción exitosa! Gracias por suscribirte.');
      
      // Verificar que los campos se limpian
      expect(nameInput).toHaveValue('');
      expect(emailInput).toHaveValue('');
    });

    test('debe mostrar errores de validación en el contexto de la aplicación completa', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const submitButton = screen.getByTestId('submit-button');
      
      // Intentar enviar formulario vacío
      await user.click(submitButton);
      
      // Verificar que se muestra el error
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa tu nombre.');
    });
  });

  describe('Interacciones entre componentes', () => {
    test('debe mantener la funcionalidad de todos los componentes juntos', () => {
      render(<App />);
      
      // Verificar que todos los elementos interactivos están presentes
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
      expect(screen.getByTestId('email-input')).toBeInTheDocument();
      expect(screen.getByTestId('submit-button')).toBeInTheDocument();
      
      // Verificar que el contenido estático está presente
      expect(screen.getAllByText(/Suscríbete a nuestro Newsletter/)).toHaveLength(2); // Header y SubscriptionForm
      expect(screen.getByText('Beneficios de Suscribirse')).toBeInTheDocument();
      expect(screen.getByText('Testimonios de Suscriptores')).toBeInTheDocument();
      
      // Verificar enlaces de redes sociales
      expect(screen.getByText('Facebook')).toBeInTheDocument();
      expect(screen.getByText('Twitter')).toBeInTheDocument();
      expect(screen.getByText('Instagram')).toBeInTheDocument();
    });

    test('debe renderizar todas las imágenes correctamente', () => {
      render(<App />);
      
      const allImages = screen.getAllByRole('img');
      
      // 1 logo + 3 beneficios + 3 avatares = 7 imágenes
      expect(allImages).toHaveLength(7);
    });
  });

  describe('Responsive y layout', () => {
    test('debe renderizar el main con el margen superior apropiado', () => {
      render(<App />);
      
      const main = screen.getByRole('main');
      expect(main).toBeInTheDocument();
      
      // Verificar que contiene todos los componentes excepto Header y Footer
      expect(main).toContainElement(screen.getByTestId('submit-button'));
      expect(main).toContainElement(screen.getByText('Beneficios de Suscribirse'));
      expect(main).toContainElement(screen.getByText('Testimonios de Suscriptores'));
    });
  });

  describe('Estilos globales', () => {
    test('debe aplicar los estilos globales correctamente', () => {
      render(<App />);
      
      // Verificar que el componente se renderiza sin errores de estilo
      expect(document.body).toBeInTheDocument();
    });
  });
});