import { Page, expect } from '@playwright/test';

/**
 * Page Object: Página de inventario / catálogo de productos
 * URL: https://www.saucedemo.com/inventory.html
 */
export class InventoryPage {
  readonly page: Page;

  private readonly pageTitle = '.title';
  private readonly inventoryItem = '.inventory_item';
  private readonly itemName = '.inventory_item_name';
  private readonly addToCartBtn = '.btn_inventory';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly cartIcon = '.shopping_cart_link';

  constructor(page: Page) {
    this.page = page;
  }

  /** Verifica que estamos en la página de productos */
  async assertOnInventoryPage() {
    await expect(this.page).toHaveURL('/inventory.html');
    await expect(this.page.locator(this.pageTitle)).toHaveText('Products');
  }

  /**
   * Agrega un producto al carrito buscándolo por nombre exacto.
   * Usa filter() para localizar el item correcto dentro del listado.
   */
  async addProductToCart(productName: string) {
    const product = this.page
      .locator(this.inventoryItem)
      .filter({ has: this.page.locator(this.itemName, { hasText: productName }) });

    await product.locator('button').click();
  }

  /** Retorna la cantidad de items en el ícono del carrito */
  async getCartCount(): Promise<number> {
    const badge = this.page.locator(this.cartBadge);
    if (await badge.isVisible()) {
      return parseInt(await badge.innerText(), 10);
    }
    return 0;
  }

  /** Retorna los nombres de todos los productos en pantalla */
  async getProductNames(): Promise<string[]> {
    return this.page.locator(this.itemName).allInnerTexts();
  }

  /** Navega al carrito */
  async goToCart() {
    await this.page.locator(this.cartIcon).click();
  }
}
