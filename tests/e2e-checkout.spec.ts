import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { USERS, PRODUCTS, CUSTOMER } from '../utils/helpers';

/**
 * Suite: Flujo E2E de compra
 * Cubre el recorrido completo: login → carrito → checkout → confirmación.
 * Todos los tests parten desde una sesión autenticada.
 */
test.describe('E2E — Flujo completo de compra', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let completePage: CheckoutCompletePage;

  // Inicializar page objects y realizar login antes de cada test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    completePage = new CheckoutCompletePage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.assertOnInventoryPage();
  });

  // ─── HAPPY PATH ───────────────────────────────────────────────────────────

  test('debe completar el flujo de compra con un producto', async () => {
    // 1. Agregar producto al carrito
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    expect(await inventoryPage.getCartCount()).toBe(1);

    // 2. Verificar producto en carrito
    await inventoryPage.goToCart();
    await cartPage.assertOnCartPage();
    await cartPage.assertItemInCart(PRODUCTS.backpack);
    expect(await cartPage.getCartItemCount()).toBe(1);

    // 3. Rellenar datos de envío
    await cartPage.proceedToCheckout();
    await checkoutPage.assertOnCheckoutStepOne();
    await checkoutPage.fillShippingInfo(
      CUSTOMER.firstName,
      CUSTOMER.lastName,
      CUSTOMER.postalCode
    );

    // 4. Validar resumen del pedido
    await checkoutPage.assertOnCheckoutStepTwo();
    expect(await checkoutPage.getSummaryItemCount()).toBe(1);

    // 5. Confirmar compra
    await checkoutPage.finishOrder();
    await completePage.assertOrderComplete();
  });

  test('debe completar el flujo de compra con múltiples productos', async () => {
    // 1. Agregar 3 productos distintos
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.addProductToCart(PRODUCTS.boltTShirt);
    expect(await inventoryPage.getCartCount()).toBe(3);

    // 2. Verificar los 3 productos en carrito
    await inventoryPage.goToCart();
    await cartPage.assertOnCartPage();
    await cartPage.assertItemInCart(PRODUCTS.backpack);
    await cartPage.assertItemInCart(PRODUCTS.bikeLight);
    await cartPage.assertItemInCart(PRODUCTS.boltTShirt);
    expect(await cartPage.getCartItemCount()).toBe(3);

    // 3. Checkout completo
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo(
      CUSTOMER.firstName,
      CUSTOMER.lastName,
      CUSTOMER.postalCode
    );

    // 4. El resumen debe mostrar los 3 items
    await checkoutPage.assertOnCheckoutStepTwo();
    expect(await checkoutPage.getSummaryItemCount()).toBe(3);

    await checkoutPage.finishOrder();
    await completePage.assertOrderComplete();
  });

  test('debe permitir seguir comprando y luego finalizar', async () => {
    // Agregar un producto, volver al catálogo y agregar otro
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.assertOnCartPage();

    await cartPage.continueShopping();
    await inventoryPage.assertOnInventoryPage();

    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    expect(await inventoryPage.getCartCount()).toBe(2);

    // Completar compra con los 2 productos
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo(
      CUSTOMER.firstName,
      CUSTOMER.lastName,
      CUSTOMER.postalCode
    );
    await checkoutPage.finishOrder();
    await completePage.assertOrderComplete();
  });

  test('debe volver al catálogo desde la página de confirmación', async () => {
    // Flujo completo y verificar que el botón "Back" funciona
    await inventoryPage.addProductToCart(PRODUCTS.onesie);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo(
      CUSTOMER.firstName,
      CUSTOMER.lastName,
      CUSTOMER.postalCode
    );
    await checkoutPage.finishOrder();
    await completePage.assertOrderComplete();

    // Verificar mensaje de éxito y volver al catálogo
    const successMsg = await completePage.getSuccessMessage();
    expect(successMsg).toContain('Your order has been dispatched');

    await completePage.backToProducts();
    await inventoryPage.assertOnInventoryPage();
  });

  // ─── NEGATIVE TESTS ───────────────────────────────────────────────────────

  test('[negativo] debe mostrar error en checkout si los campos están vacíos', async () => {
    // Setup: llegar al formulario de envío
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.assertOnCheckoutStepOne();

    // Intentar continuar sin datos — debe mostrar error
    await checkoutPage.fillShippingInfo('', '', '');
    await checkoutPage.assertStepOneError();
  });
});
