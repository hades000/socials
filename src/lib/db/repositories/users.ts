import { AppUser, RedditUserDocument } from "../../../types/user";

export interface UserRepository {
  getById(userId: string): Promise<AppUser | null>;
  create(user: any): Promise<void>;
  createById(userId: string, data: any): Promise<void>;
  getRedditUser(userId: string): Promise<RedditUserDocument | null>;
  createRedditUser(userId: string, data: RedditUserDocument): Promise<void>;
}
