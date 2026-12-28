import { test, expect } from '@fixtures/pages.fixture';

test.describe('Add to cart spec', { tag: ['@smoke', '@cart'] }, () => {
    test('ID-3. adds product to cart from products page',
        { tag: ['@smoke', '@cart', '@ID-3'] },
        async ({
            productsPage,
            cartPage,
        }) => {
            const productName = 'Blue Top';

            await productsPage.goto();
            await productsPage.addToCart(productName);
            await productsPage.viewCartFromModal();

            const items = await cartPage.getCartItemNames();
            expect(items).toContain(productName);
        });

    test(
        '@cart @ID-4 removes product from cart',
        { tag: ['@cart', '@ID-4'] },
        async ({
            productsPage,
            cartPage,
        }) => {
            const productName = 'Blue Top';

            await productsPage.goto();
            await productsPage.addToCart(productName);
            await productsPage.viewCartFromModal();

            await cartPage.removeProduct(productName);

            await cartPage.checkIfCartEmpty();
        });
});