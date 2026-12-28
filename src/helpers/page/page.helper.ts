import { Page } from '@playwright/test';
import { env } from '@config/environment';

export class BasePage {
    readonly baseUrl = '';
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open(path: string = '/'): Promise<void> {
        const url = new URL(path, env.BASE_URL).toString();
        await this.page.goto(url);
    }
}