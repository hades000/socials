export interface StorageProvider {
  upload(path: string, data: string, contentType?: string): Promise<string>;
  getDownloadURL(path: string): Promise<string>;
  delete(path: string): Promise<void>;
}
