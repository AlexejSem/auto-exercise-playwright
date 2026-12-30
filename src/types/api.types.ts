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

export interface ProductCategory {
  usertype: {
    usertype: string;
  };
  category: string;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
  category: ProductCategory;
}

export interface ProductsListBody {
  responseCode: number;
  products: Product[];
}

export interface ErrorResponse {
  responseCode: number;
  message?: string;
}