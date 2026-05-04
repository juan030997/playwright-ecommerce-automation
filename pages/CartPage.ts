import { Page, expect } from '@playwright/test';

/**
 * Page Object: Página del carrito de compras
 * URL: https://www.saucedemo.com/cart.html
 */
export class CartPage {
  readonly page: Page;

  private readonly pageTitle = '.title';
  private readonly cartItem = '.cart_item';
  private readonly itemName = '.inventory_item_name';
  private readonly checkoutButton = '#checkout';
  private readonly continueShoppingButton = '#continue-shopping';

  constructor(page: Page) {
    this.page = page;
  }

  /** Verifica que estamos en la página del carrito */
  async assertOnCartPage() {
    await expect(this.page).toHaveURL('/cart.html');
    await expect(this.page.locator(this.pageTitle)).toHaveText('Your Cart');
  }

  /** Retorna el número de productos en el carrito */
  async getCartItemCount(): Promise<number> {
    return this.page.locator(this.cartItem).count();
  }

  /** Retorna los nombres de todos los items en el carrito */
  async getItemNames(): Promise<string[]> {
    return this.page.locator(this.itemName).allInnerTexts();
  }

  /** Afirma que un producto específico está en el carrito */
  async assertItemInCart(productName: string) {
    await expect(
      this.page.locator(this.itemName, { hasText: productName })
    ).toBeVisible();
  }

  /** Navega al checkout */
  async proceedToCheckout() {
    await this.page.locator(this.checkoutButton).click();
  }

  /** Vuelve al catálogo para seguir comprando */
  async continueShopping() {
    await this.page.locator(this.continueShoppingButton).click();
  }
}
