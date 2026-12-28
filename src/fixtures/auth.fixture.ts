// src/fixtures/auth.fixture.ts
import { test as base, expect } from '@playwright/test';
import type { AuthFixtures } from '@app-types/auth.types';
import path from 'path';

const STORAGE_STATE = path.resolve(__dirname, '../../.auth/user.json');

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: STORAGE_STATE });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

export { expect };