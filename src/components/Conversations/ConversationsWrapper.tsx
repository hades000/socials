import { Box, Flex, Icon, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import { Community } from "../../atoms/CommunitiesAtom";
import { useAuth } from "../../lib/auth/useAuth";
import { communityRepo } from "../../lib/db/provider";
import SkeletonLoader from "../common/SkeletonLoader";
import ConversationsList from "./ConversationsList";
import { IoChatbubblesOutline } from "react-icons/io5";

export interface ChatUser {
  apiKey: string;
  appName: string;
  createdAt: string;
  email: string;
  emailVerified: boolean;
  id: string;
  isAnonymous: boolean;
  lastLoginAt: string;
  providerData: any[];
  stsTokenManager: any[];
  uid: string;
  photoURL: string;
  displayName: string;
  updatedAt: { seconds: number; nanoseconds?: number };
}

function ConversationsWrapper() {
  const router = useRouter();
  const {
    query: { userInCommunities },
  } = router;
  const { user } = useAuth();
  const [chatUsers, setChatUser] = useState<Community[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getChatUser = async (userId: any) => {
    if (userId) {
      try {
        const snippets = await communityRepo.getUserSnippets(userId);
        setChatUser(snippets as any[]);
      } catch (error: any) {
        console.log(error.message);
      }
    } else return;
  };

  useEffect(() => {
    getChatUser(user?.uid);
  }, [user]);

  useEffect(() => {
    setTimeout(() => {
      if (user) {
        setLoading(false);
      }
    }, 2000);
  });

  return (
    <Box
      width={{ base: "100%", md: "430px" }}
      bg="surface.card"
      flexDirection="column"
      gap={4}
      py={4}
      px={3}
      display={{ base: userInCommunities ? "none" : "flex", md: "flex" }}
      borderRight="1px solid"
      borderColor="border.default"
    >
      <Text fontWeight={700} fontSize="sm" color="text.primary" px={2} mb={2}>
        Communities
      </Text>
      {loading ? (
        <SkeletonLoader count={10} height="72px" width="370px" />
      ) : (
        <>
          {chatUsers.length > 0 ? (
            <ConversationsList chatUsers={chatUsers} />
          ) : (
            <Flex justify="center" align="center" pt={20} direction="column">
              <Stack spacing={3} align="center">
                <Icon
                  as={IoChatbubblesOutline}
                  fontSize={48}
                  color="text.tertiary"
                />
                <Text
                  fontSize="sm"
                  color="text.tertiary"
                  fontWeight={600}
                  textAlign="center"
                >
                  No Communities Yet
                </Text>
              </Stack>
            </Flex>
          )}
        </>
      )}
    </Box>
  );
}

export default ConversationsWrapper;
