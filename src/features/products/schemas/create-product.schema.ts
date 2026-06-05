import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  isPublished: z.boolean(),
  imageUrl: z.url("Image URL must be valid"),
  sku: z.string().min(1, "SKU is required"),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().int().min(0),
});

export type CreateProductFormInput = z.input<typeof createProductSchema>;
export type CreateProductFormValues = z.output<typeof createProductSchema>;
