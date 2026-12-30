import type { APIRequestContext } from '@playwright/test';
import {
  ApiResponse,
  Product,
} from '@app-types/products-api.types';
import { z } from 'zod';

export class ProductsApiClient {
  constructor(private readonly request: APIRequestContext) { }

  ProductsResponseSchema = z.object({
    responseCode: z.number(),
    products: z.array(z.object({
      id: z.number(),
      name: z.string(),
      price: z.string(),
    })),
  });

  /** GET /api/productsList — always HTTP 200, result inside responseCode. */
  async getProductsList(): Promise<ApiResponse<{ products: Product[] }>> {
    const response = await this.request.get('/api/productsList');
    const body = this.ProductsResponseSchema.parse(await response.json());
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
    const body = this.ProductsResponseSchema.parse(await response.json());
    return {
      httpStatus: response.status(),
      responseCode: body.responseCode,
      body,
    };
  }
}