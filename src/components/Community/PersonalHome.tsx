import { Box, Button, Flex, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";

import { useAuth } from "../../lib/auth/useAuth";
import CreateCommunityModel from "../Modal/CreateCommunity/CreateCommunityModel";

const PersonalHome: React.FC = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <Flex
      direction="column"
      bg="surface.card"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
      overflow="hidden"
    >
      <CreateCommunityModel open={open} handleClose={() => setOpen(false)} />
      <Flex
        align="flex-end"
        color="white"
        p="6px 10px"
        bg="surface.cardHover"
        height="34px"
        fontWeight={600}
      />
      <Flex direction="column" p="12px">
        <Flex align="center" mb={2}>
          <Box
            boxSize="36px"
            borderRadius="full"
            bg="white"
            mr={2}
            display="flex"
            alignItems="center"
            justifyContent="center"
            color="black"
            fontFamily="heading"
            fontWeight={800}
            fontSize="md"
            flexShrink={0}
          >
            A
          </Box>
          <Text fontWeight={600} color="text.primary">
            Home
          </Text>
        </Flex>
        <Stack spacing={3}>
          <Text fontSize="xs" color="text.secondary">
            Your personal Arvillium frontpage, built for you.
          </Text>
          <Button size="sm">Create Post</Button>
          <Button
            disabled={!user}
            variant="outline"
            size="sm"
            onClick={() => {
              setOpen(true);
            }}
          >
            Create Community
          </Button>
        </Stack>
      </Flex>
    </Flex>
  );
};
export default PersonalHome;
