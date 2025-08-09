// src/tests/performance/Performance.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../App';

// Mock de imágenes para pruebas de rendimiento
jest.mock('../../assets/Logo 2.png', () => 'logo-mock.png');
jest.mock('../../assets/benefit1.png', () => 'benefit1-mock.png');
jest.mock('../../assets/benefit2.png', () => 'benefit2-mock.png');
jest.mock('../../assets/benefit3.png', () => 'benefit3-mock.png');
jest.mock('../../assets/avatar1.png', () => 'avatar1-mock.png');
jest.mock('../../assets/avatar2.png', () => 'avatar2-mock.png');
jest.mock('../../assets/avatar3.png', () => 'avatar3-mock.png');

describe('Pruebas de Rendimiento', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Tiempo de renderizado', () => {
    test('debe renderizar la aplicación en tiempo razonable', () => {
      const startTime = performance.now();
      
      render(<App />);
      
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      // La aplicación debe renderizarse en menos de 100ms en el entorno de pruebas
      expect(renderTime).toBeLessThan(100);
      
      // Verificar que todos los elementos críticos están presentes
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
      expect(screen.getByTestId('email-input')).toBeInTheDocument();
      expect(screen.getByTestId('submit-button')).toBeInTheDocument();
    });

    test('debe manejar múltiples interacciones rápidas sin degradación', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      
      const startTime = performance.now();
      
      // Simular escritura rápida
      await user.type(nameInput, 'Juan Pérez Test Performance');
      await user.type(emailInput, 'juan.performance@example.com');
      
      const endTime = performance.now();
      const interactionTime = endTime - startTime;
      
      // Las interacciones deben completarse rápidamente
      expect(interactionTime).toBeLessThan(200);
      
      // Verificar que los valores se actualizaron correctamente
      expect(nameInput).toHaveValue('Juan Pérez Test Performance');
      expect(emailInput).toHaveValue('juan.performance@example.com');
    });
  });

  describe('Manejo de memoria', () => {
    test('debe limpiar correctamente los timers y estados', async () => {
      const user = userEvent.setup({ delay: null });
      render(<App />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      // Realizar suscripción exitosa
      await user.type(nameInput, 'Test User');
      await user.type(emailInput, 'test@example.com');
      await user.click(submitButton);
      
      // Verificar que el mensaje de éxito aparece
      expect(screen.getByTestId('success-message')).toBeInTheDocument();
      
      // Avanzar tiempo para limpiar el mensaje
      jest.advanceTimersByTime(3000);
      
      // Verificar que no hay memory leaks (el mensaje se limpia)
      expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
    });
  });

  describe('Escalabilidad', () => {
    test('debe manejar renderizado repetido sin problemas', () => {
      // Renderizar múltiples veces para simular re-renders
      const renders = Array.from({ length: 10 }, () => {
        const { unmount } = render(<App />);
        
        // Verificar que cada render es exitoso
        expect(screen.getByTestId('name-input')).toBeInTheDocument();
        
        unmount();
      });
      
      expect(renders).toHaveLength(10);
    });

    test('debe mantener rendimiento con datos dinámicos', () => {
      const startTime = performance.now();
      
      render(<App />);
      
      // Verificar que todos los elementos dinámicos se renderizan
      const benefitImages = screen.getAllByAltText(/Benefit \d+/);
      const testimonialAvatars = screen.getAllByAltText(/Avatar \d+/);
      
      expect(benefitImages).toHaveLength(3);
      expect(testimonialAvatars).toHaveLength(3);
      
      const endTime = performance.now();
      const totalTime = endTime - startTime;
      
      // Debe renderizar contenido dinámico eficientemente
      expect(totalTime).toBeLessThan(150);
    });
  });
});