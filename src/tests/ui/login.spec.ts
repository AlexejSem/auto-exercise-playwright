import { test, expect } from '@playwright/test';
import { env } from '@config/environment';
import { AppPages } from '@ui';

test.describe('Login Tests',{tag: ['@smoke', '@login']}, () => {
    let ApplicationPages: AppPages;
  test('@ID-1. Positive: valid credentials redirect to account', { tag: ['@smoke', '@login', '@ID-1']}, async ({ page }) => {
    ApplicationPages = new AppPages(page);
  
    await ApplicationPages.Login.open();
    await ApplicationPages.Login.login(env.TEST_EMAIL, env.TEST_PASSWORD);
    await ApplicationPages.Login.checkIfLoggedIn();
  });

  test('@ID-2. Negative: wrong password shows error', { tag: ['@smoke', '@login', '@ID-2']}, async ({ page }) => {
      ApplicationPages = new AppPages(page);

    await ApplicationPages.Login.open();
    await ApplicationPages.Login.login('nonexistent@example.com', 'wrong-password');
    const msg = await ApplicationPages.Login.getErrorMessage();
    expect(msg).toContain('Your email or password is incorrect!');
  });
});