// src/tests/integration/LandingPage.integration.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../App';

// Mock de todas las imágenes
jest.mock('../../assets/Logo 2.png', () => 'logo-mock.png');
jest.mock('../../assets/benefit1.png', () => 'benefit1-mock.png');
jest.mock('../../assets/benefit2.png', () => 'benefit2-mock.png');
jest.mock('../../assets/benefit3.png', () => 'benefit3-mock.png');
jest.mock('../../assets/avatar1.png', () => 'avatar1-mock.png');
jest.mock('../../assets/avatar2.png', () => 'avatar2-mock.png');
jest.mock('../../assets/avatar3.png', () => 'avatar3-mock.png');

describe('Landing Page - Integración Completa', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Flujo completo del usuario', () => {
    test('debe permitir al usuario navegar por toda la landing page y suscribirse', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      // 1. Verificar que se carga la página completa
      expect(screen.getByText('Suscríbete a nuestro Newsletter')).toBeInTheDocument();
      expect(screen.getByText('Beneficios de Suscribirse')).toBeInTheDocument();
      expect(screen.getByText('Testimonios de Suscriptores')).toBeInTheDocument();
      
      // 2. Llenar el formulario de suscripción
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'María González');
      await user.type(emailInput, 'maria@example.com');
      
      // 3. Enviar formulario
      await user.click(submitButton);
      
      // 4. Verificar mensaje de éxito
      expect(screen.getByTestId('success-message')).toHaveTextContent('¡Suscripción exitosa! Gracias por suscribirte.');
      
      // 5. Verificar que los campos se limpian
      expect(nameInput).toHaveValue('');
      expect(emailInput).toHaveValue('');
      
      // 6. Verificar que el mensaje de éxito desaparece después de 3 segundos
      jest.advanceTimersByTime(3000);
      
      await waitFor(() => {
        expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
      });
    });

    test('debe manejar errores de validación en el contexto completo', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const submitButton = screen.getByTestId('submit-button');
      
      // Intentar envío con campos vacíos
      await user.click(submitButton);
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa tu nombre.');
      
      // Llenar solo nombre
      const nameInput = screen.getByTestId('name-input');
      await user.type(nameInput, 'Juan');
      await user.click(submitButton);
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa un correo electrónico válido.');
      
      // Llenar email inválido
      const emailInput = screen.getByTestId('email-input');
      await user.type(emailInput, 'email-invalido');
      await user.click(submitButton);
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa un correo electrónico válido.');
    });
  });

  describe('Contenido y navegación', () => {
    test('debe mostrar todos los beneficios y testimonios correctamente', () => {
      render(<App />);
      
      // Verificar beneficios
      expect(screen.getByText('Recibe noticias exclusivas y actualizaciones antes que nadie.')).toBeInTheDocument();
      expect(screen.getByText('Accede a contenido premium y ofertas especiales.')).toBeInTheDocument();
      expect(screen.getByText('Participa en sorteos y concursos exclusivos para suscriptores.')).toBeInTheDocument();
      
      // Verificar testimonios
      expect(screen.getByText('"Este newsletter es increíble. Siempre recibo las noticias más recientes y las ofertas más exclusivas."')).toBeInTheDocument();
      expect(screen.getByText('- Juan Pérez')).toBeInTheDocument();
      expect(screen.getByText('- María López')).toBeInTheDocument();
      expect(screen.getByText('- Carlos García')).toBeInTheDocument();
    });

    test('debe renderizar todas las imágenes necesarias', () => {
      render(<App />);
      
      const allImages = screen.getAllByRole('img');
      
      // 1 logo + 3 beneficios + 3 avatares = 7 imágenes
      expect(allImages).toHaveLength(7);
      
      // Verificar logo
      expect(screen.getByAltText('logo')).toBeInTheDocument();
      
      // Verificar imágenes de beneficios
      expect(screen.getByAltText('Benefit 1')).toBeInTheDocument();
      expect(screen.getByAltText('Benefit 2')).toBeInTheDocument();
      expect(screen.getByAltText('Benefit 3')).toBeInTheDocument();
      
      // Verificar avatares
      expect(screen.getByAltText('Avatar 1')).toBeInTheDocument();
      expect(screen.getByAltText('Avatar 2')).toBeInTheDocument();
      expect(screen.getByAltText('Avatar 3')).toBeInTheDocument();
    });
  });

  describe('Enlaces y navegación externa', () => {
    test('debe tener todos los enlaces de redes sociales funcionando', () => {
      render(<App />);
      
      const facebookLink = screen.getByText('Facebook').closest('a');
      const twitterLink = screen.getByText('Twitter').closest('a');
      const instagramLink = screen.getByText('Instagram').closest('a');
      
      expect(facebookLink).toHaveAttribute('href', 'https://facebook.com');
      expect(facebookLink).toHaveAttribute('target', '_blank');
      
      expect(twitterLink).toHaveAttribute('href', 'https://twitter.com');
      expect(twitterLink).toHaveAttribute('target', '_blank');
      
      expect(instagramLink).toHaveAttribute('href', 'https://instagram.com');
      expect(instagramLink).toHaveAttribute('target', '_blank');
    });
  });

  describe('Accesibilidad general', () => {
    test('debe tener una estructura semántica correcta', () => {
      render(<App />);
      
      // Verificar estructura semántica
      expect(screen.getByRole('banner')).toBeInTheDocument(); // Header
      expect(screen.getByRole('main')).toBeInTheDocument(); // Main
      expect(screen.getByRole('contentinfo')).toBeInTheDocument(); // Footer
      
      // Verificar jerarquía de encabezados
      const headings = screen.getAllByRole('heading');
      expect(headings.length).toBeGreaterThan(0);
    });

    test('debe tener formularios accesibles', () => {
      render(<App />);
      
      const nameInput = screen.getByLabelText(/nombre/i);
      const emailInput = screen.getByLabelText(/correo electrónico/i);
      
      expect(nameInput).toHaveAttribute('required');
      expect(emailInput).toHaveAttribute('required');
      expect(emailInput).toHaveAttribute('type', 'email');
    });
  });

  describe('Manejo de estados', () => {
    test('debe manejar múltiples envíos del formulario correctamente', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      // Primer envío exitoso
      await user.type(nameInput, 'Juan');
      await user.type(emailInput, 'juan@example.com');
      await user.click(submitButton);
      
      expect(screen.getByTestId('success-message')).toBeInTheDocument();
      
      // Segundo envío (campos están vacíos después del primero)
      await user.click(submitButton);
      
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
      expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
    });
  });
});