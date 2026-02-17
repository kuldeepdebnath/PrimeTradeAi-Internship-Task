import { z } from "zod";

export const baseOptionValueSchema = z.object({
  option_definition_id: z.uuid("Invalid option definition ID"),
  value: z.string().min(1, "Value is required"),
  code: z.string().min(1, "Code is required"),
  metadata: z.record(z.string(), z.any()).optional().default({}),
  is_active: z.boolean().optional().default(true),
});

export const createOptionValueSchema = baseOptionValueSchema;

export const updateOptionValueSchema = baseOptionValueSchema.partial();

export const optionValueIdParamSchema = z.object({
  id: z.uuid("Invalid option value ID"),
});

export type CreateOptionValueDto = z.infer<typeof createOptionValueSchema>;
export type UpdateOptionValueDto = z.infer<typeof updateOptionValueSchema>;
export type OptionValueIdParamDto = z.infer<typeof optionValueIdParamSchema>;
