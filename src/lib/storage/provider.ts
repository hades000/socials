import { supabase } from "../supabaseClient";
import { StorageProvider } from "./types";

export const storageProvider: StorageProvider = {
  async upload(path: string, data: string, contentType?: string): Promise<string> {
    // Convert data_url or base64 to Uint8Array (browser-compatible)
    const base64 = data.split(",")[1] || data;
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const { error } = await supabase.storage
      .from("uploads")
      .upload(path, bytes, {
        contentType: contentType || "image/jpeg",
        upsert: true,
      });
    if (error) throw error;

    return this.getDownloadURL(path);
  },

  async getDownloadURL(path: string): Promise<string> {
    const { data } = supabase.storage.from("uploads").getPublicUrl(path);
    return data.publicUrl;
  },

  async delete(path: string): Promise<void> {
    const { error } = await supabase.storage.from("uploads").remove([path]);
    if (error) throw error;
  },
};
