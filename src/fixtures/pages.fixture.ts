import { test as base } from '@playwright/test';
import { AppPages } from '@ui';
import { PagesFixtures } from '@app-types/page-fixtures.types';


export const test = base.extend<PagesFixtures>({
  appPages: async ({ page }, use) => {
    const app = new AppPages(page);
    await use(app);
  },

  loginPage: async ({ appPages }, use) => {
    await use(appPages.Login);
  },

  productsPage: async ({ appPages }, use) => {
    await use(appPages.Products);
  },

  cartPage: async ({ appPages }, use) => {
    await use(appPages.Cart);
  },
});

export { expect } from '@playwright/test';