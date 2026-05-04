import { Page, expect } from '@playwright/test';

/**
 * Page Object: Página de confirmación de pedido
 * URL: https://www.saucedemo.com/checkout-complete.html
 */
export class CheckoutCompletePage {
  readonly page: Page;

  private readonly successHeader = '.complete-header';
  private readonly successText = '.complete-text';
  private readonly ponyExpressImage = '.pony_express';
  private readonly backToProductsButton = '#back-to-products';

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verifica que el pedido se completó correctamente:
   * - URL correcta
   * - Mensaje de éxito visible
   * - Imagen de confirmación visible
   */
  async assertOrderComplete() {
    await expect(this.page).toHaveURL('/checkout-complete.html');
    await expect(this.page.locator(this.successHeader)).toHaveText(
      'Thank you for your order!'
    );
    await expect(this.page.locator(this.ponyExpressImage)).toBeVisible();
  }

  /** Retorna el texto del mensaje de confirmación */
  async getSuccessMessage(): Promise<string> {
    return this.page.locator(this.successText).innerText();
  }

  /** Vuelve al catálogo de productos */
  async backToProducts() {
    await this.page.locator(this.backToProductsButton).click();
  }
}
