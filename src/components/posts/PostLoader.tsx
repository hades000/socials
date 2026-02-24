import React from "react";
import { Stack, Box, SkeletonText, Skeleton } from "@chakra-ui/react";

const PostLoader: React.FC = () => {
  return (
    <Stack spacing={4}>
      <Box
        padding="12px"
        bg="surface.card"
        borderRadius="lg"
        border="1px solid"
        borderColor="border.default"
      >
        <SkeletonText mt="4" noOfLines={1} width="40%" spacing="4" />
        <SkeletonText mt="4" noOfLines={4} spacing="4" />
        <Skeleton mt="4" height="200px" borderRadius="md" />
      </Box>
      <Box
        padding="12px"
        bg="surface.card"
        borderRadius="lg"
        border="1px solid"
        borderColor="border.default"
      >
        <SkeletonText mt="4" noOfLines={1} width="40%" spacing="4" />
        <SkeletonText mt="4" noOfLines={4} spacing="4" />
        <Skeleton mt="4" height="200px" borderRadius="md" />
      </Box>
    </Stack>
  );
};
export default PostLoader;
