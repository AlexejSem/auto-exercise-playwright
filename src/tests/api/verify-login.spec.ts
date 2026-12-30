import { test, expect } from '@fixtures/api.fixture';
import { config } from '@config/configuration';

test('API verifyLogin returns user exists', async({ authApi }) => {
  const result = await authApi.verifyLogin(
    config.credentials.email,
    config.credentials.password
  );
  expect(result.responseCode).toBe(200);
  expect(result.body.message).toBe('User exists!');
});