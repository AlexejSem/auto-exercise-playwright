import type { AppPages } from '@ui';
import type { LoginPage } from '@pages/login.page';
import type { ProductsPage } from '@pages/products.page';
import type { CartPage } from '@pages/cart.page';

export interface PagesFixtures {
  appPages: AppPages;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
}