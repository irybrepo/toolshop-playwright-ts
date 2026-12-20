import { expect, test } from "../../fixtures/pages";

const MOCK_SHOP_HTML = `
  <main>
    <section id="catalog">
      <input data-test="search-query" type="text" />
      <button data-test="search-submit" type="button">Search</button>
      <h5 data-test="product-name">Claw Hammer</h5>
    </section>

    <section id="product">
      <span data-test="unit-price">12.50</span>
      <input data-test="quantity" type="number" value="1" />
      <button data-test="add-to-cart" type="button">Add to cart</button>
    </section>

    <section id="cart">
      <span data-test="product-title">Claw Hammer</span>
      <span data-test="cart-total">$25.00</span>
      <button data-test="proceed-1" type="button">Proceed to checkout</button>
    </section>

    <section id="checkout">
      <input data-test="street" />
      <input data-test="city" />
      <input data-test="state" />
      <input data-test="country" />
      <input data-test="postal_code" />
      <button data-test="proceed-3" type="button">Proceed to payment</button>

      <select data-test="payment-method">
        <option value="bank-transfer">Bank Transfer</option>
        <option value="cash-on-delivery">Cash on Delivery</option>
      </select>
      <button
        data-test="finish"
        type="button"
        onclick="document.querySelector('[data-test=payment-success-message]').textContent = 'Payment was successful'"
      >
        Confirm
      </button>
      <div data-test="payment-success-message"></div>
    </section>
  </main>
`;

test.describe("E2E purchase flow via custom fixtures", () => {
  test("completes full product selection and checkout flow", async ({
    page,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    await page.setContent(MOCK_SHOP_HTML);

    await homePage.searchProduct("Claw Hammer");
    expect(await homePage.getProductTitles()).toContain("Claw Hammer");

    await productPage.addToCart(2);
    await expect(productPage.quantityInput).toHaveValue("2");

    expect(await cartPage.getCartItemTitles()).toEqual(["Claw Hammer"]);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillShippingAddress({
      street: "Soborna Street 24",
      city: "Vinnytsia",
      state: "Vinnytsia Oblast",
      country: "Ukraine",
      postalCode: "21000",
    });

    await checkoutPage.selectPaymentAndConfirm("bank-transfer");
    await expect(checkoutPage.orderSuccessMessage).toHaveText("Payment was successful");
  });
});
