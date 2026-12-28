import {
    Locator,
    Page,
    expect
} from '@playwright/test';

export class HeaderComponent {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private get menuHeaderBar(): Locator {
        return this.page.locator('div.shop-menu');
    }

    private get loginLink(): Locator {
        return this.menuHeaderBar.getByRole(
            'link',
            {
                name: 'Signup / Login',
            },
        );
    }

    private get cartLink(): Locator {
        return this.menuHeaderBar.getByRole(
            'link',
            {
                name: 'Cart',
            },
        );
    }

    private get productsLink(): Locator {
        return this.menuHeaderBar.getByRole(
            'link',
            {
                name: 'Products',
            },
        );
    }

    private get logoutLink(): Locator {
        return this.menuHeaderBar.getByRole(
            'link',
            {
                name: 'Logout',
            },
        );
    }

    async clickLogin(): Promise<void> {
        await this.loginLink.click();
    }

    async clickCart(): Promise<void> {
        await this.cartLink.click();
    }

    async clickProducts(): Promise<void> {
        await this.productsLink.click();
    }

    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }

    async expectLogOutIsVisible(): Promise<void> {
        await expect(this.logoutLink).toBeVisible();
    }

}