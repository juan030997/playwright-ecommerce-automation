import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { USERS } from '../utils/helpers';

/**
 * Suite: Login
 * Cubre el formulario de autenticación con casos positivos y negativos.
 */
test.describe('Login — Sauce Demo', () => {
  let loginPage: LoginPage;

  // Navegar a login antes de cada test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // ─── HAPPY PATH ───────────────────────────────────────────────────────────

  test('debe iniciar sesión con credenciales válidas', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(USERS.standard.username, USERS.standard.password);

    // Verificar redirección exitosa al catálogo de productos
    await inventoryPage.assertOnInventoryPage();
  });

  // ─── NEGATIVE TESTS ───────────────────────────────────────────────────────

  test('[negativo] debe mostrar error con usuario bloqueado', async () => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await loginPage.assertErrorVisible();
    expect(await loginPage.getErrorMessage()).toContain('locked out');
  });

  test('[negativo] debe mostrar error con credenciales inválidas', async () => {
    await loginPage.login('usuario_invalido', 'contraseña_incorrecta');

    await loginPage.assertErrorVisible();
    expect(await loginPage.getErrorMessage()).toContain(
      'Username and password do not match'
    );
  });

  test('[negativo] debe mostrar error cuando el usuario está vacío', async () => {
    await loginPage.login('', USERS.standard.password);

    await loginPage.assertErrorVisible();
    expect(await loginPage.getErrorMessage()).toContain('Username is required');
  });

  test('[negativo] debe mostrar error cuando la contraseña está vacía', async () => {
    await loginPage.login(USERS.standard.username, '');

    await loginPage.assertErrorVisible();
    expect(await loginPage.getErrorMessage()).toContain('Password is required');
  });
});
