import { supabase } from "../../../supabaseClient";
import { MessageRepository } from "../../repositories/messages";
import { MessageBody } from "../../../../types/message";

export class SupabaseMessageRepository implements MessageRepository {
  async send(communityId: string, message: Omit<MessageBody, "id">): Promise<void> {
    const { error } = await supabase
      .from("messages")
      .insert({
        ...message,
        communityId,
        sendedAt: new Date().toISOString(),
      });
    if (error) throw error;
  }

  subscribe(communityId: string, cb: (messages: MessageBody[]) => void): () => void {
    // Initial fetch
    supabase
      .from("messages")
      .select("*")
      .eq("communityId", communityId)
      .order("sendedAt", { ascending: false })
      .then(({ data }) => {
        if (data) cb(data.map(this.mapRow));
      });

    // Real-time subscription
    const channel = supabase
      .channel(`messages:${communityId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
          filter: `communityId=eq.${communityId}`,
        },
        () => {
          // Re-fetch all on any change
          supabase
            .from("messages")
            .select("*")
            .eq("communityId", communityId)
            .order("sendedAt", { ascending: false })
            .then(({ data }) => {
              if (data) cb(data.map(this.mapRow));
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }

  subscribeSnippets(userId: string, cb: (snippets: any[]) => void): () => void {
    // Initial fetch
    supabase
      .from("communitySnippets")
      .select("*")
      .eq("userId", userId)
      .order("updateTimeStamp", { ascending: false })
      .then(({ data }) => {
        if (data) cb(data.map((d: any) => ({ id: d.communityId, ...d })));
      });

    // Real-time subscription
    const channel = supabase
      .channel(`snippets:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "communitySnippets",
          filter: `userId=eq.${userId}`,
        },
        () => {
          supabase
            .from("communitySnippets")
            .select("*")
            .eq("userId", userId)
            .order("updateTimeStamp", { ascending: false })
            .then(({ data }) => {
              if (data) cb(data.map((d: any) => ({ id: d.communityId, ...d })));
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }

  async updateConversationTimestamp(userId: string, communityId: string): Promise<void> {
    const { error } = await supabase
      .from("communitySnippets")
      .update({ updateTimeStamp: new Date().toISOString() })
      .eq("userId", userId)
      .eq("communityId", communityId);
    if (error) throw error;
  }

  private mapRow(row: any): MessageBody {
    return {
      id: row.id,
      communityId: row.communityId,
      senderId: row.senderId,
      senderImageUrl: row.senderImageUrl ?? "",
      senderName: row.senderName ?? "",
      senderEmail: row.senderEmail,
      messageBody: row.messageBody ?? "",
      sendedAt: row.sendedAt
        ? { seconds: new Date(row.sendedAt).getTime() / 1000, nanoseconds: 0 }
        : { seconds: Date.now() / 1000, nanoseconds: 0 },
    };
  }
}
