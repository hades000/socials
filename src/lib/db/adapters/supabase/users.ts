import { supabase } from "../../../supabaseClient";
import { UserRepository } from "../../repositories/users";
import { AppUser, RedditUserDocument } from "../../../../types/user";

export class SupabaseUserRepository implements UserRepository {
  async getById(userId: string): Promise<AppUser | null> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("uid", userId)
      .single();
    if (error || !data) return null;
    return data as AppUser;
  }

  async create(user: any): Promise<void> {
    const { error } = await supabase.from("users").insert(user);
    if (error && !error.message.includes("duplicate")) throw error;
  }

  async createById(userId: string, data: any): Promise<void> {
    const { error } = await supabase
      .from("users")
      .upsert({ ...data, uid: userId });
    if (error) throw error;
  }

  async getRedditUser(userId: string): Promise<RedditUserDocument | null> {
    const { data, error } = await supabase
      .from("redditUser")
      .select("*")
      .eq("userId", userId)
      .single();
    if (error || !data) return null;
    return {
      ...data,
      timestamp: data.timestamp
        ? { seconds: new Date(data.timestamp).getTime() / 1000, nanoseconds: 0 }
        : { seconds: Date.now() / 1000, nanoseconds: 0 },
    } as RedditUserDocument;
  }

  async createRedditUser(userId: string, doc: RedditUserDocument): Promise<void> {
    const { error } = await supabase.from("redditUser").upsert({
      ...doc,
      userId,
      timestamp: new Date().toISOString(),
    });
    if (error) throw error;
  }
}
