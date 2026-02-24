import { Community, CommunitySnippet } from "../../../types/community";

export interface CommunityRepository {
  getById(communityId: string): Promise<Community | null>;
  getAll(): Promise<Community[]>;
  getTopCommunities(orderByField?: string): Promise<Community[]>;
  create(
    community: { id: string; creatorId: string; numberOfMembers: number; privacyType: string },
    userId: string,
    userEmail: string
  ): Promise<void>;
  updateImage(communityId: string, imageURL: string): Promise<void>;
  getUserSnippets(userId: string): Promise<CommunitySnippet[]>;
  join(userId: string, community: Community, isModerator: boolean, userEmail: string): Promise<CommunitySnippet>;
  leave(userId: string, communityId: string): Promise<void>;
  getMembers(communityId: string): Promise<string[]>;
}
