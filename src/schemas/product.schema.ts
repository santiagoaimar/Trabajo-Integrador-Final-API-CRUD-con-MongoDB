import { z } from "zod";

export const productCreateSchema = z.object({
  name: z.string().min(2),
  price: z.number().nonnegative(),
  category: z.string().min(2),
  stock: z.number().int().nonnegative(),
  active: z.boolean().optional(),
});

export const productUpdateSchema = productCreateSchema.partial();