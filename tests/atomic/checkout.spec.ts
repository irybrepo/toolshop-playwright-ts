import { expect, test } from "@playwright/test";
import { CartPage } from "../../pages/CartPage";
import { CheckoutPage } from "../../pages/CheckoutPage";
import { ProductPage } from "../../pages/ProductPage";

test.describe("E-commerce page abstractions", () => {
  test("updates product quantity and clicks add to cart", async ({ page }) => {
    const productPage = new ProductPage(page);

    await page.setContent(`
      <h1 data-test="product-name">Combination Pliers</h1>
      <span data-test="unit-price">14.15</span>
      <input data-test="quantity" type="number" value="1" />
      <button data-test="add-to-cart" type="button">Add to cart</button>
    `);

    await productPage.addToCart(3);
    await expect(productPage.quantityInput).toHaveValue("3");
  });

  test("reads cart items and fills checkout shipping address", async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await page.setContent(`
      <span data-test="product-title">Combination Pliers</span>
      <span data-test="cart-total">$42.45</span>
      <button data-test="proceed-1" type="button">Proceed</button>

      <input data-test="street" />
      <input data-test="city" />
      <input data-test="state" />
      <input data-test="country" />
      <input data-test="postal_code" />
      <button data-test="proceed-3" type="button">Proceed</button>
    `);

    expect(await cartPage.getCartItemTitles()).toEqual(["Combination Pliers"]);

    await checkoutPage.fillShippingAddress({
      street: "Main Street 10",
      city: "Kyiv",
      state: "Kyiv Oblast",
      country: "Ukraine",
      postalCode: "01001",
    });

    await expect(checkoutPage.cityInput).toHaveValue("Kyiv");
    await expect(checkoutPage.postalCodeInput).toHaveValue("01001");
  });
});
