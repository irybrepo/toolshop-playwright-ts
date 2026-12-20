import { expect, test } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";

const CATALOG_HTML = `
  <main>
    <input data-test="search-query" type="text" />
    <button data-test="search-submit" type="button">Search</button>
    <button data-test="search-reset" type="button">X</button>
    <label><input type="checkbox" /> Hand Tools</label>
    <label><input type="checkbox" /> ForgeFlex Tools</label>
    <div class="products">
      <a href="/product/1"><h5 data-test="product-name">Claw Hammer</h5></a>
      <a href="/product/2"><h5 data-test="product-name">Bolt Cutters</h5></a>
    </div>
  </main>
`;

test.describe("HomePage catalog abstractions", () => {
  test("reads product titles and fills search controls", async ({ page }) => {
    const homePage = new HomePage(page);

    await page.setContent(CATALOG_HTML);

    const titles = await homePage.getProductTitles();
    expect(titles).toEqual(["Claw Hammer", "Bolt Cutters"]);

    await homePage.searchProduct("Hammer");
    await expect(homePage.searchInput).toHaveValue("Hammer");
  });

  test("checks category and brand filter checkboxes", async ({ page }) => {
    const homePage = new HomePage(page);

    await page.setContent(CATALOG_HTML);

    await homePage.filterByCategory("Hand Tools");
    await homePage.filterByBrand("ForgeFlex Tools");

    await expect(page.getByLabel("Hand Tools")).toBeChecked();
    await expect(page.getByLabel("ForgeFlex Tools")).toBeChecked();
  });
});
