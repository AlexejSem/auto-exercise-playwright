import { APIRequestContext } from '@playwright/test';

export class AuthApiClient {
  constructor(private request: APIRequestContext) {}

  async verifyLogin(email: string, password: string) {
    const response = await this.request.post('/api/verifyLogin', {
      form: { email, password },
    });
    const body = await response.json();
    return {
      httpStatus: response.status(),
      responseCode: body.responseCode,
      message: body.message,
    };
  }
}