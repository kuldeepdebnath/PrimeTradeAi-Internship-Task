import { z } from "zod";
import { productVariantSchema } from "./productVariant.validation";

export const baseProductSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z-]+$/, "Slug can only contain lowercase letters and dashes"),
  description: z.string().optional(),
  is_active: z.boolean().optional().default(true),

  categories: z.array(z.uuid()).optional(),
  brands: z.array(z.uuid()).optional(),
  tags: z.array(z.uuid()).optional(),
  media_ids: z.array(z.uuid()).optional(),

  // Nested variants
  variants: z.array(productVariantSchema).optional(),
});

export const createProductSchema = baseProductSchema;
export const updateProductSchema = baseProductSchema.partial();

export const productIdParamSchema = z.object({
  id: z.uuid("Invalid product ID"),
});

export const productFilterQuerySchema = z.object({
  category_ids: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val) => {
      if (!val) return [];
      const arr = Array.isArray(val) ? val : [val];
      return arr.flatMap((v) => v.split(",").map((id) => id.trim()));
    })
    .pipe(z.array(z.uuid({ message: "Each category id must be a valid" }))),
  match: z.enum(["all", "any"]).optional().default("any"),
});

export type ProductFilterQueryDto = z.infer<typeof productFilterQuerySchema>;
export type CreateProductDto = z.infer<typeof createProductSchema>;
export type UpdateProductDto = z.infer<typeof updateProductSchema>;
export type ProductIdParamDto = z.infer<typeof productIdParamSchema>;
