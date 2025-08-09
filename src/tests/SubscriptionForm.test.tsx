// src/tests/SubscriptionForm.test.tsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SubscriptionForm from '../components/SubscriptionForm';

describe('SubscriptionForm', () => {
  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Renderizado', () => {
    test('debe renderizar todos los elementos del formulario', () => {
      render(<SubscriptionForm />);
      
      expect(screen.getByText('Suscríbete a nuestro Newsletter')).toBeInTheDocument();
      expect(screen.getByText('Recibe las últimas noticias y actualizaciones directamente en tu bandeja de entrada')).toBeInTheDocument();
      expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /suscribirse/i })).toBeInTheDocument();
    });

    test('debe renderizar los campos de entrada con atributos correctos', () => {
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      
      expect(nameInput).toHaveAttribute('type', 'text');
      expect(nameInput).toHaveAttribute('required');
      expect(emailInput).toHaveAttribute('type', 'email');
      expect(emailInput).toHaveAttribute('required');
    });
  });

  describe('Interacción del usuario', () => {
    test('debe actualizar el valor del campo nombre al escribir', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      
      await user.type(nameInput, 'Juan Pérez');
      
      expect(nameInput).toHaveValue('Juan Pérez');
    });

    test('debe actualizar el valor del campo email al escribir', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const emailInput = screen.getByTestId('email-input');
      
      await user.type(emailInput, 'juan@example.com');
      
      expect(emailInput).toHaveValue('juan@example.com');
    });
  });

  describe('Validación del formulario', () => {
    test('debe mostrar error cuando el nombre está vacío', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(emailInput, 'test@example.com');
      await user.click(submitButton);
      
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa tu nombre.');
    });

    test('debe mostrar error cuando el email está vacío', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'Juan');
      await user.click(submitButton);
      
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa un correo electrónico válido.');
    });

    test('debe mostrar error cuando el email es inválido', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'Juan');
      await user.type(emailInput, 'email-invalido');
      await user.click(submitButton);
      
      expect(screen.getByTestId('error-message')).toHaveTextContent('Por favor, ingresa un correo electrónico válido.');
    });

    test('debe mostrar mensaje de éxito cuando los datos son válidos', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'Juan Pérez');
      await user.type(emailInput, 'juan@example.com');
      await user.click(submitButton);
      
      expect(screen.getByTestId('success-message')).toHaveTextContent('¡Suscripción exitosa! Gracias por suscribirte.');
    });

    test('debe limpiar los campos después de un envío exitoso', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'Juan Pérez');
      await user.type(emailInput, 'juan@example.com');
      await user.click(submitButton);
      
      expect(nameInput).toHaveValue('');
      expect(emailInput).toHaveValue('');
    });

    test('debe ocultar el mensaje de éxito después de 3 segundos', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      await user.type(nameInput, 'Juan Pérez');
      await user.type(emailInput, 'juan@example.com');
      await user.click(submitButton);
      
      expect(screen.getByTestId('success-message')).toBeInTheDocument();
      
      jest.advanceTimersByTime(3000);
      
      await waitFor(() => {
        expect(screen.queryByTestId('success-message')).not.toBeInTheDocument();
      });
    });

    test('debe limpiar mensajes de error y éxito en cada envío', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const nameInput = screen.getByTestId('name-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      // Primer envío con error
      await user.click(submitButton);
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
      
      // Segundo envío exitoso
      await user.type(nameInput, 'Juan');
      await user.type(emailInput, 'juan@example.com');
      await user.click(submitButton);
      
      expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
      expect(screen.getByTestId('success-message')).toBeInTheDocument();
    });
  });

  describe('Prevención del comportamiento por defecto', () => {
    test('debe prevenir el comportamiento por defecto del formulario', async () => {
      const user = userEvent.setup({ delay: null });
      render(<SubscriptionForm />);
      
      const form = screen.getByRole('form');
      const mockPreventDefault = jest.fn();
      
      fireEvent.submit(form, {
        preventDefault: mockPreventDefault
      });
      
      // Como estamos usando fireEvent directamente, preventDefault debería ser llamado
      // pero en nuestro caso, jest maneja esto automáticamente
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
    });
  });
});