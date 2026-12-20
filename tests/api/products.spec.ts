import { APIRequestContext } from "@playwright/test";
import { ProductsApiClient, isProductDto } from "../../api/ProductsApiClient";
import { expect, test } from "../../fixtures/pages";

test.describe("ProductsApiClient contract validation", () => {
  test("accepts valid ProductDto payload", () => {
    const validProduct = {
      id: "01J8PRODUCT001",
      name: "Combination Pliers",
      price: 14.15,
      in_stock: true,
    };

    expect(isProductDto(validProduct)).toBe(true);
  });

  test("rejects payload when price is returned as string instead of number", () => {
    const malformedProduct = {
      id: "01J8PRODUCT001",
      name: "Combination Pliers",
      price: "14.15",
      in_stock: true,
    };

    expect(isProductDto(malformedProduct)).toBe(false);
  });

  test("getProductById parses and validates valid response payload", async () => {
    const stubRequest = {
      get: async () => ({
        ok: () => true,
        json: async () => ({
          id: "01J8PRODUCT001",
          name: "Claw Hammer",
          price: 12.5,
          in_stock: true,
        }),
      }),
    } as unknown as APIRequestContext;

    const client = new ProductsApiClient(stubRequest);
    const product = await client.getProductById("01J8PRODUCT001");

    expect(product).toEqual({
      id: "01J8PRODUCT001",
      name: "Claw Hammer",
      price: 12.5,
      in_stock: true,
    });
  });

  test("getProductById throws descriptive error on invalid contract", async () => {
    const stubRequest = {
      get: async () => ({
        ok: () => true,
        json: async () => ({
          id: "01J8PRODUCT001",
          name: "Claw Hammer",
          price: "12.50",
          in_stock: true,
        }),
      }),
    } as unknown as APIRequestContext;

    const client = new ProductsApiClient(stubRequest);

    await expect(client.getProductById("01J8PRODUCT001")).rejects.toThrow(
      "Invalid ProductDto contract received for product 01J8PRODUCT001",
    );
  });
});
