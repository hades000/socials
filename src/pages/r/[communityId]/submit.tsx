import { Box, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Head from "next/head";
import React from "react";

import About from "../../../components/Community/About";
import PageContent from "../../../components/Layout/PageContent";
import NewPostForm from "../../../components/posts/NewPostForm";
import { useAuth } from "../../../lib/auth/useAuth";
import useCommunityData from "../../../hooks/useCommunityData";

const SubmitPostPage: React.FC = () => {
  const { user } = useAuth();

  const { communityStateValue } = useCommunityData();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <Head>
        <title>Arvillium Socials</title>
        <meta name="description" content="Arvillium Socials — Community-driven discussion platform" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <PageContent>
        <>
          <Box p="14px 0px" borderRadius="1px solid" borderColor="white">
            <Text>Create a Post</Text>
          </Box>
          {user && user.emailVerified !== undefined && (
            <NewPostForm
              user={user as any}
              communityImageURL={communityStateValue.currentCommunity?.imageURL}
            />
          )}
        </>
        <>
          {communityStateValue.currentCommunity && (
            <About communityData={communityStateValue.currentCommunity} />
          )}
        </>
      </PageContent>
    </motion.div>
  );
};
export default SubmitPostPage;
