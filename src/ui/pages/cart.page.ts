import {
    Locator,
    Page,
    expect,
} from '@playwright/test';
import { BasePage } from '@helpers/page/page.helper';

export class CartPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private get cartRows(): Locator {
        return this.page.locator('#cart_info_table tbody tr');
    }

    private get emptyCartMessage(): Locator {
        return this.page.locator('#empty_cart');
    }

    private get itemNames(): Locator {
        return this.page.locator('#cart_info_table .cart_description h4 a');
    }

    private filteredCartRow(productName: string): Locator {
        return this.cartRows.filter(
            {
                hasText: productName,
            }
        );
    }

    private deleteRow(productName: string): Locator {
        return this.filteredCartRow(productName)
            .locator('.cart_quantity_delete');
    }

    async open(): Promise<void> {
        await super.open('/view_cart');
    }

    async getCartItemNames(): Promise<string[]> {
        await expect(this.cartRows.first()).toBeVisible();
        const names = await this.itemNames.allTextContents();
        return names.map((n) => n.trim());
    }

    async removeProduct(productName: string): Promise<void> {
        await this.deleteRow(productName).click();
    }

    async checkIfCartEmpty(): Promise<void> {
        await expect(this.emptyCartMessage).toBeVisible();
    }
}