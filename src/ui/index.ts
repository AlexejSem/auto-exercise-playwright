import { PageFactory } from '@helpers/page/factory.helper';
import {
    CartPage,
    LoginPage,
    ProductsPage
} from '@pages/index';
import { Page } from '@playwright/test';

export class AppPages extends PageFactory {

    constructor(page: Page) {
        super(page);
    }

    get Cart(): CartPage {
        return this.get(CartPage);
    }

    get Login(): LoginPage {
        return this.get(LoginPage);
    }

    get Products(): ProductsPage {
        return this.get(ProductsPage);
    }
}

export { LoginPage, ProductsPage, CartPage };
