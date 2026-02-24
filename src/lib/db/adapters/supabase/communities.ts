import { supabase } from "../../../supabaseClient";
import { CommunityRepository } from "../../repositories/communities";
import { Community, CommunitySnippet } from "../../../../types/community";

function toTimestamp(): { seconds: number; nanoseconds: number } {
  return { seconds: Date.now() / 1000, nanoseconds: 0 };
}

export class SupabaseCommunityRepository implements CommunityRepository {
  async getById(communityId: string): Promise<Community | null> {
    const { data, error } = await supabase
      .from("communities")
      .select("*")
      .eq("id", communityId)
      .single();
    if (error || !data) return null;
    return this.mapRow(data);
  }

  async getAll(): Promise<Community[]> {
    const { data, error } = await supabase.from("communities").select("*");
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async getTopCommunities(
    orderByField = "numberOfMembers",
  ): Promise<Community[]> {
    const { data, error } = await supabase
      .from("communities")
      .select("*")
      .order(orderByField, { ascending: false });
    if (error) throw error;
    return (data || []).map(this.mapRow);
  }

  async create(
    community: {
      id: string;
      creatorId: string;
      numberOfMembers: number;
      privacyType: string;
    },
    userId: string,
    userEmail: string,
  ): Promise<void> {
    const { error: userError } = await supabase
      .from("users")
      .upsert(
        { uid: userId, email: userEmail, created_at: new Date().toISOString() },
        { onConflict: "uid" },
      );

    if (userError) throw userError;

    const { error: comError } = await supabase.from("communities").insert({
      id: community.id,
      creatorId: community.creatorId,
      numberOfMembers: community.numberOfMembers,
      privacyType: community.privacyType,
      createdAt: new Date().toISOString(),
    });
    if (comError) throw comError;

    // Create user snippet
    await supabase.from("communitySnippets").insert({
      userId,
      communityId: community.id,
      isModerator: true,
      updateTimeStamp: new Date().toISOString(),
    });

    // Create userInCommunity record
    await supabase.from("userInCommunity").insert({
      communityId: community.id,
      userId,
      userEmail,
    });
  }

  async updateImage(communityId: string, imageURL: string): Promise<void> {
    const { error } = await supabase
      .from("communities")
      .update({ imageURL })
      .eq("id", communityId);
    if (error) throw error;
  }

  async getUserSnippets(userId: string): Promise<CommunitySnippet[]> {
    const { data, error } = await supabase
      .from("communitySnippets")
      .select("*")
      .eq("userId", userId);
    if (error) throw error;
    return (data || []).map((row: any) => ({
      communityId: row.communityId,
      isModerator: row.isModerator,
      imageURL: row.imageURL,
      updateTimeStamp: row.updateTimeStamp
        ? {
            seconds: new Date(row.updateTimeStamp).getTime() / 1000,
            nanoseconds: 0,
          }
        : undefined,
    }));
  }

  async join(
    userId: string,
    community: Community,
    isModerator: boolean,
    userEmail: string,
  ): Promise<CommunitySnippet> {
    const now = new Date().toISOString();
    await supabase.from("communitySnippets").insert({
      userId,
      communityId: community.id,
      imageURL: community.imageURL || "",
      isModerator,
      updateTimeStamp: now,
    });

    await supabase
      .from("communities")
      .update({ numberOfMembers: community.numberOfMembers + 1 })
      .eq("id", community.id);

    await supabase.from("userInCommunity").insert({
      communityId: community.id,
      userId,
      userEmail,
    });

    return {
      communityId: community.id,
      imageURL: community.imageURL || "",
      isModerator,
      updateTimeStamp: {
        seconds: new Date(now).getTime() / 1000,
        nanoseconds: 0,
      },
    };
  }

  async leave(userId: string, communityId: string): Promise<void> {
    await supabase
      .from("communitySnippets")
      .delete()
      .eq("userId", userId)
      .eq("communityId", communityId);

    // Decrement member count
    const community = await this.getById(communityId);
    if (community) {
      await supabase
        .from("communities")
        .update({ numberOfMembers: Math.max(0, community.numberOfMembers - 1) })
        .eq("id", communityId);
    }
  }

  async getMembers(communityId: string): Promise<string[]> {
    const { data, error } = await supabase
      .from("userInCommunity")
      .select("userId")
      .eq("communityId", communityId);
    if (error) throw error;
    return Array.from(new Set((data || []).map((d: any) => d.userId)));
  }

  private mapRow(row: any): Community {
    return {
      id: row.id,
      creatorId: row.creatorId,
      numberOfMembers: row.numberOfMembers ?? 0,
      privacyType: row.privacyType ?? "public",
      imageURL: row.imageURL,
      createdAt: row.createdAt
        ? { seconds: new Date(row.createdAt).getTime() / 1000, nanoseconds: 0 }
        : toTimestamp(),
    };
  }
}
