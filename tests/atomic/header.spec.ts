import { expect, test } from "@playwright/test";
import { BasePage } from "../../pages/BasePage";

class TestPage extends BasePage {}

const HEADER_HTML = `
  <nav>
    <a data-test="nav-home" href="/">Home</a>
    <a data-test="nav-sign-in" href="/auth/login">Sign in</a>
    <a data-test="nav-cart" href="/checkout">
      <span data-test="cart-quantity">2</span>
    </a>
  </nav>
`;

test.describe("HeaderComponent and BasePage", () => {
  test("exposes navigation locators and cart count through BasePage", async ({ page }) => {
    const testPage = new TestPage(page);

    await page.setContent(HEADER_HTML);

    await expect(testPage.header.homeLink).toBeVisible();
    await expect(testPage.header.signInLink).toBeVisible();
    await expect(testPage.header.cartLink).toBeVisible();
    expect(await testPage.header.getCartCount()).toBe(2);
  });
});
