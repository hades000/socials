import { Box, Flex } from "@chakra-ui/react";
import React from "react";

type SidebarPanelProps = {
  title?: string;
  children: React.ReactNode;
  headerBg?: string;
};

const SidebarPanel: React.FC<SidebarPanelProps> = ({
  title,
  children,
  headerBg,
}) => {
  return (
    <Box
      bg="surface.card"
      border="1px solid"
      borderColor="border.default"
      borderRadius="lg"
      overflow="hidden"
    >
      {title && (
        <Flex
          align="center"
          bg={headerBg || "surface.cardHover"}
          color="text.primary"
          px={4}
          py={3}
          fontWeight={700}
          fontSize="sm"
          borderBottom="1px solid"
          borderColor="border.default"
        >
          {title}
        </Flex>
      )}
      <Box p={4}>{children}</Box>
    </Box>
  );
};

export default SidebarPanel;
