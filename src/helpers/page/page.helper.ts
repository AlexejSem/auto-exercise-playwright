import type { Page } from '@playwright/test';
import { config } from '@config/configuration';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly baseUrl: string;

  constructor(page: Page) {
    this.page = page;
    this.baseUrl = config.baseUrl;
  }

  async open(path = ''): Promise<void> {
    const url = new URL(path, this.baseUrl).toString();
    await this.page.goto(url);
  }
}