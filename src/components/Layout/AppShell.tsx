import { Box, Flex } from "@chakra-ui/react";
import React from "react";
import TopNav from "./TopNav";
import LeftSidebar from "./LeftSidebar";
import BottomNav from "./BottomNav";

type AppShellProps = {
  children: React.ReactNode;
};

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <Box minH="100vh" bg="surface.bg">
      <TopNav />
      <Flex>
        <Box
          display={{ base: "none", lg: "block" }}
          w={{ lg: "64px", xl: "240px" }}
          flexShrink={0}
        >
          <LeftSidebar collapsed={false} />
        </Box>

        <Box flex={1} minW={0} pb={{ base: "72px", md: 0 }}>
          {children}
        </Box>
      </Flex>
      <BottomNav />
    </Box>
  );
};

export default AppShell;
