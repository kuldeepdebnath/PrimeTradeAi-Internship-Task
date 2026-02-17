import { z } from "zod";

export const productVariantSchema = z.object({
  id: z.uuid("Invalid product variant ID").optional(),
  product_id: z.uuid("Invalid product ID").optional(),
  sku: z.string().min(1, "SKU is required"),
  price: z.number().positive("Price must be positive"),
  compare_at_price: z.number().optional(),
  stock_quantity: z.number().int().min(0).default(0),
  is_default: z.boolean().optional().default(false),
  barcode: z.string().optional(),
  weight_value: z.number().optional(),
  weight_unit_id: z.uuid().optional(),
  length_value: z.number().optional(),
  length_unit_id: z.uuid().optional(),
  width_value: z.number().optional(),
  width_unit_id: z.uuid().optional(),
  height_value: z.number().optional(),
  height_unit_id: z.uuid().optional(),
  package_dimensions: z.record(z.string(), z.any()).optional(),
  is_active: z.boolean().optional().default(true),
  is_returnable: z.boolean().optional().default(true),
  return_in_days: z.number().optional().default(7),

  // option values (links to variant_option_values)
  option_value_ids: z.array(z.uuid()).optional().default([]),

  // media attachments
  media_ids: z.array(z.uuid()).optional().default([]),
});

export type ProductVariantDto = z.infer<typeof productVariantSchema>;
