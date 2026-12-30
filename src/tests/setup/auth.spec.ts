import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '@pages/login.page';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const authFile = path.resolve(__dirname, '../../../.auth/user.json');

setup('authenticate via UI', async({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('your-email@example.com', 'your-password');
  await expect(page).toHaveURL(/.*account/);

  await page.context().storageState({ path: authFile });
});