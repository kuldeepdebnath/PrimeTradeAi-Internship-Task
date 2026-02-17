import { z } from "zod";

export const unitIdParamSchema = z.object({
  id: z.uuid("Invalid Unit ID"),
});

export const unitTypeEnum = z.enum(["weight", "length", "volume", "area"]);

export const unitQuerySchema = z.object({
  type: unitTypeEnum.optional(),
});

export const baseUnitSchema = z.object({
  type: unitTypeEnum,
  code: z.string().min(1, "Code is required"),
  name: z.string().min(1, "Name is required"),
  base_code: z.string().min(1, "Base code is required"),
  conversion_factor: z.number().positive("Conversion factor must be positive"),
});

export const createUnitSchema = baseUnitSchema;
export const updateUnitSchema = baseUnitSchema.partial();

export type UnitIdParamDto = z.infer<typeof unitIdParamSchema>;
export type CreateUnitDto = z.infer<typeof createUnitSchema>;
export type UpdateUnitDto = z.infer<typeof updateUnitSchema>;
export type UnitQueryDto = z.infer<typeof unitQuerySchema>;
