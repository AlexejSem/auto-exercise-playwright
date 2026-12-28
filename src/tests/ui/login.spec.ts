import { test, expect } from '@fixtures/pages.fixture';
import { env } from '@config/environment';

test.describe('Login spec', {tag: ['@smoke', '@login']}, () => {
  test(
    'ID-1. [positive] valid credentials log in',
    { tag: ['@smoke', '@login', '@ID-1'] },
    async ({
      loginPage,
    }) => {
      await loginPage.open();
      await loginPage.login(env.TEST_EMAIL, env.TEST_PASSWORD!);
      await loginPage.checkIfLoggedIn();
    });

  test(
    'ID-2. [negative] invalid password shows error',
    { tag: ['@smoke', '@login', '@ID-2'] },
    async ({
      loginPage,
    }) => {
      await loginPage.open();
      await loginPage.login(process.env.TEST_EMAIL!, 'wrong-password');

      const error = await loginPage.getErrorMessage();
      expect(error).toBe('Your email or password is incorrect!');
    });
});