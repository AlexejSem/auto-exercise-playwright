import { test, expect } from '@fixtures/auth.fixture';
import { HeaderComponent } from '@pages/components/header.component';

test.describe('Authenticated session', { tag: ['@ui', '@auth'] }, () => {
  test(
    'ID-8. [positive] storageState keeps user logged in',
    { tag: ['@ui', '@auth', '@ID-8'] },
    async ({ authenticatedPage }) => {
      const header = new HeaderComponent(authenticatedPage);
      await authenticatedPage.goto('/');
      await header.expectLogOutIsVisible();
    });
});