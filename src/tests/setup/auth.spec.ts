import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { test as setup} from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { env } from '@config/environment';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const authFile = path.resolve(__dirname, '../../../.auth/user.json');

setup('authenticate via UI', async({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(env.TEST_EMAIL, env.TEST_PASSWORD);
  await loginPage.checkIfLoggedIn();

  await page.context().storageState({ path: authFile });
});