import { test as base } from '@playwright/test';
import { ApiFixtures } from '@app-types/index';
import type { 
  AuthApiClient,
  ProductsApiClient
} from '@api';

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApiClient(request));
  },
  productsApi: async ({ request }, use) => {
    await use(new ProductsApiClient(request));
  },
});

export { expect } from '@playwright/test';