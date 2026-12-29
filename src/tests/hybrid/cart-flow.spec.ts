import { test, expect } from '@fixtures/merged.fixture';

test.describe('Hybrid E2E', { tag: ['@hybrid', '@cart'] }, () => {
  test(
    'ID-9. [positive] API-selected product appears in UI cart',
    { tag: ['@hybrid', '@cart', '@ID-9'] },
    async ({ productsApi, productsPage, cartPage }) => {
      // 1. API setup: pick a product that actually exists
      const list = await productsApi.getProductsList();
      expect(list.responseCode).toBe(200);
      expect(list.body.products.length).toBeGreaterThan(0);

      const product = list.body.products[0];
      const productName = product.name;

      // 2. UI verification: add it via the UI and check the cart
      await productsPage.open();
      await productsPage.addToCart(productName);
      await productsPage.viewCartFromModal();

      const items = await cartPage.getCartItemNames();
      expect(items).toContain(productName);
    });

  test(
    'ID-10. [positive] API search result matches UI product page',
    { tag: ['@hybrid', '@products', '@ID-10'] },
    async ({ productsApi, productsPage, cartPage }) => {
      // 1. API setup: search for a known product
      const search = await productsApi.searchProduct('Blue Top');
      expect(search.responseCode).toBe(200);
      expect(search.body.products.length).toBeGreaterThan(0);

      const apiProduct = search.body.products[0];

      // 2. UI verification: the same product is on the products page
      await productsPage.open();
      await productsPage.addToCart(apiProduct.name);
      await productsPage.viewCartFromModal();

      // 3. UI confirms the product name from the API payload
      const cartItems = await cartPage.getCartItemNames();
      expect(cartItems).toContain(apiProduct.name);
    });
});