export interface UploadedFileInfo {
  url: string;
  path: string;
  size: number;
  mimeType?: string;
}

export interface IStorageProvider {
  upload(filePath: string, buffer: Buffer, mimeType?: string): Promise<UploadedFileInfo>;
  delete(filePath: string): Promise<void>;
  getPublicUrl(filePath: string): string;
}
