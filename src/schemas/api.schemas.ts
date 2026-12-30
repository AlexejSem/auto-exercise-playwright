import { z } from 'zod';

export const CategorySchema = z.object({
  usertype: z.object({
    usertype: z.string(),
  }),
  category: z.string(),
});

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.string(),
  brand: z.string(),
  category: CategorySchema,
});

export const ProductsResponseSchema = z.object({
  responseCode: z.number(),
  products: z.array(ProductSchema),
});

export const ErrorResponseSchema = z.object({
  responseCode: z.number(),
  message: z.string().optional(),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;
export type ProductSchemaType = z.infer<typeof ProductSchema>;
export type ProductsResponseSchemaType = z.infer<typeof ProductsResponseSchema>;
export type ErrorResponseSchemaType = z.infer<typeof ErrorResponseSchema>;