import { test, expect } from '@fixtures/api.fixture';

test.describe('Products API', { tag: ['@api', '@products'] }, () => {
  test(
    'ID-5. [positive] GET /api/productsList returns products',
    { tag: ['@api', '@products', '@ID-5'] },
    async ({ productsApi }) => {
      const result = await productsApi.getProductsList();

      expect(result.responseCode).toBe(200);
      expect(result.body.products).toBeInstanceOf(Array);
      expect(result.body.products.length).toBeGreaterThan(0);

      const first = result.body.products[0];
      expect(first).toHaveProperty('id');
      expect(first).toHaveProperty('name');
      expect(first).toHaveProperty('price');
      expect(first).toHaveProperty('brand');
    });

  test(
    'ID-6. [positive] POST /api/searchProduct finds a known product',
    { tag: ['@api', '@products', '@ID-6'] },
    async ({ productsApi }) => {
      const result = await productsApi.searchProduct('Blue Top');

      expect(result.responseCode).toBe(200);
      expect(result.body.products.length).toBeGreaterThan(0);
      expect(result.body.products[0].name).toBe('Blue Top');
    });

  test(
    'ID-7. [negative] POST /api/searchProduct without param returns 400',
    { tag: ['@api', '@products', '@ID-7'] },
    async ({ request }) => {
      const response = await request.post('/api/searchProduct');
      const body = await response.json();

      expect(body.responseCode).toBe(400);
      expect(body.message?.toLowerCase()).toContain('search_product');
    });
});