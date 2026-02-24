import { Post, PostVote } from "../../../types/post";

export interface PostRepository {
  getById(postId: string): Promise<Post | null>;
  getByCommunity(communityId: string): Promise<Post[]>;
  getByCreator(creatorId: string, orderByField?: string): Promise<Post[]>;
  getByIds(communityIds: string[], limitCount?: number): Promise<Post[]>;
  getHomeFeed(communityIds: string[], limitCount?: number): Promise<Post[]>;
  getPopularFeed(limitCount?: number): Promise<Post[]>;
  create(post: Omit<Post, "id" | "createdAt">): Promise<Post>;
  update(postId: string, data: Partial<Post>): Promise<void>;
  delete(postId: string): Promise<void>;
}

export interface VoteRepository {
  getByUserAndCommunity(userId: string, communityId: string): Promise<PostVote[]>;
  getByUserAndPosts(userId: string, postIds: string[]): Promise<PostVote[]>;
  castVote(userId: string, vote: PostVote, postVoteStatus: number): Promise<string>;
  removeVote(userId: string, voteId: string, postId: string, newVoteStatus: number): Promise<void>;
  flipVote(userId: string, voteId: string, postId: string, newValue: number, newVoteStatus: number): Promise<void>;
}
