import { supabase } from "../../../supabaseClient";
import { PostRepository, VoteRepository } from "../../repositories/posts";
import { Post, PostVote } from "../../../../types/post";

function toTimestamp(): { seconds: number; nanoseconds: number } {
  return { seconds: Date.now() / 1000, nanoseconds: 0 };
}

export class SupabasePostRepository implements PostRepository {
  async getById(postId: string): Promise<Post | null> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", postId)
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async getByCommunity(communityId: string): Promise<Post[]> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("communityId", communityId)
      .order("createdAt", { ascending: false });
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async getByCreator(creatorId: string, orderByField = "voteStatus"): Promise<Post[]> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("creatorId", creatorId)
      .order(orderByField, { ascending: false });
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async getByIds(communityIds: string[], limitCount = 10): Promise<Post[]> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .in("communityId", communityIds)
      .limit(limitCount);
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async getHomeFeed(communityIds: string[], limitCount = 10): Promise<Post[]> {
    return this.getByIds(communityIds, limitCount);
  }

  async getPopularFeed(limitCount?: number): Promise<Post[]> {
    let q = supabase
      .from("posts")
      .select("*")
      .order("voteStatus", { ascending: false });
    if (limitCount) q = q.limit(limitCount);
    const { data, error } = await q;
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async create(post: Omit<Post, "id" | "createdAt">): Promise<Post> {
    const row = {
      ...post,
      createdAt: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("posts")
      .insert(row)
      .select("*")
      .single();
    if (error) throw error;
    return this.mapRow(data);
  }

  async update(postId: string, updates: Partial<Post>): Promise<void> {
    const { error } = await supabase
      .from("posts")
      .update(updates)
      .eq("id", postId);
    if (error) throw error;
  }

  async delete(postId: string): Promise<void> {
    const { error } = await supabase.from("posts").delete().eq("id", postId);
    if (error) throw error;
  }

  private mapRow(row: any): Post {
    return {
      id: row.id,
      communityId: row.communityId,
      creatorId: row.creatorId,
      creatorDisplayName: row.creatorDisplayName,
      title: row.title,
      body: row.body,
      numberOfComments: row.numberOfComments ?? 0,
      voteStatus: row.voteStatus ?? 0,
      imageURL: row.imageURL,
      communityImageURL: row.communityImageURL,
      createdAt: row.createdAt
        ? { seconds: new Date(row.createdAt).getTime() / 1000, nanoseconds: 0 }
        : toTimestamp(),
    };
  }
}

export class SupabaseVoteRepository implements VoteRepository {
  async getByUserAndCommunity(userId: string, communityId: string): Promise<PostVote[]> {
    const { data, error } = await supabase
      .from("postVotes")
      .select("*")
      .eq("userId", userId)
      .eq("communityId", communityId);
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async getByUserAndPosts(userId: string, postIds: string[]): Promise<PostVote[]> {
    if (!postIds.length) return [];
    const { data, error } = await supabase
      .from("postVotes")
      .select("*")
      .eq("userId", userId)
      .in("postId", postIds);
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async castVote(userId: string, vote: PostVote, postVoteStatus: number): Promise<string> {
    const { data: voteData, error: voteError } = await supabase
      .from("postVotes")
      .insert({ ...vote, userId })
      .select("id")
      .single();
    if (voteError) throw voteError;

    await supabase
      .from("posts")
      .update({ voteStatus: postVoteStatus })
      .eq("id", vote.postId);

    return voteData.id;
  }

  async removeVote(userId: string, voteId: string, postId: string, newVoteStatus: number): Promise<void> {
    await supabase.from("postVotes").delete().eq("id", voteId);
    await supabase.from("posts").update({ voteStatus: newVoteStatus }).eq("id", postId);
  }

  async flipVote(userId: string, voteId: string, postId: string, newValue: number, newVoteStatus: number): Promise<void> {
    await supabase.from("postVotes").update({ voteValue: newValue }).eq("id", voteId);
    await supabase.from("posts").update({ voteStatus: newVoteStatus }).eq("id", postId);
  }

  private mapRow(row: any): PostVote {
    return {
      id: row.id,
      postId: row.postId,
      communityId: row.communityId,
      voteValue: row.voteValue,
    };
  }
}
