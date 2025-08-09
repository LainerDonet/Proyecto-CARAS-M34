export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validateName = (name: string): boolean => {
  return name.trim().length > 0;
};

export const getValidationError = (name: string, email: string): string => {
  if (!validateName(name)) {
    return 'Por favor, ingresa tu nombre.';
  }
  
  if (!validateEmail(email)) {
    return 'Por favor, ingresa un correo electrónico válido.';
  }
  
  return '';
};