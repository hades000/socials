import { Box } from "@chakra-ui/react";

import { Community } from "../../atoms/CommunitiesAtom";
import ConversationItem from "./ConversationItem";

type Props = {
  chatUsers: Community[];
};

function ConversationsList({ chatUsers }: Props) {
  return (
    <Box
      width={{ base: "100%", md: "400px" }}
      position="relative"
      height="100%"
      overflowY="auto"
      css={{
        "&::-webkit-scrollbar": { width: "4px" },
        "&::-webkit-scrollbar-track": { background: "transparent" },
        "&::-webkit-scrollbar-thumb": {
          background: "var(--chakra-colors-border-default, #2A2A2A)",
          borderRadius: "4px",
        },
      }}
    >
      {chatUsers.map((user) => (
        <ConversationItem key={user.id} user={user} />
      ))}
    </Box>
  );
}

export default ConversationsList;
