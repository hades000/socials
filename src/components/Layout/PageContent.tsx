import { Flex } from "@chakra-ui/react";
import React from "react";
import RightSidebar from "./RightSidebar";

type PageContentProps = {
  children: any;
  maxWidth?: string;
};

const PageContent: React.FC<PageContentProps> = ({
  children,
  maxWidth = "960px",
}) => {
  return (
    <Flex justify="center" p={{ base: "8px", md: "16px 24px" }}>
      <Flex
        w="100%"
        maxW={maxWidth}
        gap={6}
      >
        {/* Center — main content */}
        <Flex direction="column" flex={1} minW={0}>
          {children && children[0 as keyof typeof children]}
        </Flex>

        {/* Right sidebar */}
        <RightSidebar>
          {children && children[1 as keyof typeof children]}
        </RightSidebar>
      </Flex>
    </Flex>
  );
};
export default PageContent;
