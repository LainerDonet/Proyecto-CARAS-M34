// src/tests/validation.test.ts
import { validateEmail, validateName, getValidationError } from '../utils/validation';

describe('Utilidades de Validación', () => {
  describe('validateEmail', () => {
    test('debe retornar true para emails válidos', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
      expect(validateEmail('test+tag@example.org')).toBe(true);
    });

    test('debe retornar false para emails inválidos', () => {
      expect(validateEmail('')).toBe(false);
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('test.example.com')).toBe(false);
      expect(validateEmail('test@.com')).toBe(false);
      expect(validateEmail('test@example.')).toBe(false);
    });

    test('debe manejar espacios en blanco', () => {
      expect(validateEmail('  test@example.com  ')).toBe(true);
      expect(validateEmail('   ')).toBe(false);
    });
  });

  describe('validateName', () => {
    test('debe retornar true para nombres válidos', () => {
      expect(validateName('Juan')).toBe(true);
      expect(validateName('María López')).toBe(true);
      expect(validateName('José')).toBe(true);
    });

    test('debe retornar false para nombres inválidos', () => {
      expect(validateName('')).toBe(false);
      expect(validateName('   ')).toBe(false);
      expect(validateName('\t\n')).toBe(false);
    });

    test('debe manejar espacios en blanco', () => {
      expect(validateName('  Juan  ')).toBe(true);
    });
  });

  describe('getValidationError', () => {
    test('debe retornar error de nombre cuando el nombre está vacío', () => {
      expect(getValidationError('', 'test@example.com')).toBe('Por favor, ingresa tu nombre.');
      expect(getValidationError('   ', 'test@example.com')).toBe('Por favor, ingresa tu nombre.');
    });

    test('debe retornar error de email cuando el email es inválido', () => {
      expect(getValidationError('Juan', '')).toBe('Por favor, ingresa un correo electrónico válido.');
      expect(getValidationError('Juan', 'invalid-email')).toBe('Por favor, ingresa un correo electrónico válido.');
    });

    test('debe retornar cadena vacía cuando ambos campos son válidos', () => {
      expect(getValidationError('Juan', 'test@example.com')).toBe('');
      expect(getValidationError('María López', 'maria@example.org')).toBe('');
    });

    test('debe priorizar el error de nombre sobre el de email', () => {
      expect(getValidationError('', 'invalid-email')).toBe('Por favor, ingresa tu nombre.');
    });
  });
});