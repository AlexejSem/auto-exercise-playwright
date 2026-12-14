import { test, expect } from '@playwright/test';
import path from 'path';
import { config } from '@config/configuration';

const authFile = path.resolve(process.cwd(), '.auth/user.json');

test('authenticate', async ({ request, page }) => {
  const response = await request.post('/api/verifyLogin', {
    form: {
      email: config.credentials.email,
      password: config.credentials.password,
    },
  });
  const body = await response.json();

  if (body.responseCode === 200) {
    await request.storageState({ path: authFile });
    return;
  }

  await page.goto('/login');
  await page.getByPlaceholder('Email Address').fill(config.credentials.email);
  await page.getByPlaceholder('Password').fill(config.credentials.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('/');
  await expect(page.getByText('Logged in as')).toBeVisible();
  await page.context().storageState({ path: authFile });
});