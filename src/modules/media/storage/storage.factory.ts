import { config } from "../../../config/env";
import { IStorageProvider } from "./storage.interface";
import { FSStorageProvider } from "./fs.storage";
import { SupabaseStorageProvider } from "./supabase.storage";

export class StorageFactory {
  private static instance: IStorageProvider;

  static getProvider(): IStorageProvider {
    if (!this.instance) {
      const driver = config.STORAGE_DRIVER || "fs";

      switch (driver) {
        case "supabase":
          this.instance = new SupabaseStorageProvider();
          break;
        case "fs":
        default:
          this.instance = FSStorageProvider.getInstance();
          break;
      }
    }
    return this.instance;
  }
}
