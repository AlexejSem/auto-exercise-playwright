import {
    AuthApiClient,
    ProductsApiClient
} from '@api';

export interface ApiFixtures {
  authApi: AuthApiClient;
  productsApi: ProductsApiClient;
}