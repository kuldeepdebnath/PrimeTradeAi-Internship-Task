import { z } from "zod";

// 1️⃣ Enum for TagType (matches Prisma enum)
export const tagTypeEnum = z.enum([
  "marketing",
  "feature",
  "pricing",
  "availability",
  "seo",
  "custom",
]);

// 2️⃣ Schema for TagConfig (nested)
export const tagConfigSchema = z.object({
  display_in_card: z.boolean().optional().default(false),
  display_in_pdp: z.boolean().optional().default(false),
  searchable: z.boolean().optional().default(true),
  visible_to_user: z.boolean().optional().default(true),
});

// 3️⃣ Base Tag schema
export const baseTagSchema = z.object({
  name: z
    .string()
    .min(3, "Tag name must be at least 3 characters")
    .max(100, "Tag name must not exceed 100 characters"),

  type: tagTypeEnum.default("feature"),
  color: z
    .string()
    .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Invalid hex color")
    .optional(),
  priority: z.number().int().nonnegative().optional(),

  // For nested creation
  config: tagConfigSchema.optional(),
});

// 4️⃣ Create & Update variants
export const createTagSchema = baseTagSchema;
export const updateTagSchema = baseTagSchema.partial();

// 5️⃣ Param validation for route (e.g., /tags/:id)
export const tagIdParamSchema = z.object({
  id: z.uuid("Invalid tag ID"),
});

export const tagFilterQuerySchema = z
  .object({
    types: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .transform((val) => {
        if (!val) return [];
        const arr = Array.isArray(val) ? val : [val];
        return arr.flatMap((v) => v.split(",").map((t) => t.trim()));
      })
      .pipe(z.array(tagTypeEnum)),
    display_in_card: z.string().optional(),
    display_in_pdp: z.string().optional(),
    searchable: z.string().optional(),
    visible_to_user: z.string().optional(),
  })
  .transform((data) => {
    const configFilters: Record<string, boolean> = {};

    const possibleKeys = [
      "display_in_card",
      "display_in_pdp",
      "searchable",
      "visible_to_user",
    ] as const;

    for (const key of possibleKeys) {
      const value = data[key];
      if (value !== undefined) {
        configFilters[key] = value === "true";
      }
    }

    return {
      types: data.types,
      configFilters,
    };
  });

// 6️⃣ Type exports
export type CreateTagDto = z.infer<typeof createTagSchema>;
export type UpdateTagDto = z.infer<typeof updateTagSchema>;
export type TagIdParamDto = z.infer<typeof tagIdParamSchema>;
export type TagConfigDto = z.infer<typeof tagConfigSchema>;
export type TagFilterQueryDto = z.infer<typeof tagFilterQuerySchema>;
