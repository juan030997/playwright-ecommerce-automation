/**
 * Constantes reutilizables en todos los tests.
 * Centralizar estos valores evita duplicación y facilita el mantenimiento.
 */

/** Usuarios disponibles en Sauce Demo */
export const USERS = {
  /** Usuario estándar — todos los tests de happy path */
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  /** Usuario bloqueado — para test negativo de login */
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  /** Usuario con imágenes rotas — para pruebas de UI */
  problemUser: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  /** Usuario con delays simulados — para pruebas de performance */
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
} as const;

/** Nombres exactos de los productos en el catálogo */
export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  tShirtRed: 'Test.allTheThings() T-Shirt (Red)',
} as const;

/** Datos de cliente para el formulario de envío */
export const CUSTOMER = {
  firstName: 'Juan',
  lastName: 'García',
  postalCode: '10001',
} as const;
