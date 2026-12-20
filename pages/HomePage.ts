import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly productTitles: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByTestId("search-query");
    this.searchButton = page.getByTestId("search-submit");
    this.resetButton = page.getByTestId("search-reset");
    this.productTitles = page.getByTestId("product-name");
  }

  async searchProduct(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async resetSearch(): Promise<void> {
    await this.resetButton.click();
  }

  async filterByCategory(categoryName: string): Promise<void> {
    await this.page.getByLabel(categoryName).check();
  }

  async filterByBrand(brandName: string): Promise<void> {
    await this.page.getByLabel(brandName).check();
  }

  async getProductTitles(): Promise<string[]> {
    const rawTitles = await this.productTitles.allTextContents();
    return rawTitles.map((title) => title.trim());
  }

  async openProductByName(productName: string): Promise<void> {
    await this.productTitles.filter({ hasText: productName }).first().click();
  }
}
