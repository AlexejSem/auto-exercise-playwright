import type { APIRequestContext } from '@playwright/test';
import { AuthResponseSchema } from '@schemas';

export class AuthApiClient {
  constructor(private readonly request: APIRequestContext) { }

  async verifyLogin(email: string, password: string) {
    const response = await this.request.post('/api/verifyLogin', {
      form: { email, password },
    });
    const body = AuthResponseSchema.parse(await response.json());
    return {
      httpStatus: response.status(),
      responseCode: body.responseCode,
      body,
    };
  }
}