import { test as base, expect } from '@playwright/test';
import { AuthApiClient } from '@api/auth_api_client';

type ApiFixtures = {
  authApi: AuthApiClient;
};

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApiClient(request));
  },
});

export { expect };