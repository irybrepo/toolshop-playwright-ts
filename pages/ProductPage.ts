import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  readonly productName: Locator;
  readonly unitPrice: Locator;
  readonly quantityInput: Locator;
  readonly increaseQuantityButton: Locator;
  readonly addToCartButton: Locator;
  readonly toastAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.getByTestId("product-name");
    this.unitPrice = page.getByTestId("unit-price");
    this.quantityInput = page.getByTestId("quantity");
    this.increaseQuantityButton = page.getByTestId("increase-quantity");
    this.addToCartButton = page.getByTestId("add-to-cart");
    this.toastAlert = page.getByRole("alert");
  }

  async setQuantity(amount: number): Promise<void> {
    await this.quantityInput.fill(String(amount));
  }

  async addToCart(amount?: number): Promise<void> {
    if (amount !== undefined) {
      await this.setQuantity(amount);
    }
    await this.addToCartButton.click();
  }
}
