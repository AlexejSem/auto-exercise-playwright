import {
    Locator,
    Page,
    expect
} from '@playwright/test';
import { BasePage } from '@helpers/page/page.helper';

export class ProductsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private get productsHeading(): Locator {
        return this.page.locator('h2:has-text("All Products")')
    }

    private get searchInput(): Locator {
        return this.page.locator('#search_product');
    }

    private get searchButton(): Locator {
        return this.page.locator('#submit_search');
    }

    private cardByName(productName: string): Locator {
        return this.page.locator(
            '.product-image-wrapper',
            { hasText: productName },
        ).first();
    }

    private addToCartButtonOnCard(productName: string): Locator {
        return this.cardByName(productName)
            .locator('.add-to-cart')
            .first();
    }

    private get cartModal(): Locator {
        return this.page.locator('#cartModal');
    }

    private get viewCartLink(): Locator {
        return this.cartModal.locator('a[href="/view_cart"]');
    }

    async open(): Promise<void> {
        await super.open('/products');
        await expect(this.productsHeading).toBeVisible();
    }

    async addToCart(productName: string): Promise<void> {
        await this.cardByName(productName).hover();
        await this.addToCartButtonOnCard(productName).click();
    }

    async viewCartFromModal(): Promise<void> {
        await expect(this.cartModal).toBeVisible();
        await this.viewCartLink.click();
    }
}