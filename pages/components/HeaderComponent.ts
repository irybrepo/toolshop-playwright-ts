import { Locator, Page } from "@playwright/test";

export class HeaderComponent {
  readonly homeLink: Locator;
  readonly signInLink: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = this.page.getByTestId("nav-home");
    this.signInLink = this.page.getByTestId("nav-sign-in");
    this.cartLink = this.page.getByTestId("nav-cart");
    this.cartQuantity = this.page.getByTestId("cart-quantity");
  }

  async goToHome(): Promise<void> {
    await this.homeLink.click();
  }

  async goToSignIn(): Promise<void> {
    await this.signInLink.click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartCount(): Promise<number> {
    const isVisible = await this.cartQuantity.isVisible();
    if (!isVisible) {
      return 0;
    }
    const text = await this.cartQuantity.textContent();
    return Number(text?.trim() || 0);
  }
}
