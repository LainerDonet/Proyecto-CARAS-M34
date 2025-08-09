// jest.config.js
module.exports = {
  // Hereda la configuración base de Create React App
  preset: 'react-scripts',
  
  // Configuración de cobertura
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
    '!src/reportWebVitals.ts',
    '!src/setupTests.ts',
    '!src/react-app-env.d.ts'
  ],
  
  // Umbrales de cobertura
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    },
    // Umbrales específicos por archivo si es necesario
    './src/components/SubscriptionForm/index.tsx': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90
    },
    './src/utils/validation.ts': {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100
    }
  },
  
  // Formatos de reporte de cobertura
  coverageReporters: [
    'text',
    'lcov',
    'html',
    'json-summary'
  ],
  
  // Patrones de archivos de prueba
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.(test|spec).{js,jsx,ts,tsx}',
    '<rootDir>/src/tests/**/*.{js,jsx,ts,tsx}'
  ],
  
  // Directorio de salida para cobertura
  coverageDirectory: 'coverage',
  
  // Configuración de ambiente de pruebas
  testEnvironment: 'jsdom',
  
  // Archivos de configuración de pruebas
  setupFilesAfterEnv: [
    '<rootDir>/src/setupTests.ts'
  ],
  
  // Transformaciones de módulos
  moduleNameMapping: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/src/tests/__mocks__/fileMock.js'
  },
  
  // Configuración para módulos de transformación
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['babel-jest', {
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }],
        '@babel/preset-typescript'
      ]
    }]
  },
  
  // Configuración para watchman (opcional)
  watchman: true,
  
  // Configuración de timeout para pruebas
  testTimeout: 10000,
  
  // Configuración para pruebas en paralelo
  maxWorkers: '50%',
  
  // Archivos a ignorar en watch mode
  watchPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/build/',
    '<rootDir>/coverage/'
  ],
  
  // Configuración de reporters
  reporters: [
    'default',
    ['jest-junit', {
      outputDirectory: './coverage',
      outputName: 'junit.xml'
    }]
  ],
  
  // Configuración para debugging
  verbose: true,
  
  // Limpiar mocks automáticamente
  clearMocks: true,
  
  // Restaurar mocks automáticamente
  restoreMocks: true
};