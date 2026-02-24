import { Box, Flex, Icon, Input } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React from "react";
import { BsLink45Deg } from "react-icons/bs";
import { IoImageOutline } from "react-icons/io5";
import { useSetRecoilState } from "recoil";

import { authModelState } from "../../atoms/authModalAtom";
import { useAuth } from "../../lib/auth/useAuth";
import useDirectory from "../../hooks/useDirectory";

const CreatePostLink: React.FC = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { toggleMenuOpen } = useDirectory();
  const setAuthModelState = useSetRecoilState(authModelState);

  const onClick = () => {
    if (!user) {
      setAuthModelState({ open: true, view: "login" });
      return;
    }

    const { communityId } = router.query;

    if (communityId) {
      router.push(`/r/${communityId}/submit`);
      return;
    }

    toggleMenuOpen();
  };

  return (
    <Flex
      justify="space-evenly"
      align="center"
      bg="surface.card"
      height="48px"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
      p={2}
      mb={3}
    >
      <Box
        boxSize="32px"
        borderRadius="full"
        bg="surface.cardHover"
        mr={3}
        display="flex"
        alignItems="center"
        justifyContent="center"
        color="text.tertiary"
        fontFamily="heading"
        fontWeight={800}
        fontSize="sm"
        flexShrink={0}
      >
        A
      </Box>
      <Input
        placeholder="Create Post"
        fontSize="sm"
        _placeholder={{ color: "text.tertiary" }}
        _hover={{
          borderColor: "text.secondary",
        }}
        _focus={{
          outline: "none",
          bg: "surface.card",
          border: "1px solid",
          borderColor: "border.focus",
        }}
        bg="surface.input"
        border="1px solid"
        borderColor="border.default"
        height="36px"
        borderRadius="full"
        mr={3}
        onClick={onClick}
      />
      <Icon
        as={IoImageOutline}
        fontSize={22}
        mr={3}
        color="text.secondary"
        cursor="pointer"
        _hover={{ color: "text.primary" }}
        transition="color 0.15s"
      />
      <Icon
        as={BsLink45Deg}
        fontSize={22}
        color="text.secondary"
        cursor="pointer"
        _hover={{ color: "text.primary" }}
        transition="color 0.15s"
      />
    </Flex>
  );
};
export default CreatePostLink;
