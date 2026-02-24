import { Stack, Button, Text, Icon } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React from "react";

import { ImUsers } from "react-icons/im";

type Props = {
  conversationId: string;
  member: any;
};

function MessagesHeader({ conversationId, member }: Props) {
  const router = useRouter();

  return (
    <Stack
      direction="row"
      align="center"
      spacing={4}
      py={3}
      px={{ base: 4, md: 4 }}
      borderBottom="1px solid"
      borderColor="border.default"
      bg="surface.card"
    >
      <Button
        display={{ md: "none" }}
        size="sm"
        variant="ghost"
        onClick={() =>
          router.replace("?conversationId", "/chat", {
            shallow: true,
          })
        }
      >
        Back
      </Button>

      {conversationId && (
        <Stack direction="column" spacing={0}>
          <Text fontWeight={700} fontSize="sm" color="text.primary">
            <Icon as={ImUsers} mr={2} fontSize={14} />
            Chat Feedback
          </Text>
          <Text fontSize="xs" color="text.tertiary">
            {member} Members
          </Text>
        </Stack>
      )}
    </Stack>
  );
}

export default MessagesHeader;
