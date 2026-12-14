import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  BASE_URL: z.string().url().default('https://automationexercise.com'),
  TEST_EMAIL: z.string().email(),
  TEST_PASSWORD: z.string().min(1),
});

export const env = envSchema.parse(process.env);