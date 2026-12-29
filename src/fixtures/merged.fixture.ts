import { mergeTests } from '@playwright/test';
import { test as apiTest } from '@fixtures/api.fixture';
import { test as pagesTest } from '@fixtures/pages.fixture';
import { test as authTest } from '@fixtures/auth.fixture';

export const test = mergeTests(apiTest, pagesTest, authTest);
export { expect } from '@playwright/test';