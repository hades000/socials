import { supabase } from "../../../supabaseClient";
import { CommentRepository } from "../../repositories/comments";
import { Comment } from "../../../../types/comment";

export class SupabaseCommentRepository implements CommentRepository {
  async getByPost(postId: string): Promise<Comment[]> {
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("postId", postId)
      .order("createdAt", { ascending: false });
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async create(comment: Omit<Comment, "id" | "createdAt">, postId: string): Promise<Comment> {
    const row = {
      ...comment,
      createdAt: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("comments")
      .insert(row)
      .select()
      .single();
    if (error) throw error;

    // Increment comment count on post
    const { data: post } = await supabase
      .from("posts")
      .select("numberOfComments")
      .eq("id", postId)
      .single();
    await supabase
      .from("posts")
      .update({ numberOfComments: (post?.numberOfComments ?? 0) + 1 })
      .eq("id", postId);

    return this.mapRow(data);
  }

  async delete(commentId: string, postId: string): Promise<void> {
    await supabase.from("comments").delete().eq("id", commentId);

    const { data: post } = await supabase
      .from("posts")
      .select("numberOfComments")
      .eq("id", postId)
      .single();
    await supabase
      .from("posts")
      .update({ numberOfComments: Math.max(0, (post?.numberOfComments ?? 1) - 1) })
      .eq("id", postId);
  }

  private mapRow(row: any): Comment {
    return {
      id: row.id,
      creatorId: row.creatorId,
      creatorDisplayText: row.creatorDisplayText,
      creatorPhotoURL: row.creatorPhotoURL,
      communityId: row.communityId,
      postId: row.postId,
      postTitle: row.postTitle,
      text: row.text,
      createdAt: row.createdAt
        ? { seconds: new Date(row.createdAt).getTime() / 1000, nanoseconds: 0 }
        : { seconds: Date.now() / 1000, nanoseconds: 0 },
    };
  }
}
