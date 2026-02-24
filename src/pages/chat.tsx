import { Flex } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Head from "next/head";
import { useRouter } from "next/router";

import ConversationsWrapper from "../components/Conversations/ConversationsWrapper";
import FeedWrapper from "../components/Feed/FeedWrapper";
import NoConversationSelected from "../components/Feed/NoConversationSelected";
import { useAuth } from "../lib/auth/useAuth";

function ChatRoom() {
  const { user } = useAuth();
  const router = useRouter();
  const {
    query: { userInCommunities, member },
  } = router;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <Head>
        <title>Chat - Arvillium Socials</title>
        <meta
          name="description"
          content="Arvillium Socials — Community-driven discussion platform"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Flex height="100vh" overflow="hidden" bg="surface.bg">
        <ConversationsWrapper />
        {user && user.emailVerified !== undefined ? (
          <FeedWrapper
            user={user as any}
            userInCommunities={userInCommunities as string}
            member={member}
          />
        ) : (
          <Flex
            display={{ base: userInCommunities ? "flex" : "none", md: "flex" }}
            direction="column"
            width="100%"
            bg="surface.bg"
          >
            <NoConversationSelected />
          </Flex>
        )}
      </Flex>
    </motion.div>
  );
}

export default ChatRoom;
