import { Page, expect } from '@playwright/test';

/**
 * Page Object: Flujo de checkout (Step 1 y Step 2)
 *
 * Step 1 — Datos de envío: /checkout-step-one.html
 * Step 2 — Resumen del pedido: /checkout-step-two.html
 */
export class CheckoutPage {
  readonly page: Page;

  // Step 1 — Formulario de envío
  private readonly firstNameInput = '#first-name';
  private readonly lastNameInput = '#last-name';
  private readonly postalCodeInput = '#postal-code';
  private readonly continueButton = '#continue';
  private readonly stepOneError = '[data-test="error"]';

  // Step 2 — Resumen del pedido
  private readonly finishButton = '#finish';
  private readonly summaryItem = '.cart_item';
  private readonly itemTotal = '.summary_subtotal_label';
  private readonly taxLabel = '.summary_tax_label';
  private readonly totalLabel = '.summary_total_label';

  constructor(page: Page) {
    this.page = page;
  }

  /** Verifica que estamos en el step 1 (datos de envío) */
  async assertOnCheckoutStepOne() {
    await expect(this.page).toHaveURL('/checkout-step-one.html');
  }

  /** Verifica que estamos en el step 2 (resumen) */
  async assertOnCheckoutStepTwo() {
    await expect(this.page).toHaveURL('/checkout-step-two.html');
  }

  /**
   * Rellena el formulario de envío y avanza al step 2.
   * Si se pasan strings vacíos, Playwright los enviará vacíos
   * para validar el comportamiento de error.
   */
  async fillShippingInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator(this.firstNameInput).fill(firstName);
    await this.page.locator(this.lastNameInput).fill(lastName);
    await this.page.locator(this.postalCodeInput).fill(postalCode);
    await this.page.locator(this.continueButton).click();
  }

  /** Número de items en el resumen del pedido */
  async getSummaryItemCount(): Promise<number> {
    return this.page.locator(this.summaryItem).count();
  }

  /** Texto del subtotal (antes de impuestos) */
  async getItemTotal(): Promise<string> {
    return this.page.locator(this.itemTotal).innerText();
  }

  /** Texto del total final (con impuestos) */
  async getTotalWithTax(): Promise<string> {
    return this.page.locator(this.totalLabel).innerText();
  }

  /** Finaliza el pedido */
  async finishOrder() {
    await this.page.locator(this.finishButton).click();
  }

  /** Verifica que aparece un error en el step 1 */
  async assertStepOneError() {
    await expect(this.page.locator(this.stepOneError)).toBeVisible();
  }
}
