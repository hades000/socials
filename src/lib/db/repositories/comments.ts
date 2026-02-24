import { Comment } from "../../../types/comment";

export interface CommentRepository {
  getByPost(postId: string): Promise<Comment[]>;
  create(comment: Omit<Comment, "id" | "createdAt">, postId: string): Promise<Comment>;
  delete(commentId: string, postId: string): Promise<void>;
}
