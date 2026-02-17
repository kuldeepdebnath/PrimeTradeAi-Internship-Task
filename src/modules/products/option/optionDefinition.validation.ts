import { z } from "zod";

export const baseOptionDefinitionSchema = z.object({
  name: z
    .string()
    .min(2, "Option name must be at least 2 characters")
    .max(150, "Option name too long"),
  display_name: z
    .string()
    .min(2, "Display name must be at least 2 characters")
    .max(150, "Display name too long"),
  metadata_schema_id: z.uuid("Invalid metadata schema id"),
  display_overrides: z.record(z.string(), z.any()).optional().default({}),
});

export const createOptionDefinitionSchema = baseOptionDefinitionSchema;

export const updateOptionDefinitionSchema = baseOptionDefinitionSchema.partial();

export const optionDefinitionIdParamSchema = z.object({
  id: z.uuid("Invalid option definition ID"),
});

export type CreateOptionDefinitionDto = z.infer<typeof createOptionDefinitionSchema>;
export type UpdateOptionDefinitionDto = z.infer<typeof updateOptionDefinitionSchema>;
export type OptionDefinitionIdParamDto = z.infer<typeof optionDefinitionIdParamSchema>;
