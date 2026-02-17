import { z } from "zod";

/**
 * 🧩 Base Category Schema
 * - defines common reusable fields for category create/update
 */
export const baseCategorySchema = z.object({
  name: z
    .string()
    .min(2, "Category name must be at least 2 characters")
    .max(150, "Category name must not exceed 150 characters"),

  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters")
    .max(255, "Slug too long")
    .regex(/^[a-z-]+$/, "Slug can only contain lowercase letters and dashes"),

  description: z.string().max(500, "Description too long").optional(),

  parent_id: z.uuid("Parent ID must be a valid UUID").nullable().optional(),

  is_active: z.boolean().optional(),

  is_featured: z.boolean().optional(),

  show_in_nav: z.boolean().optional(),

  display_order: z
    .number()
    .int("Display order must be an integer")
    .min(0, "Display order must be 0 or greater")
    .optional(),
});

export const createCategorySchema = baseCategorySchema.extend({
  // any create-specific validation (e.g., slug required)
});

export const updateCategorySchema = baseCategorySchema.partial();

export const categoryIdParamSchema = z.object({
  id: z.uuid("Invalid category ID"),
});

export const categoryTreeNodeSchema: z.ZodType<any> = z.lazy(() =>
  z.object({
    id: z.uuid(),
    name: z.string(),
    slug: z.string(),
    description: z.string().nullable().optional(),
    is_active: z.boolean(),
    created_at: z.date(),
    updated_at: z.date(),
    children: z.array(categoryTreeNodeSchema).default([]),
  })
);

export const categoryTreeResponseSchema = z.array(categoryTreeNodeSchema);

export const navCategoryTreeNodeSchema: z.ZodType<any> = z.lazy(() =>
  z.object({
    id: z.uuid(),
    name: z.string(),
    slug: z.string(),
    display_order: z.number().default(0),
    show_in_nav: z.literal(true),
    children: z.array(navCategoryTreeNodeSchema).default([]),
  })
);

export const navCategoryTreeResponseSchema = z.array(navCategoryTreeNodeSchema);

export const categoryTreeQuerySchema = z.object({
  type: z.enum(["nav"]).optional(),
  parent_id: z.uuid().optional(),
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
    .pipe(
      z.array(
        z.uuid({ message: "Each category id must be a valid UUID" })
      )
    ),
  match: z.enum(["all", "any"]).optional(),
});

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;
export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>;
export type CategoryIdParamDto = z.infer<typeof categoryIdParamSchema>;
export type CategoryTreeNode = z.infer<typeof categoryTreeNodeSchema>;
export type CategoryTreeResponse = z.infer<typeof categoryTreeResponseSchema>;
export type NavCategoryTreeNode = z.infer<typeof navCategoryTreeNodeSchema>;
export type NavCategoryTreeResponse = z.infer<
  typeof navCategoryTreeResponseSchema
>;
export type ProductFilterQueryDto = z.infer<typeof productFilterQuerySchema>;
