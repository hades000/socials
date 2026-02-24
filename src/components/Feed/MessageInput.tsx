import { Box, Input } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

import { encrypt } from "../../lib/crypto";
import { messageRepo, userRepo, communityRepo } from "../../lib/db/provider";

interface MessageBody {
  communityId: string;
  senderId: string;
  senderImageUrl?: string;
  senderName: string;
  senderEmail: any;
  messageBody: string;
  sendedAt: { seconds: number; nanoseconds?: number };
}

interface RedditUserDocument {
  userId?: string;
  userName: string;
  userEmail?: string;
  userImage: string;
  redditImage: string;
  timestamp: { seconds: number; nanoseconds?: number };
}

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type Props = {
  conversationId: string;
  user: AuthUser;
};

function MessageInput({ conversationId, user }: Props) {
  const [messageBody, setMessageBody] = useState("");
  const [redditUser, setRedditUser] = useState<RedditUserDocument>();
  const [lastSeenMessages, setLastSeenMessages] = useState<any[]>([]);

  const fetchRedditUser = async (userId: any) => {
    if (!userId) return;

    try {
      const user = await userRepo.getRedditUser(userId);
      if (user) {
        setRedditUser(user as RedditUserDocument);
      }
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const fetchAllUser = async (CommunitiesName: string) => {
    try {
      const members = await communityRepo.getMembers(CommunitiesName);
      const uniqueChars = members.filter((c: string, index: number) => {
        return members.indexOf(c) === index;
      });
      setLastSeenMessages(uniqueChars);
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const onSendMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user && !messageBody) return;

    const arrData = [
      user.email!.split("@")[0],
      user.email,
      messageBody,
      redditUser?.redditImage,
    ];

    const encryptedData = arrData.map((item) => {
      try {
        return item ? encrypt(item) : "";
      } catch (error: any) {
        console.log(error.message);
        return "";
      }
    });

    try {
      await messageRepo.send(conversationId as string, {
        communityId: conversationId as string,
        senderId: user.uid,
        senderImageUrl: encryptedData[3]!,
        senderName: encryptedData[0],
        senderEmail: encryptedData[1],
        messageBody: encryptedData[2],
        sendedAt: { seconds: Date.now() / 1000, nanoseconds: 0 },
      });

      setMessageBody("");

      for (let index = 0; index < lastSeenMessages.length; index++) {
        await messageRepo.updateConversationTimestamp(
          lastSeenMessages[index],
          conversationId,
        );
      }
      setLastSeenMessages([]);
    } catch (error: any) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchRedditUser(user?.uid);
  }, [user]);

  useEffect(() => {
    fetchAllUser(conversationId);
  }, [conversationId]);

  return (
    <Box
      px={4}
      py={4}
      width="100%"
      borderTop="1px solid"
      borderColor="border.default"
    >
      <form onSubmit={onSendMessage}>
        <Input
          value={messageBody}
          onChange={(e) => setMessageBody(e.target.value)}
          size="md"
          placeholder="Type a message..."
          resize="none"
          borderRadius="full"
          border="1px solid"
          borderColor="border.default"
          bg="surface.input"
          _placeholder={{ color: "text.tertiary" }}
          _focus={{
            boxShadow: "none",
            border: "1px solid",
            borderColor: "border.focus",
            bg: "surface.card",
          }}
          disabled={!user}
        />
      </form>
    </Box>
  );
}

export default MessageInput;
