import type { APIRequestContext } from '@playwright/test';
import {
    ApiResponse,
    Product,
} from '@app-types/products-api.types';

export class ProductsApiClient {
  constructor(private readonly request: APIRequestContext) {}

  /** GET /api/productsList — always HTTP 200, result inside responseCode. */
  async getProductsList(): Promise<ApiResponse<{ products: Product[] }>> {
    const response = await this.request.get('/api/productsList');
    const body = await response.json();
    return {
      httpStatus: response.status(),
      responseCode: body.responseCode,
      body,
    };
  }

  /** POST /api/searchProduct — form: { search_product }. */
  async searchProduct(
    searchProduct: string,
  ): Promise<ApiResponse<{ products: Product[] }>> {
    const response = await this.request.post('/api/searchProduct', {
      form: { search_product: searchProduct },
    });
    const body = await response.json();
    return {
      httpStatus: response.status(),
      responseCode: body.responseCode,
      body,
    };
  }
}