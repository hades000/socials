import { Flex, Icon, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { BsFilePost } from "react-icons/bs";

function NoPost() {
  return (
    <Flex
      justify="center"
      align="center"
      py={20}
      bg="surface.card"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
    >
      <Stack spacing={3} align="center">
        <Icon as={BsFilePost} fontSize={48} color="text.tertiary" />
        <Text fontSize="lg" color="text.tertiary" fontWeight={600}>
          No Posts Yet
        </Text>
        <Text fontSize="sm" color="text.tertiary">
          Posts you create will appear here
        </Text>
      </Stack>
    </Flex>
  );
}

export default NoPost;
