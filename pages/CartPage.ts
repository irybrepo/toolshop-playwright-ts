import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  readonly productTitles: Locator;
  readonly cartTotal: Locator;
  readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitles = page.getByTestId("product-title");
    this.cartTotal = page.getByTestId("cart-total");
    this.proceedButton = page.getByTestId("proceed-1");
  }

  async getCartItemTitles(): Promise<string[]> {
    const rawTitles = await this.productTitles.allTextContents();
    return rawTitles.map((title) => title.trim());
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedButton.click();
  }
}
