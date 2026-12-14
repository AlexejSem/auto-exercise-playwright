import { env } from './environment';

export const config = {
  baseUrl: env.BASE_URL,
  credentials: {
    email: env.TEST_EMAIL,
    password: env.TEST_PASSWORD,
  },
};