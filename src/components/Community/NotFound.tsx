import React from "react";
import { Flex, Button, Icon, Text, Stack } from "@chakra-ui/react";
import Link from "next/link";
import Head from "next/head";
import { IoWarningOutline } from "react-icons/io5";

const NotFound: React.FC = () => {
  return (
    <div>
      <Head>
        <title>Not Found</title>
        <meta name="description" content="Community not found" />
        <link rel="icon" href="/images/not-found-512.webp" />
      </Head>
      <Flex
        direction="column"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <Stack spacing={4} align="center">
          <Icon as={IoWarningOutline} fontSize={48} color="text.tertiary" />
          <Text fontSize="lg" fontWeight={600} color="text.primary">
            Community not found
          </Text>
          <Text fontSize="sm" color="text.secondary">
            Sorry, that community does not exist or has been banned
          </Text>
          <Link href="/">
            <Button mt={2} size="sm" borderRadius="full">
              Go Home
            </Button>
          </Link>
        </Stack>
      </Flex>
    </div>
  );
};
export default NotFound;
