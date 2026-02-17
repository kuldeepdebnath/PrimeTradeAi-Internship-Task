import { z } from "zod";

export const metaSchemaIdParamSchema = z.object({
  id: z.uuid("Invalid metadata schema ID"),
});
