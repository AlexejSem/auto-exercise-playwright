import type { AuthApiClient } from '@api';
import type { ProductsApiClient } from '@api';

export interface ApiFixtures {
  authApi: AuthApiClient;
  productsApi: ProductsApiClient;
}
export interface ApiResponse<T> {
  httpStatus: number;
  responseCode: number;
  body: T;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
  category: string;
}

export interface ProductsListBody {
  responseCode: number;
  products: Product[];
}

export interface ErrorResponse {
  responseCode: number;
  message?: string;
}