import fs from "fs";
import path from "path";
import { IStorageProvider, UploadedFileInfo } from "./storage.interface";
import { mkdirp } from "mkdirp";
import { config } from "../../../config/env";

export class FSStorageProvider implements IStorageProvider {
  private static instance: FSStorageProvider;
  private baseDir: string;

  private constructor() {
    this.baseDir = path.resolve(config.UPLOAD_DIR || "uploads");
    mkdirp.sync(this.baseDir);
  }

  public static getInstance(): FSStorageProvider {
    if (!FSStorageProvider.instance) {
      FSStorageProvider.instance = new FSStorageProvider();
    }
    return FSStorageProvider.instance;
  }

  async upload(
    filePath: string,
    buffer: Buffer,
    mimeType?: string
  ): Promise<UploadedFileInfo> {
    const fullPath = path.join(this.baseDir, filePath);
    await mkdirp(path.dirname(fullPath));
    await fs.promises.writeFile(fullPath, buffer);

    return {
      url: this.getPublicUrl(filePath),
      path: filePath,
      size: buffer.length,
      mimeType,
    };
  }

  async delete(filePath: string): Promise<void> {
    const fullPath = path.join(this.baseDir, filePath);
    if (fs.existsSync(fullPath)) {
      await fs.promises.unlink(fullPath);
    }
  }

  getPublicUrl(filePath: string): string {
    return `${
      config.APP_URL || "http://localhost:4000"
    }/uploads/${filePath}`;
  }
}
