import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { IStorageProvider, UploadedFileInfo } from "./storage.interface";
import { config } from "../../../config/env";

export class SupabaseStorageProvider implements IStorageProvider {
  private client: SupabaseClient;
  private bucket: string;

  constructor() {
    this.client = createClient(
      config.SUPABASE_URL!,
      config.SUPABASE_KEY!
    );
    this.bucket = config.SUPABASE_BUCKET || "media";
  }

  async upload(
    filePath: string,
    buffer: Buffer,
    mimeType?: string
  ): Promise<UploadedFileInfo> {
    const { error } = await this.client.storage
      .from(this.bucket)
      .upload(filePath, buffer, { contentType: mimeType, upsert: true });

    if (error) throw new Error(`Supabase upload failed: ${error.message}`);

    return {
      url: this.getPublicUrl(filePath),
      path: filePath,
      size: buffer.length,
      mimeType,
    };
  }

  async delete(filePath: string): Promise<void> {
    const { error } = await this.client.storage
      .from(this.bucket)
      .remove([filePath]);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
  }

  getPublicUrl(filePath: string): string {
    const { data } = this.client.storage
      .from(this.bucket)
      .getPublicUrl(filePath);
    return data.publicUrl;
  }
}
