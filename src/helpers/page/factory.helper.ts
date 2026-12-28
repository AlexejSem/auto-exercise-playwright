import { Page } from '@playwright/test';

export class PageFactory {
    protected readonly cache = new Map<string, unknown>();

    constructor (protected readonly page: Page) {};

    protected get<T> (Ctor: new (page: Page) => T): T {
        const key = Ctor.name;
        if (!this.cache.has(key)) {
            this.cache.set(key, new Ctor(this.page));
        }
        return this.cache.get(key) as T;
    }
}