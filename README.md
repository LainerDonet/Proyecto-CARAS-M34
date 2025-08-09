# Documentación de Testing - Proyecto CARAS

## Estructura de Pruebas

```
src/
├── tests/
│   ├── utils/
│   │   └── testUtils.tsx              # Utilidades compartidas para testing
│   ├── integration/
│   │   └── LandingPage.integration.test.tsx  # Pruebas de integración
│   ├── performance/
│   │   └── Performance.test.tsx       # Pruebas de rendimiento
│   ├── snapshots/
│   │   └── Components.snapshot.test.tsx      # Pruebas de snapshot
│   ├── validation.test.ts             # Pruebas de utilidades de validación
│   ├── Header.test.tsx               # Pruebas unitarias del Header
│   ├── SubscriptionForm.test.tsx     # Pruebas unitarias del formulario
│   ├── FeaturedSection.test.tsx      # Pruebas unitarias de beneficios
│   ├── Testimonials.test.tsx         # Pruebas unitarias de testimonios
│   └── Footer.test.tsx               # Pruebas unitarias del Footer
├── utils/
│   └── validation.ts                 # Utilidades de validación extraídas
└── setupTests.ts                     # Configuración global de Jest
```

## Tipos de Pruebas Implementadas

### 1. Pruebas Unitarias
- **Header**: Verificación de renderizado de logo, títulos y estructura HTML
- **SubscriptionForm**: Validación de campos, manejo de errores, mensajes de éxito
- **FeaturedSection**: Renderizado de beneficios, imágenes y contenido dinámico
- **Testimonials**: Verificación de testimonios, avatares y estructura de datos
- **Footer**: Enlaces de redes sociales, información de contacto y accesibilidad

### 2. Pruebas de Validación
- Validación de email con diferentes formatos
- Validación de nombre (campos vacíos y espacios)
- Función de validación combinada con priorización de errores

### 3. Pruebas de Integración
- Flujo completo de suscripción
- Interacción entre componentes
- Manejo de estados globales
- Navegación y estructura semántica

### 4. Pruebas de Rendimiento
- Tiempo de renderizado inicial
- Manejo de múltiples interacciones
- Limpieza de memoria y timers
- Escalabilidad con datos dinámicos

### 5. Pruebas de Snapshot
- Verificación de cambios inesperados en la UI
- Snapshots de todos los componentes individuales
- Snapshot de la aplicación completa

## Comandos de Testing

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas con coverage
npm run test:coverage

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas para CI/CD
npm run test:ci

# Ejecutar pruebas específicas
npm test -- Header.test.tsx

# Ejecutar pruebas con patrón específico
npm test -- --testNamePattern="debe renderizar"

# Actualizar snapshots
npm test -- --updateSnapshot
```

## Cobertura de Código

### Objetivos de Cobertura
- **Líneas**: 80% mínimo
- **Funciones**: 80% mínimo
- **Ramas**: 80% mínimo
- **Declaraciones**: 80% mínimo

### Archivos Excluidos de Cobertura
- `src/index.tsx` - Punto de entrada de la aplicación
- `src/reportWebVitals.ts` - Utilidad de métricas
- `src/setupTests.ts` - Configuración de pruebas
- `src/react-app-env.d.ts` - Tipos de React

## Casos de Prueba Principales

### SubscriptionForm
- ✅ Renderizado de elementos del formulario
- ✅ Validación de campos vacíos
- ✅ Validación de formato de email
- ✅ Manejo de mensajes de error y éxito
- ✅ Limpieza de campos después de envío exitoso
- ✅ Timeout de mensajes de éxito

### Header
- ✅ Renderizado de logo con alt text
- ✅ Títulos y subtítulos
- ✅ Estructura semántica correcta

### FeaturedSection
- ✅ Renderizado de todos los beneficios
- ✅ Imágenes con alt text apropiado
- ✅ Contenido dinámico basado en arrays

### Testimonials
- ✅ Renderizado de testimonios y autores
- ✅ Avatares con texto alternativo
- ✅ Correspondencia correcta entre datos

### Footer
- ✅ Enlaces de redes sociales con URLs correctas
- ✅ Información de contacto
- ✅ Atributos de seguridad (_blank, noopener noreferrer)

## Mejores Prácticas Implementadas

### 1. Mocking
- Todas las imágenes están mockeadas para evitar errores de carga
- Timers mockeados para control de timeouts
- Console.error mockeado para capturar errores inesperados

### 2. Data Test IDs
- Uso consistente de `data-testid` para elementos interactivos
- Evita dependencia de textos que pueden cambiar

### 3. Accesibilidad
- Verificación de roles semánticos
- Comprobación de jerarquía de encabezados
- Validación de texto alternativo en imágenes

### 4. Estados y Efectos
- Pruebas de manejo de timers con `jest.useFakeTimers()`
- Verificación de limpieza de efectos
- Manejo apropiado de estados asíncronos

### 5. Validación de Datos
- Funciones de validación extraídas para reutilización
- Pruebas exhaustivas de casos edge
- Manejo de espacios en blanco y caracteres especiales

## Ejecución y Análisis

Para ejecutar todas las pruebas y obtener un reporte de cobertura completo:

```bash
npm run test:coverage
```

Este comando generará:
- Reporte de cobertura en la terminal
- Archivo HTML detallado en `coverage/lcov-report/index.html`
- Archivo LCOV para integración con herramientas de CI/CD

## Integración Continua

Las pruebas están configuradas para ejecutarse en entornos de CI/CD con:
- Modo silencioso para logs limpios
- Cobertura automática
- Salida en formato estándar para herramientas de análisis