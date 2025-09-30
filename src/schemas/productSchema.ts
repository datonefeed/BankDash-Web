import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required").max(100, "Product name must not exceed 100 characters"),
  description: z.string().optional(),
  sku: z.string().optional(),
  category_id: z.string().min(1, "Category is required"),
  stock_quantity: z.number().min(0, "Stock quantity must be greater than or equal to 0"),
  price: z.number().min(0, "Price must be greater than or equal to 0"),
  original_price: z.number().min(0, "Original price must be greater than or equal to 0").optional(),
  is_active: z.boolean(),
  image_url: z.string().url("Invalid image URL").optional().or(z.literal("")),
  images: z.array(z.string().url("Invalid image URL")).optional(),
  weight: z.number().min(0, "Weight must be greater than or equal to 0").optional(),
  dimensions: z
    .object({
      length: z.number().min(0, "Length must be greater than or equal to 0").optional(),
      width: z.number().min(0, "Width must be greater than or equal to 0").optional(),
      height: z.number().min(0, "Height must be greater than or equal to 0").optional(),
    })
    .optional(),
  tags: z.array(z.string()).optional(),
});

export type ProductForm = z.infer<typeof productSchema>;