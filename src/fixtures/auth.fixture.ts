import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  test as base,
  expect
} from '@playwright/test';
import { AuthFixtures } from '@app-types/auth.types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STORAGE_STATE = path.resolve(__dirname, '../../.auth/user.json');

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async({ browser }, use) => {
    const context = await browser.newContext({ storageState: STORAGE_STATE });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

export { expect };