import { Box, Flex } from "@chakra-ui/react";
import React from "react";

type RightSidebarProps = {
  children: React.ReactNode;
};

const RightSidebar: React.FC<RightSidebarProps> = ({ children }) => {
  return (
    <Box
      display={{ base: "none", md: "block" }}
      w="312px"
      flexShrink={0}
      position="sticky"
      top="60px"
      maxH="calc(100vh - 60px)"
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
      <Flex direction="column" gap={3}>
        {children}
      </Flex>
    </Box>
  );
};

export default RightSidebar;
