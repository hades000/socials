import { SupabasePostRepository, SupabaseVoteRepository } from "./adapters/supabase/posts";
import { SupabaseCommunityRepository } from "./adapters/supabase/communities";
import { SupabaseCommentRepository } from "./adapters/supabase/comments";
import { SupabaseMessageRepository } from "./adapters/supabase/messages";
import { SupabaseUserRepository } from "./adapters/supabase/users";

export const postRepo = new SupabasePostRepository();
export const voteRepo = new SupabaseVoteRepository();
export const communityRepo = new SupabaseCommunityRepository();
export const commentRepo = new SupabaseCommentRepository();
export const messageRepo = new SupabaseMessageRepository();
export const userRepo = new SupabaseUserRepository();
