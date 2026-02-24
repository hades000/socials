import { MessageBody } from "../../../types/message";

export interface MessageRepository {
  send(communityId: string, message: Omit<MessageBody, "id">): Promise<void>;
  subscribe(communityId: string, cb: (messages: MessageBody[]) => void): () => void;
  subscribeSnippets(userId: string, cb: (snippets: any[]) => void): () => void;
  updateConversationTimestamp(userId: string, communityId: string): Promise<void>;
}
