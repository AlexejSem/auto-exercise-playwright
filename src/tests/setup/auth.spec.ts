import { test as setup} from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { env } from '@config/environment';
import path from 'path';

const authFile = path.resolve(__dirname, '../../../.auth/user.json');

setup('authenticate via UI', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(env.TEST_EMAIL, env.TEST_PASSWORD);

  await loginPage.checkIfLoggedIn();

  await page.context().storageState({ path: authFile });
});