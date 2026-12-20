import { APIRequestContext, expect } from "@playwright/test";

export interface ProductDto {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
}

export function isProductDto(payload: unknown): payload is ProductDto {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }

  const candidate = payload as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.in_stock === "boolean"
  );
}

export class ProductsApiClient {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl = "https://practicesoftwaretesting.com") {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  async getProductById(productId: string): Promise<ProductDto> {
    const response = await this.request.get(`${this.baseUrl}/products/${productId}`);
    expect(response.ok()).toBeTruthy();

    const body: unknown = await response.json();
    if (!isProductDto(body)) {
      throw new Error(`Invalid ProductDto contract received for product ${productId}`);
    }

    return body;
  }
}
