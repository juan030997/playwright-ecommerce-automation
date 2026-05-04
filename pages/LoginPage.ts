import { Page, expect } from '@playwright/test';

/**
 * Page Object: Página de login de Sauce Demo
 * URL: https://www.saucedemo.com/
 */
export class LoginPage {
  readonly page: Page;

  // Locators declarados como constantes privadas para fácil mantenimiento
  private readonly usernameInput = '#user-name';
  private readonly passwordInput = '#password';
  private readonly loginButton = '#login-button';
  private readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    this.page = page;
  }

  /** Navega a la página de login */
  async goto() {
    await this.page.goto('/');
    await expect(this.page.locator(this.loginButton)).toBeVisible();
  }

  /** Rellena credenciales y hace click en el botón de login */
  async login(username: string, password: string) {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }

  /** Retorna el texto del mensaje de error visible */
  async getErrorMessage(): Promise<string> {
    return this.page.locator(this.errorMessage).innerText();
  }

  /** Afirma que el mensaje de error es visible */
  async assertErrorVisible() {
    await expect(this.page.locator(this.errorMessage)).toBeVisible();
  }
}
