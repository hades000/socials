import { Flex, Stack } from "@chakra-ui/react";
import { useEffect, useState } from "react";

import { messageRepo } from "../../lib/db/provider";
import SkeletonLoader from "../common/SkeletonLoader";
import MessageItems from "./MessageItems";

export interface MessageBody {
  id: string;
  communityId: string;
  senderId: string;
  senderImageUrl: string;
  senderName: string;
  senderEmail: any;
  messageBody: string;
  sendedAt: { seconds: number; nanoseconds?: number };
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

function Messages({ conversationId, user }: Props) {
  const [messageDetails, setMessageDetails] = useState<MessageBody[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = messageRepo.subscribe(conversationId, (messages) => {
      setMessageDetails(messages as any[]);
    });
    return () => unsubscribe();
  }, [conversationId]);

  useEffect(() => {
    setTimeout(() => {
      if (user) {
        setLoading(true);
      }
    }, 2000);
  });

  return (
    <Flex direction="column" justify="flex-end" overflow="hidden">
      {loading ? (
        <Flex
          direction="column-reverse"
          overflow="auto"
          height="100%"
          css={{
            "&::-webkit-scrollbar": { width: "4px" },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            "&::-webkit-scrollbar-thumb": {
              background: "var(--chakra-colors-border-default, #2A2A2A)",
              borderRadius: "4px",
            },
          }}
        >
          {messageDetails.map((message) => (
            <MessageItems
              key={message.id}
              message={message}
              userId={user?.uid.toString() as string}
            />
          ))}
        </Flex>
      ) : (
        <Stack spacing={4} px={4}>
          <SkeletonLoader count={7} height="60px" />
        </Stack>
      )}
    </Flex>
  );
}

export default Messages;
