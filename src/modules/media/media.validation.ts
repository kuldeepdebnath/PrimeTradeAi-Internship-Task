import { z } from "zod";

export type ImageFit = "cover" | "contain" | "fill" | "inside" | "outside";

export interface ImageVariant {
  width: number;
  height: number;
  fit: ImageFit;
}

export interface MediaVariantGroup {
  aspectRatio: string;
  variants: Record<string, ImageVariant>;
}

export interface MediaConfig {
  groups: Record<string, MediaVariantGroup>;
}

export const MediaSchema = z.object({
  file_name: z.string().optional(),
  url: z.url(),
  mime_type: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  size_bytes: z.bigint().optional(),
  metadata: z.record(z.any(), z.any()).optional(),
});

export const MediaVariantSchema = z.object({
  media_id: z.uuid(),
  variant_key: z.enum(["thumbnail", "medium", "large", "banner", "product"]),
  url: z.url(),
  width: z.number().optional(),
  height: z.number().optional(),
  size_bytes: z.bigint().optional(),
  metadata: z.record(z.any(), z.any()).optional(),
});

export type MediaInput = z.infer<typeof MediaSchema>;
export type MediaVariantInput = z.infer<typeof MediaVariantSchema>;
