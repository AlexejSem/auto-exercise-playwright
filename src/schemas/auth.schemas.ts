import { z } from 'zod';

export const AuthResponseSchema = z.object({
  responseCode: z.number(),
  message: z.string(),
});

export type AuthResponseSchemaType = z.infer<typeof AuthResponseSchema>;