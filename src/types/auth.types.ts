import type { Page } from '@playwright/test';

export interface AuthFixtures {
  authenticatedPage: Page;
}

export interface AuthResponse {
  responseCode: number;
  message: string;
}