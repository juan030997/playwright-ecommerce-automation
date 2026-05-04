# E2E Test Automation Framework with Playwright (E-commerce)

## Overview

End-to-end test automation framework for an e-commerce application using Playwright and TypeScript.

This project demonstrates:

- Scalable test architecture using Page Object Model (POM)
- Reliable E2E test coverage for critical user flows
- Parallel execution and test optimization
- Robust validation of positive and negative scenarios

Proyecto de automatización de pruebas End-to-End para un sitio e-commerce, desarrollado con **Playwright + TypeScript** aplicando el patrón **Page Object Model (POM)**.

## 📊 Results

- 100% test pass rate (10/10 tests)
- Full coverage of checkout flow (login → cart → checkout → confirmation)
- Improved maintainability using Page Object Model
- Reduced test flakiness using Playwright auto-waiting

---

## Demo

Sitio automatizado: [saucedemo.com](https://www.saucedemo.com)

**10/10 tests pasan** — flujo completo de compra automatizado sin intervención manual.

---

## Estructura del proyecto

```
playwright-saucedemo/
├── pages/
│   ├── LoginPage.ts              # Page Object: formulario de login
│   ├── InventoryPage.ts          # Page Object: catálogo de productos
│   ├── CartPage.ts               # Page Object: carrito de compras
│   ├── CheckoutPage.ts           # Page Object: formulario y resumen de envío
│   └── CheckoutCompletePage.ts   # Page Object: confirmación de orden
├── tests/
│   ├── login.spec.ts             # Tests del flujo de autenticación
│   └── e2e-checkout.spec.ts      # Tests E2E del flujo completo de compra
├── utils/
│   └── helpers.ts                # Constantes: usuarios, productos, cliente
├── playwright.config.ts          # Configuración de Playwright
├── tsconfig.json
└── package.json
```

---

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

---

## Instalación

```bash
# 1. Clona o copia el proyecto
cd playwright-linkedin

# 2. Instala dependencias
npm install

# 3. Instala los navegadores de Playwright
npx playwright install chromium
```

---

## Ejecución de tests

### Todos los tests con navegador visible

```bash
npx playwright test --headed
```

### Solo tests de login

```bash
npx playwright test tests/login.spec.ts --headed
```

### Solo tests de compra E2E

```bash
npx playwright test tests/e2e-checkout.spec.ts --headed
```

### Interfaz visual interactiva (recomendado)

```bash
npx playwright test --ui
```

### Ver reporte HTML con resultados

```bash
npx playwright show-report
```

### Modo debug (paso a paso)

```bash
npx playwright test --debug
```

---

## Tests incluidos

### Login (`tests/login.spec.ts`) — 5 tests

| Test                    | Tipo        | Descripción                                                  |
| ----------------------- | ----------- | ------------------------------------------------------------ |
| Inicio de sesión válido | ✅ Positivo | Login con `standard_user` y verifica redirección al catálogo |
| Usuario bloqueado       | ❌ Negativo | Verifica mensaje de error con `locked_out_user`              |
| Credenciales inválidas  | ❌ Negativo | Verifica error con usuario y contraseña incorrectos          |
| Usuario vacío           | ❌ Negativo | Verifica error cuando el campo usuario está vacío            |
| Contraseña vacía        | ❌ Negativo | Verifica error cuando el campo contraseña está vacío         |

### Compra E2E (`tests/e2e-checkout.spec.ts`) — 5 tests

| Test                           | Tipo        | Descripción                                                |
| ------------------------------ | ----------- | ---------------------------------------------------------- |
| Compra con un producto         | ✅ Positivo | Login → carrito → checkout → "Thank you for your order!"   |
| Compra con múltiples productos | ✅ Positivo | Agrega 3 productos y completa el flujo                     |
| Seguir comprando               | ✅ Positivo | Vuelve al catálogo desde el carrito y agrega más productos |
| Volver al catálogo             | ✅ Positivo | Desde la confirmación navega de vuelta a productos         |
| Campos vacíos en checkout      | ❌ Negativo | Verifica error si el formulario de envío está vacío        |

---

## Buenas prácticas aplicadas

- **Page Object Model (POM)** — cada página tiene su propia clase con locators y métodos
- **Sin timeouts hardcodeados** — usa esperas inteligentes de Playwright (`waitForSelector`, `waitForURL`)
- **Screenshots automáticos** en caso de fallo
- **Video grabado** en el primer reintento para debug
- **Constantes centralizadas** en `utils/helpers.ts` para fácil mantenimiento
- **Tests paralelos** para mayor velocidad de ejecución
- **Casos negativos** para validar el manejo de errores de la aplicación
- **Reporte HTML** generado automáticamente tras cada ejecución

---

## Credenciales de prueba (públicas de Sauce Demo)

| Usuario                   | Contraseña     | Tipo                         |
| ------------------------- | -------------- | ---------------------------- |
| `standard_user`           | `secret_sauce` | Usuario estándar             |
| `locked_out_user`         | `secret_sauce` | Usuario bloqueado            |
| `problem_user`            | `secret_sauce` | Usuario con imágenes rotas   |
| `performance_glitch_user` | `secret_sauce` | Usuario con delays simulados |

---

## Tech Stack

- [Playwright](https://playwright.dev/) v1.43
- TypeScript v5.4
- Node.js v18+
- Page Object Model (POM)

---

## Licencia

MIT
